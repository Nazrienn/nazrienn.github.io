function profileText(value) {
    return typeof value === "string" ? value.trim() : "";
}

function renderHero(profile) {
    const hero = document.querySelector("#home");
    const name = profileText(profile.name);
    const title = profileText(profile.title);
    if (name) hero.querySelector("#hero-title").textContent = name;
    if (title) hero.querySelector(".hero-role").textContent = title;
    if (profileText(profile.heroIntroduction)) hero.querySelector(".hero-description").textContent = profile.heroIntroduction;
    const location = hero.querySelector(".hero-location");
    location.textContent = profileText(profile.location);
    location.hidden = !location.textContent;

    const image = projectImage(profile.image, `Portrait of ${name}`, "eager");
    if (image) {
        image.className = "hero-portrait";
        image.fetchPriority = "high";
        image.addEventListener("load", () => hero.querySelector(".hero-art").append(image), { once: true });
    }

    if (publishPersonSchema && name) {
        const schema = document.createElement("script");
        schema.type = "application/ld+json";
        schema.textContent = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name,
            ...(title ? { jobTitle: title } : {}),
        });
        document.head.append(schema);
    }
}

function renderAbout(profile) {
    const story = document.querySelector("#about-story");
    const introduction = profileText(profile.introduction);
    const paragraphs = Array.isArray(profile.biography) ? profile.biography : [profile.biography];
    story.replaceChildren();
    if (introduction) story.append(element("p", "about-lead", introduction));
    for (const paragraph of paragraphs.map(profileText).filter(Boolean)) {
        story.append(element("p", "about-bio", paragraph));
    }
}

renderHero(personalProfile);
renderAbout(personalProfile);
