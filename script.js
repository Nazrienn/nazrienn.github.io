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

function linkedInVideoUrl(href) {
    if (!href) return "";
    const url = new URL(href);
    const path = url.pathname.replace(/%3A/gi, ":");
    const isEmbed = /^\/embed\/feed\/update\/urn:li:(?:ugcPost|share|activity):\d+\/?$/.test(path);
    if (url.origin !== "https://www.linkedin.com" || !isEmbed) return "";

    const compact = url.searchParams.get("compact") === "1" ? "?compact=1" : "";
    return `${url.origin}${path}${compact}`;
}

function driveVideoUrl(href) {
    if (!href) return "";
    const url = new URL(href);
    const file = url.pathname.match(/^\/file\/d\/([\w-]+)\/(?:view|preview)\/?$/);
    if (url.origin !== "https://drive.google.com" || !file) return "";

    const preview = new URL(`/file/d/${file[1]}/preview`, url.origin);
    const resourceKey = url.searchParams.get("resourcekey");
    if (resourceKey) preview.searchParams.set("resourcekey", resourceKey);
    return preview.href;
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
        let src = url;
        if (type === "youtube") src = youtube;
        if (type === "linkedin") src = linkedInVideoUrl(url);
        if (type === "drive") src = driveVideoUrl(url);
        if (!["mp4", "webm", "youtube", "linkedin", "drive"].includes(type) || !src || seen.has(src)) continue;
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

function projectHeading(project, tag, className) {
    const heading = element(tag, className, project.title);
    const icon = projectImage(project.appIcon, "");
    if (icon) {
        icon.className = "project-app-icon";
        icon.addEventListener("error", () => icon.remove(), { once: true });
        heading.classList.add("project-heading-with-icon");
        heading.replaceChildren(icon, element("span", "", project.title));
    }
    return heading;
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

    const heading = projectHeading(project, headingTag, "project-title");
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

function projectCard(project) {
    const card = element("article", "project-card");
    card.id = `project-${project.id}`;
    card.dataset.category = project.category;
    const body = element("div", "project-card-body");
    const { summary, heading } = projectSummary(project, "h3");
    heading.id = `${card.id}-title`;
    card.setAttribute("aria-labelledby", heading.id);

    const actions = element("div", "project-card-actions");
    const label = "View project";
    const link = element("a", "project-link", label);
    link.href = projectDetailsUrl(project.id);
    link.setAttribute("aria-label", `${label} for ${project.title}`);
    const arrow = element("span", "", "→");
    arrow.setAttribute("aria-hidden", "true");
    link.append(arrow);
    actions.append(link);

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

function renderProjectGallery(section) {
    const toolbar = section.querySelector(".project-toolbar");
    const tabList = toolbar.querySelector(".project-tabs");
    const tabs = [...tabList.querySelectorAll('[role="tab"]')];
    const projectCount = toolbar.querySelector(".project-count");
    const workGallery = section.querySelector("#project-gallery");
    const diplomaGallery = section.querySelector("#diploma-project-gallery");
    const modelling = section.querySelector("#modelling");
    const modellingGallery = modelling.querySelector("#modelling-gallery");
    const projectEntries = portfolioProjects().map(projectCard);
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let selectedTab;
    let tabAnimation;

    for (const { project, card } of projectEntries) {
        const gallery = project.group === "diploma" ? diplomaGallery : workGallery;
        gallery.append(card);
    }
    workGallery.hidden = workGallery.childElementCount === 0;
    diplomaGallery.hidden = diplomaGallery.childElementCount === 0;
    section.querySelector(".project-empty").hidden = !workGallery.hidden;

    function updateResults() {
        const modelCount = modellingGallery.childElementCount;
        modelling.hidden = modelCount === 0;
        const count = selectedTab.id === "diploma-projects-tab"
            ? diplomaGallery.childElementCount + modelCount
            : workGallery.childElementCount;
        projectCount.textContent = `${count} ${count === 1 ? "project" : "projects"}`;
    }

    function selectTab(tab, animate = false) {
        if (tab === selectedTab) return;
        selectedTab = tab;
        for (const button of tabs) {
            const active = button === tab;
            button.setAttribute("aria-selected", String(active));
            button.tabIndex = active ? 0 : -1;
            document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
        }
        updateResults();

        tabAnimation?.cancel();
        if (animate && motion.matches) {
            const panel = document.getElementById(tab.getAttribute("aria-controls"));
            tabAnimation = panel.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
        }
    }

    for (const tab of tabs) {
        tab.addEventListener("click", () => selectTab(tab, true));
    }
    tabList.addEventListener("keydown", (event) => {
        const index = tabs.indexOf(event.target);
        if (index === -1) return;

        let next;
        switch (event.key) {
            case "ArrowLeft": next = (index - 1 + tabs.length) % tabs.length; break;
            case "ArrowRight": next = (index + 1) % tabs.length; break;
            case "Home": next = 0; break;
            case "End": next = tabs.length - 1; break;
            default: return;
        }
        event.preventDefault();
        selectTab(tabs[next], true);
        tabs[next].focus();
    });

    function followProjectLink() {
        const hash = location.hash === "#modelling" ? "#diploma-projects" : location.hash;
        const tab = tabs.find((button) => hash === `#${button.getAttribute("aria-controls")}`);
        if (tab) {
            selectTab(tab);
            section.scrollIntoView({ behavior: "instant" });
            return;
        }
        const entry = projectEntries.find(({ card }) => hash === `#${card.id}`);
        if (entry) location.replace(projectDetailsUrl(entry.project.id));
    }

    selectTab(tabs[0]);
    toolbar.hidden = false;
    renderModellingGallery(modellingGallery, updateResults);
    window.addEventListener("hashchange", followProjectLink);
    followProjectLink();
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
    header.append(element("h4", "skill-name", skill.name));
    if (skill.sample) header.append(element("span", "skill-sample", "Sample"));
    card.append(header);
    if (skill.description) card.append(element("p", "skill-description", skill.description));
    if (skill.experienceContext) card.append(element("p", "skill-context", skill.experienceContext));

    const resources = skillLinks(skill, publishedProjects);
    if (resources) card.append(resources);
    return card;
}

function renderSkillGroups(container, categories, visibleSkills, publishedProjects) {
    for (const [id, name] of Object.entries(categories)) {
        const categorySkills = visibleSkills.filter((skill) => skill.category === id).sort(contentDisplayOrder);
        if (!categorySkills.length) continue;

        const category = element("div", "skill-category");
        category.dataset.category = id;
        const title = element("h3", "", name);
        const list = element("ul", "skill-list");
        list.setAttribute("role", "list");
        list.append(...categorySkills.map((skill) => skillCard(skill, publishedProjects)));
        category.append(title, list);
        container.append(category);
    }
}

function renderSkills(section) {
    const grid = section.querySelector(".skills-grid");
    const publishedProjects = publishedProjectIndex();
    const visibleSkills = skills.filter((skill) => skill.visible !== false
        && (!skill.sample || showSampleSkills)
        && typeof skill.name === "string" && skill.name.trim()
        && (Object.hasOwn(skillCategories, skill.category) || Object.hasOwn(exploredSkillCategories, skill.category)));

    renderSkillGroups(grid, skillCategories, visibleSkills, publishedProjects);

    const explored = element("div", "explored-skills");
    renderSkillGroups(explored, exploredSkillCategories, visibleSkills, publishedProjects);
    if (explored.childElementCount) {
        const publishing = grid.querySelector('[data-category="tools"]') ?? grid;
        publishing.append(explored);
    }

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

const projectsSection = document.querySelector("#works");
if (projectsSection) document.addEventListener("DOMContentLoaded", () => renderProjectGallery(projectsSection), { once: true });
const skillsSection = document.querySelector("#skills");
if (skillsSection) renderSkills(skillsSection);

function setupNavigation(navbar) {
    const toggle = navbar.querySelector(".nav-toggle");
    const links = navbar.querySelector(".nav-links");
    const mobile = matchMedia("(max-width: 940px)");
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
        const item = event.target.closest('a[href], button[aria-haspopup="dialog"]');
        if (!item || !isOpen() || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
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

function createNavigationDialog(trigger) {
    const dialog = element("dialog", "nav-dialog");
    dialog.id = trigger.getAttribute("aria-controls");

    const header = element("div", "nav-dialog-header");
    const title = element("h2", "section-heading", trigger.textContent.trim());
    title.id = `${dialog.id}-title`;
    dialog.setAttribute("aria-labelledby", title.id);
    const close = element("button", "nav-dialog-close", "Close");
    close.type = "button";
    close.autofocus = true;
    header.append(title, close);
    dialog.append(header);

    trigger.addEventListener("click", () => dialog.showModal());
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
            dialog.close();
        }
    });
    dialog.addEventListener("close", () => {
        const returnTarget = trigger.closest(".nav-links").hidden ? document.querySelector(".nav-toggle") : trigger;
        returnTarget.focus({ preventScroll: true });
    });

    document.body.append(dialog);
    trigger.hidden = false;
    return dialog;
}
