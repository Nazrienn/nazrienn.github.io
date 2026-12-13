function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

function mediaUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";

    try {
        const url = new URL(value, document.baseURI);
        const allowed = ["https:", "http:"];
        if (location.protocol === "file:") allowed.push("file:");
        return allowed.includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
}

async function inspectLocalPdf(url) {
    // Local file previews can open the configured PDF but cannot fetch it for validation.
    if (url.protocol === "file:") return { bytes: null };

    try {
        const header = await fetch(url, { method: "HEAD", redirect: "error" });
        const type = header.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
        const length = header.headers.get("Content-Length");
        if ([404, 410].includes(header.status) || (header.ok && (type === "text/html" || length === "0"))) return null;

        // A static host can assign a PDF content type based on the filename alone.
        const response = await fetch(url, { headers: { Range: "bytes=0-1023" }, redirect: "error" });
        if (!response.ok || !response.body) return null;
        const reader = response.body.getReader();
        const bytes = new Uint8Array(1024);
        let offset = 0;
        try {
            while (offset < bytes.length) {
                const { value, done } = await reader.read();
                if (done) break;
                const part = value.subarray(0, bytes.length - offset);
                bytes.set(part, offset);
                offset += part.length;
            }
        } finally {
            await reader.cancel();
        }
        if (!new TextDecoder().decode(bytes.subarray(0, offset)).includes("%PDF-")) return null;
        const size = response.headers.get("Content-Range")?.split("/").pop()
            ?? (response.status === 200 ? response.headers.get("Content-Length") : length);
        return { bytes: size };
    } catch {
        return null;
    }
}

// Check attachments served by this site without making background requests to other sites.
async function publicAttachmentUrl(value, expectPdf = false) {
    const href = mediaUrl(value);
    if (!href) return "";
    const url = new URL(href);
    if (url.protocol === "file:" || url.origin !== location.origin) return href;
    if (expectPdf || /\.pdf$/i.test(url.pathname)) return await inspectLocalPdf(url) ? href : "";

    try {
        const response = await fetch(url, { method: "HEAD", redirect: "error" });
        const type = response.headers.get("Content-Type") ?? "";
        return response.ok && !type.toLowerCase().startsWith("text/html") ? href : "";
    } catch {
        return "";
    }
}

function youtubeId(value) {
    const validId = /^[A-Za-z0-9_-]{11}$/;
    if (typeof value !== "string") return "";
    if (validId.test(value.trim())) return value.trim();

    const source = mediaUrl(value);
    if (!source) return "";

    const url = new URL(source);
    const host = url.hostname.replace(/^www\./, "");
    const [page, id] = url.pathname.split("/").filter(Boolean);
    let candidate;

    if (host === "youtu.be") {
        candidate = page;
    } else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
        if (page === "watch") candidate = url.searchParams.get("v");
        if (["embed", "shorts", "live"].includes(page)) candidate = id;
    }

    return validId.test(candidate ?? "") ? candidate : "";
}

