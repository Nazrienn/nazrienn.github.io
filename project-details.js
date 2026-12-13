function caseItems(value) {
    const items = Array.isArray(value) ? value : [value];
    return items.filter((item) => typeof item === "string" && item.trim());
}

// Case study fields can be a paragraph or a list of short points.
function caseBlock(label, value) {
    const items = caseItems(value);
    if (!items.length) return null;

    const block = element("div", "case-block");
    if (label) block.append(element("h3", "", label));
    if (Array.isArray(value)) {
        const list = element("ul", "case-list");
        items.forEach((item) => list.append(element("li", "", item)));
        block.append(list);
    } else {
        block.append(element("p", "", items[0]));
    }
    return block;
}

function caseSection(sections, id, title, blocks) {
    const content = blocks.filter(Boolean);
    if (!content.length) return;

    const section = element("section", "case-section");
    section.id = `case-${id}`;
    const heading = element("h2", "case-section-title");
    heading.id = `${section.id}-title`;
    heading.textContent = title;
    section.setAttribute("aria-labelledby", heading.id);

    const body = element("div", "case-section-body");
    body.append(...content);
    section.append(heading, body);
    sections.append(section);
}

function caseCover(imageData, description) {
    const image = projectImage(imageData, description);
    if (!image) return null;

    const figure = element("figure", "case-cover");
    const frame = element("div", "case-image-frame");
    if (image.width > 0 && image.height > 0) {
        frame.style.setProperty("--cover-ratio", `${image.width} / ${image.height}`);
    }
    image.loading = "eager";
    image.addEventListener("error", () => figure.remove(), { once: true });

    frame.append(image);
    figure.append(frame);
    if (imageData?.caption?.trim()) {
        figure.append(element("figcaption", "", imageData.caption));
    }
    return figure;
}

function caseHeader(project) {
    const header = document.querySelector("#case-heading");
    const category = element("p", "case-category");
    category.append(element("span", "", projectCategories[project.category]));
    if (project.year) category.append(element("span", "case-year", project.year));
    if (isSampleProject(project)) category.append(element("span", "case-sample", "Sample case study"));

    const title = element("h1", "case-title", project.title);
    title.id = "case-title";
    header.append(category, title);
    if (project.description) header.append(element("p", "case-description", project.description));

    const metadata = [
        ["Role", project.role],
        ["Platform", project.platform],
        ["Duration", project.duration],
        ["Project type", project.projectType],
        ["Status", project.status],
    ];
    const facts = element("dl", "case-facts");
    for (const [label, value] of metadata) {
        const items = caseItems(value);
        if (!items.length) continue;
        const fact = element("div");
        fact.append(element("dt", "", label), element("dd", "", items.join(", ")));
        facts.append(fact);
    }
    if (facts.childElementCount) header.append(facts);

    const cover = caseCover(project.coverImage, `${project.title} cover`);
    if (cover) header.append(cover);
}

function caseChallenges(challenges) {
    const entries = element("div", "case-challenges");
    for (const entry of Array.isArray(challenges) ? challenges : []) {
        if (!entry) continue;
        const { challenge, solution, decision } = entry;
        const blocks = [
            caseBlock("Technical challenge", challenge),
            caseBlock("Solution", solution),
            caseBlock("Development decision", decision),
        ].filter(Boolean);
        if (!blocks.length) continue;
        const group = element("div", "case-challenge");
        group.append(...blocks);
        entries.append(group);
    }
    return entries.childElementCount ? entries : null;
}

async function caseResources(project) {
    const resources = [
        ["GitHub repository", project.githubUrl],
        ["Live demo", project.demoUrl],
        ["App Store", project.appStoreUrl],
        ["Google Play", project.googlePlayUrl],
        ["PDF documentation", await publicAttachmentUrl(project.pdfUrl, true)],
    ];
    const links = element("ul", "case-resource-list");
    links.setAttribute("role", "list");
    for (const [label, value] of resources) {
        const url = mediaUrl(value);
        if (!url) continue;
        const item = element("li");
        const link = element("a", "project-link", label);
        link.href = url;
        item.append(link);
        links.append(item);
    }
    return links.childElementCount ? links : null;
}