function projectVideos(project) {
    const videos = [
        ...(Array.isArray(project.videos) ? project.videos : []),
        { type: "mp4", src: project.videoMp4 },
        { type: "youtube", src: project.youtubeUrl },
    ];
    const entries = [];
    const seen = new Set();

    for (const video of videos) {
        if (!video?.src) continue;
        const url = mediaUrl(video.src);
        const youtube = youtubeId(video.src);
        const extension = url && new URL(url).pathname.match(/\.(mp4|webm)$/i)?.[1].toLowerCase();
        const specifiedType = typeof video.type === "string" ? video.type.trim().toLowerCase().replace(/^video\//, "") : "";
        const type = specifiedType || (youtube ? "youtube" : extension);
        const src = type === "youtube" ? youtube : url;
        if (!["mp4", "webm", "youtube"].includes(type) || !src || seen.has(src)) continue;
        seen.add(src);
        entries.push({ ...video, type, src });
    }
    return entries;
}

function projectImage(imageData, alt, loading = "lazy") {
    const src = mediaUrl(typeof imageData === "string" ? imageData : imageData?.src);
    if (!src) return null;

    const image = document.createElement("img");
    image.alt = imageData?.alt ?? alt;
    if (imageData?.width > 0 && imageData?.height > 0) {
        image.width = imageData.width;
        image.height = imageData.height;
    }
    image.loading = loading;
    image.decoding = "async";
    image.src = src;
    return image;
}

function isSampleProject(project) {
    return project.sample === true || project.placeholder === true;
}

function projectCover(project) {
    const image = projectImage(project.coverImage, `${project.title} cover`);
    if (!image) return null;
    const cover = element("div", "project-cover");
    image.addEventListener("error", () => cover.remove(), { once: true });
    cover.append(image);
    return cover;
}

function projectSummary(project, headingTag) {
    const summary = element("div", "project-summary");
    const metadata = element("p", "project-meta");
    metadata.append(element("span", "", projectCategories[project.category]));
    if (isSampleProject(project)) metadata.append(element("span", "project-status", "Sample"));
    if (project.year) {
        metadata.append(element("span", "project-year", project.year));
    }
    const status = typeof project.status === "string" ? project.status.trim() : "";
    if (status) metadata.append(element("span", "project-status", status));

    const heading = element(headingTag, "project-title", project.title);
    summary.append(metadata, heading);

    if (project.description) {
        summary.append(element("p", "project-description", project.description));
    }

    if (project.role) {
        const role = element("p", "project-role");
        role.append(element("strong", "", "Role & contribution"), document.createTextNode(` ${project.role}`));
        summary.append(role);
    }

    const stack = technologyGroups(project.technologies).flatMap(([, items]) => items);
    if (stack.length) {
        const technologies = element("ul", "project-technologies");
        technologies.setAttribute("aria-label", "Technologies");
        technologies.setAttribute("role", "list");
        stack.forEach((technology) => technologies.append(element("li", "", technology)));
        summary.append(technologies);
    }

    return { summary, heading };
}

function projectDetailsUrl(id) {
    return `project.html?id=${encodeURIComponent(id)}`;
}

function publishedProjectIndex() {
    return new Map(visibleProjectRecords().filter((project) => !isSampleProject(project))
        .map((project) => [project.id, project]));
}

function visibleProjectRecords() {
    const ids = new Set();
    return projects.filter((project) => {
        if (typeof project?.id !== "string" || !project.id.trim() || typeof project.title !== "string"
            || !project.title.trim() || ids.has(project.id)) return false;
        ids.add(project.id);
        return project.visible !== false;
    });
}

function resolveProjectIds(ids, projectIndex) {
    if (!Array.isArray(ids)) return [];
    return [...new Set(ids)].map((id) => projectIndex.get(id)).filter(Boolean);
}

function projectAction(project, label, fragment = "") {
    const link = element("a", "project-link", label);
    link.href = projectDetailsUrl(project.id) + fragment;
    link.setAttribute("aria-label", `${label} for ${project.title}`);
    return link;
}

function projectCard(project) {
    const card = element("article", "project-card");
    card.id = `project-${project.id}`;
    card.dataset.category = project.category;
    const body = element("div", "project-card-body");
    const { summary, heading } = projectSummary(project, "h3");
    heading.id = `${card.id}-title`;
    card.setAttribute("aria-labelledby", heading.id);

    const actions = element("div", "project-card-actions");
    const link = projectAction(project, "View project");
    const arrow = element("span", "", "→");
    arrow.setAttribute("aria-hidden", "true");
    link.append(arrow);
    actions.append(link);

    if (projectVideos(project).length) {
        actions.append(projectAction(project, "Video preview", "#case-demo"));
    }

    body.append(summary, actions);
    const cover = projectCover(project);
    if (cover) card.append(cover);
    card.append(body);
    return { project, card };
}

function portfolioProjects() {
    return visibleProjectRecords()
        .filter((project) => !isSampleProject(project) || showSampleProjects)
        .map((project) => ({
            ...project,
            category: Object.hasOwn(projectCategories, project.category) ? project.category : "others",
        }))
        .sort((first, second) => {
            const realFirst = Number(isSampleProject(first)) - Number(isSampleProject(second));
            const mobileFirst = Number(second.category === "mobile-apps") - Number(first.category === "mobile-apps");
            return realFirst || mobileFirst || contentDisplayOrder(first, second);
        });
}

function contentDisplayOrder(first, second) {
    const firstOrder = Number.isFinite(first.order) ? first.order : Number.MAX_SAFE_INTEGER;
    const secondOrder = Number.isFinite(second.order) ? second.order : Number.MAX_SAFE_INTEGER;
    return Number(Boolean(second.featured)) - Number(Boolean(first.featured)) || firstOrder - secondOrder;
}

function technologyGroups(technologies) {
    const groups = Array.isArray(technologies)
        ? [["", technologies]]
        : [
            ["Languages", technologies?.languages],
            ["Frameworks", technologies?.frameworks],
            ["Databases", technologies?.databases],
            ["APIs", technologies?.apis],
            ["Tools", technologies?.tools],
        ];
    return groups
        .map(([label, items]) => [label, Array.isArray(items)
            ? items.filter((item) => typeof item === "string" && item.trim())
            : []])
        .filter(([, items]) => items.length);
}

function renderProjectGallery(gallery) {
    const results = gallery.parentElement;
    const toolbar = document.querySelector(".project-toolbar");
    const filterGroup = document.querySelector(".project-filters");
    const projectCount = document.querySelector(".project-count");
    const emptyMessage = results.querySelector(".project-empty");
    const modelling = results.querySelector("#modelling");
    const modellingGallery = modelling.querySelector("#modelling-gallery");
    const modellingEmpty = modelling.querySelector("#modelling-empty");
    const projectEntries = portfolioProjects().map(projectCard);
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let selectedCategory = "all";
    let visibleProjects = 0;
    let modelCount = 0;
    let filterAnimation;

    toolbar.hidden = false;

    const availableCategories = new Set(projectEntries.map(({ project }) => project.category));
    const categoryOptions = Object.entries(projectCategories).filter(([category]) => availableCategories.has(category));
    const filters = [["all", "All"], ...categoryOptions, ["modelling", "3D Modelling"]].map(([category, name]) => {
        const button = element("button", "project-filter", name);
        button.type = "button";
        button.setAttribute("aria-controls", results.id);
        button.addEventListener("click", () => {
            if (button.getAttribute("aria-pressed") === "true") return;
            selectCategory(category);
            if (motion.matches) {
                filterAnimation?.cancel();
                filterAnimation = results.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
            }
        });
        return { button, category };
    });

    function updateResults() {
        const showModelling = selectedCategory === "modelling" || (selectedCategory === "all" && modelCount > 0);
        modelling.hidden = !showModelling;
        modellingGallery.hidden = modelCount === 0;
        modellingEmpty.hidden = modelCount > 0;
        const count = visibleProjects + (showModelling ? modelCount : 0);
        emptyMessage.hidden = selectedCategory !== "all" || count > 0;
        projectCount.textContent = `${count} ${count === 1 ? "result" : "results"}`;
    }

    function selectCategory(category) {
        selectedCategory = category;
        filters.forEach((filter) => filter.button.setAttribute("aria-pressed", String(filter.category === category)));

        visibleProjects = 0;
        for (const { project, card } of projectEntries) {
            card.hidden = category !== "all" && project.category !== category;
            if (!card.hidden) visibleProjects++;
        }
        gallery.hidden = visibleProjects === 0;
        updateResults();
    }

    function followWorkLink() {
        if (location.hash === "#modelling") {
            selectCategory("modelling");
            results.closest("#works").scrollIntoView({ behavior: "instant" });
            return;
        }
        const entry = projectEntries.find(({ card }) => location.hash === `#${card.id}`);
        if (entry) location.replace(projectDetailsUrl(entry.project.id));
    }

    filterGroup.append(...filters.map(({ button }) => button));
    gallery.append(...projectEntries.map(({ card }) => card));
    selectCategory("all");
    renderModellingGallery(modellingGallery, (count) => {
        modelCount = count;
        updateResults();
    });
    window.addEventListener("hashchange", followWorkLink);
    followWorkLink();
}

function skillIcon(name, path) {
    const icon = element("span", "skill-icon");
    const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join("");
    const fallback = element("span", "", initials.toUpperCase());
    icon.setAttribute("aria-hidden", "true");
    icon.append(fallback);

    const source = mediaUrl(path);
    if (source && new URL(source).origin === location.origin) {
        const image = document.createElement("img");
        image.alt = "";
        image.width = image.height = 24;
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("load", () => {
            fallback.remove();
            image.dataset.ready = "";
        }, { once: true });
        image.addEventListener("error", () => image.remove(), { once: true });
        image.src = source;
        icon.append(image);
    }
    return icon;
}

function skillLinks(skill, publishedProjects) {
    const resources = element("div", "skill-resources");
    const related = resolveProjectIds(skill.relatedProjectIds, publishedProjects);
    if (related.length && !skill.sample) {
        const row = element("p", "skill-related");
        row.append(element("span", "skill-resource-label", "Used in"));
        for (const project of related) {
            const link = element("a", "", project.title);
            link.href = projectDetailsUrl(project.id);
            row.append(link);
        }
        resources.append(row);
    }

    const documentation = mediaUrl(skill.documentationUrl);
    if (documentation) {
        const link = element("a", "skill-docs", "Documentation");
        link.href = documentation;
        link.setAttribute("aria-label", `Documentation for ${skill.name}`);
        resources.append(link);
    }
    return resources.childElementCount ? resources : null;
}

function skillCard(skill, publishedProjects) {
    const card = element("li", "skill-card");
    card.dataset.skillId = skill.id;
    const header = element("div", "skill-card-header");
    if (skill.icon) header.append(skillIcon(skill.name, skill.icon));
    header.append(element("h4", "", skill.name));
    if (skill.sample) header.append(element("span", "skill-sample", "Sample"));
    card.append(header);
    if (skill.description) card.append(element("p", "skill-description", skill.description));
    if (skill.experienceContext) card.append(element("p", "skill-context", skill.experienceContext));

    const resources = skillLinks(skill, publishedProjects);
    if (resources) card.append(resources);
    return card;
}

function renderSkills(section) {
    const grid = section.querySelector(".skills-grid");
    const publishedProjects = publishedProjectIndex();
    const visibleSkills = skills.filter((skill) => skill.visible !== false
        && (!skill.sample || showSampleSkills)
        && typeof skill.name === "string" && skill.name.trim()
        && Object.hasOwn(skillCategories, skill.category));

    Object.entries(skillCategories).forEach(([id, name]) => {
        const categorySkills = visibleSkills.filter((skill) => skill.category === id).sort(contentDisplayOrder);
        if (!categorySkills.length) return;

        const category = element("div", "skill-category");
        category.dataset.category = id;
        const title = element("h3", "", name);
        const list = element("ul", "skill-list");
        list.setAttribute("role", "list");
        list.append(...categorySkills.map((skill) => skillCard(skill, publishedProjects)));
        category.append(title, list);
        grid.append(category);
    });

    grid.hidden = !visibleSkills.length;
    section.querySelector(".skills-sample-note").hidden = !visibleSkills.some((skill) => skill.sample);

    const confirmed = developmentCapabilities
        .filter((capability) => capability.confirmed === true && capability.visible !== false && !capability.sample
            && typeof capability.title === "string" && capability.title.trim())
        .sort(contentDisplayOrder);
    section.querySelector(".skills-empty").hidden = Boolean(visibleSkills.length || confirmed.length);
    if (confirmed.length) {
        const container = section.querySelector(".skills-capabilities");
        const list = container.querySelector(".skills-capability-list");
        for (const capability of confirmed) {
            const item = element("li", "skills-capability");
            item.dataset.capabilityId = capability.id;
            const content = element("div");
            content.append(element("h4", "", capability.title));
            if (capability.description) content.append(element("p", "", capability.description));
            if (capability.icon) item.append(skillIcon(capability.title, capability.icon));
            item.append(content);
            list.append(item);
        }
        container.hidden = false;
    }
}

const gallery = document.querySelector("#project-gallery");
if (gallery) document.addEventListener("DOMContentLoaded", () => renderProjectGallery(gallery), { once: true });
const skillsSection = document.querySelector("#skills");
if (skillsSection) renderSkills(skillsSection);

function setupNavigation(navbar) {
    const toggle = navbar.querySelector(".nav-toggle");
    const links = navbar.querySelector(".nav-links");
    const mobile = matchMedia("(max-width: 700px)");
    navbar.classList.add("nav-enhanced");

    function setOpen(open, returnFocus = false) {
        toggle.setAttribute("aria-expanded", String(open));
        links.hidden = mobile.matches && !open;
        if (returnFocus) toggle.focus();
    }

    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    function syncViewport() {
        const focusWasInMenu = links.contains(document.activeElement);
        const focusWasOnToggle = document.activeElement === toggle;
        toggle.hidden = !mobile.matches;
        setOpen(false, mobile.matches && focusWasInMenu);
        if (!mobile.matches && focusWasOnToggle) links.querySelector("a")?.focus();
    }

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    navbar.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !isOpen()) return;
        event.preventDefault();
        setOpen(false, true);
    });
    navbar.addEventListener("focusout", (event) => {
        if (isOpen() && event.relatedTarget && !navbar.contains(event.relatedTarget)) setOpen(false);
    });
    navbar.addEventListener("click", (event) => {
        const link = event.target.closest("a[href]");
        if (!link || !isOpen() || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        setOpen(false);
    });
    document.addEventListener("click", (event) => {
        if (isOpen() && !navbar.contains(event.target)) setOpen(false);
    });
    mobile.addEventListener("change", syncViewport);
    syncViewport();
}

const topNavbar = document.querySelector(".navbar");
if (topNavbar) setupNavigation(topNavbar);