function caseNavigation(previous, next) {
    const navigation = document.querySelector("#case-navigation");
    const neighbours = element("div", "case-neighbours");
    for (const [label, project] of [["Previous project", previous], ["Next project", next]]) {
        if (!project) continue;
        const link = element("a", "case-neighbour");
        link.href = projectDetailsUrl(project.id);
        link.append(element("span", "case-neighbour-label", label), element("strong", "", project.title));
        neighbours.append(link);
    }
    const back = element("a", "project-link", "Back to all projects");
    back.href = "index.html#works";
    if (neighbours.childElementCount) navigation.append(neighbours);
    navigation.append(back);
}

async function revealCaseSection(article) {
    const hash = location.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target?.classList.contains("case-section")) return;

    // Resolve the size of earlier images before positioning a section link.
    const earlierImages = [...article.querySelectorAll("img")].filter(
        (image) => !image.closest(".media-gallery")
            && (image.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING),
    );
    earlierImages.forEach((image) => { image.loading = "eager"; });
    await Promise.allSettled([document.fonts.ready, ...earlierImages.map((image) => image.decode())]);

    if (location.hash !== hash || document.activeElement !== document.body) return;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "instant" });
}

function renderCaseStudy() {
    const id = new URLSearchParams(location.search).get("id");
    const allProjects = portfolioProjects();
    const position = allProjects.findIndex((project) => project.id === id);
    if (position === -1) {
        document.querySelector("#case-missing").hidden = false;
        setCaseMetadata("Project not found", "Browse the available project case studies in this portfolio.", true);
        return;
    }

    const project = allProjects[position];
    const article = document.querySelector("#case-study");
    const sections = document.querySelector("#case-sections");
    const process = project.process ?? {};
    setCaseMetadata(project.title, project.description || `${project.title}, a case study from ${personalProfile.name}’s portfolio.`, isSampleProject(project));
    caseHeader(project);

    caseSection(sections, "overview", "Project overview", [
        caseBlock("Background", project.overview),
        caseBlock("Objectives", project.objectives),
        caseBlock("Problem statement", project.problem),
        caseBlock("Proposed solution", project.solution),
    ]);
    caseSection(sections, "contributions", "My Contributions", [
        caseBlock("Responsibilities", project.responsibilities),
        caseBlock("Features I developed", project.features),
        caseBlock("", project.contributions),
        caseBlock("Individual or team contributions", project.teamContributions),
    ]);
    caseSection(sections, "technologies", "Technology stack",
        technologyGroups(project.technologies).map(([label, items]) => caseBlock(label, items)));
    caseSection(sections, "process", "Development process", [
        caseBlock("Planning", process.planning),
        caseBlock("Design", process.design),
        caseBlock("Development", process.development),
        caseBlock("Testing", process.testing),
        caseBlock("Deployment", process.deployment),
    ]);
    const isGame = project.category === "game-development";
    caseSection(sections, "screenshots", isGame ? "Gameplay Screenshots" : "Screenshots", [caseScreenshots(project)]);
    caseSection(sections, "demo", isGame ? "Gameplay Video" : "Video Demo", [caseDemo(project)]);
    caseSection(sections, "challenges", "Challenges and solutions", [caseChallenges(project.challenges)]);
    caseSection(sections, "outcomes", "Outcomes and learnings", [
        caseBlock("Results", project.outcomes),
        caseBlock("Lessons learned", project.lessons),
        caseBlock("Future improvements", project.futureImprovements),
    ]);
    caseNavigation(allProjects[position - 1], allProjects[position + 1]);
    article.hidden = false;
    if (location.hash !== "#case-resources") revealCaseSection(article);
    caseResources(project).then((resources) => {
        caseSection(sections, "resources", "External resources", [resources]);
        if (location.hash === "#case-resources") revealCaseSection(article);
    });
}

function setCaseMetadata(name, description, noindex) {
    const title = `${name} | ${personalProfile.name}`;
    document.title = title;
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
        document.querySelector(selector).content = title;
    }
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
        document.querySelector(selector).content = description;
    }
    if (noindex) {
        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = "noindex";
        document.head.append(robots);
    }
}

renderCaseStudy();
