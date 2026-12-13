function profileText(value) {
    return typeof value === "string" ? value.trim() : "";
}

function renderHero(profile) {
    const hero = document.querySelector("#home");
    if (!hero) return;
    const name = profileText(profile.name);
    const title = profileText(profile.title);
    if (name) hero.querySelector("#hero-title").textContent = name;
    if (title) hero.querySelector(".hero-role").textContent = title;
    const location = hero.querySelector(".hero-location");
    location.textContent = profileText(profile.location);
    location.hidden = !location.textContent;
    const languages = hero.querySelector(".hero-languages");
    const languageNames = profileText(profile.languages);
    languages.querySelector(".hero-language-names").textContent = languageNames;
    languages.hidden = !languageNames;

    renderHeroPhotos(hero.querySelector(".hero-photos"), profile.heroImages);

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

async function renderHeroPhotos(gallery, photos) {
    const entries = galleryImages(photos, "Hero photo");
    if (!entries.length) return;

    const candidates = await Promise.all(entries.map((entry) => {
        const image = projectImage(entry, entry.label, "eager");
        return image.decode().then(() => image, () => null);
    }));
    const images = candidates.filter(Boolean);
    if (!images.length) return;

    for (let index = images.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [images[index], images[swapIndex]] = [images[swapIndex], images[index]];
    }

    const area = gallery.querySelector(".hero-photo-area");
    if (images.length === 1) {
        area.replaceChildren(images[0]);
        return;
    }

    let frontCard;
    const cards = images.map((image) => {
        const card = mediaButton("hero-photo-card", "", `Bring photo to front. ${image.alt}`);
        card.append(image);
        card.addEventListener("click", () => {
            frontCard?.removeAttribute("data-front");
            card.dataset.front = "";
            frontCard = card;
        });
        return card;
    });
    area.replaceChildren(...cards);
    animateHeroPhotos(gallery, cards);
}

function animateHeroPhotos(gallery, cards) {
    const positions = new Map();
    const animations = new Map();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const toggle = mediaButton("media-control hero-photo-toggle", "Pause", "Pause photo movement");
    let paused = false;

    function choosePosition() {
        let bestPosition;
        let bestSpacing = -1;
        for (let attempt = 0; attempt < 8; attempt += 1) {
            const x = Math.random() * 148 - 74;
            const y = Math.random() * 120 - 60;
            let spacing = Infinity;
            for (const position of positions.values()) {
                spacing = Math.min(spacing, Math.hypot(x - position.x, y - position.y));
            }
            if (spacing > bestSpacing) {
                bestSpacing = spacing;
                bestPosition = { x, y, angle: Math.random() * 16 - 8 };
            }
            if (spacing >= 54) break;
        }
        return bestPosition;
    }

    function placePhoto(card) {
        const position = choosePosition();
        positions.set(card, position);
        card.style.transform = `translate(${position.x}%, ${position.y}%) rotate(${position.angle}deg)`;
    }

    function movePhoto(card) {
        const from = card.style.transform;
        placePhoto(card);
        const animation = card.animate(
            [{ transform: from }, { transform: card.style.transform }],
            { duration: 8500 + Math.random() * 6000, easing: "ease-in-out" }
        );
        animations.set(card, animation);
        animation.onfinish = () => {
            animations.delete(card);
            if (!paused && !motion.matches) movePhoto(card);
        };
    }

    function syncMotion() {
        for (const card of cards) {
            const animation = animations.get(card);
            if (paused || motion.matches) {
                animation?.pause();
            } else if (animation) {
                animation.play();
            } else {
                movePhoto(card);
            }
        }
    }

    cards.forEach(placePhoto);
    toggle.addEventListener("click", () => {
        paused = !paused;
        toggle.textContent = paused ? "Play" : "Pause";
        toggle.setAttribute("aria-label", paused ? "Play photo movement" : "Pause photo movement");
        syncMotion();
    });
    motion.addEventListener("change", syncMotion);
    gallery.append(toggle);
    syncMotion();
}

function renderAbout(profile) {
    const trigger = document.querySelector("#about-trigger");
    if (!trigger) return;
    const dialog = createNavigationDialog(trigger);
    dialog.classList.add("about-dialog");
    dialog.querySelector("h2").prepend(skillIcon("About Me", "images/about.svg"));

    const layout = element("div", "about-layout");
    const story = element("section", "about-panel about-background");
    story.append(element("h3", "", "Background"));
    const introduction = profileText(profile.introduction);
    const paragraphs = Array.isArray(profile.biography) ? profile.biography : [profile.biography];
    if (introduction) story.append(element("p", "about-lead", introduction));
    for (const paragraph of paragraphs.map(profileText).filter(Boolean)) {
        story.append(element("p", "", paragraph));
    }
    if (story.childElementCount > 1) layout.append(story);

    const interests = element("dl", "about-interests");
    for (const group of profile.interests ?? []) {
        const label = profileText(group.label);
        const items = (group.items ?? []).map(profileText).filter(Boolean);
        if (!label || !items.length) continue;
        const row = element("div", "about-interest-group");
        const description = element("dd");
        const list = element("ul", "about-interest-list");
        list.setAttribute("role", "list");
        list.append(...items.map((item) => element("li", "", item)));
        description.append(list);
        row.append(element("dt", "", label), description);
        interests.append(row);
    }
    if (interests.childElementCount) {
        const panel = element("section", "about-panel");
        panel.append(element("h3", "", "Outside of Work"), interests);
        layout.append(panel);
    }
    dialog.append(layout);
}

function renderTrainingGallery(section) {
    if (!section) return;
    const gallery = section.querySelector(".training-gallery");
    const frame = gallery.querySelector(".training-photo-frame");
    const placeholder = frame.querySelector(".training-photo-placeholder");
    const caption = gallery.querySelector(".training-photo-caption");
    const slides = [...section.querySelectorAll("[data-training-topic]")].flatMap((item) => {
        const topic = item.textContent.trim();
        const photos = galleryImages(trainingPhotos[item.dataset.trainingTopic], topic);
        return photos.length ? photos.map((photo) => ({ topic, photo })) : [{ topic }];
    });
    if (!slides.length) return;

    const { bar, counter } = mediaNavigation(slides.length, step, "Training photo navigation");
    let active = 0;
    let currentImage;

    function step(direction) {
        active = (active + direction + slides.length) % slides.length;
        const { topic, photo } = slides[active];
        caption.textContent = topic;
        counter.setAttribute("aria-label", `${topic}, photo ${active + 1} of ${slides.length}`);
        counter.textContent = mediaCounterText(active, slides.length);

        currentImage?.remove();
        placeholder.hidden = false;
        const image = projectImage(photo, `${topic} training photo`);
        currentImage = image;
        if (!image) return;

        image.draggable = false;
        image.addEventListener("load", () => {
            if (image !== currentImage) return;
            image.dataset.ready = "";
            placeholder.hidden = true;
        }, { once: true });
        image.addEventListener("error", () => image.remove(), { once: true });
        frame.append(image);
    }

    gallery.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
    });
    bindMediaGestures(frame, step);
    gallery.append(bar);
    step(0);
    gallery.hidden = false;
}

renderHero(personalProfile);
renderAbout(personalProfile);
renderTrainingGallery(document.querySelector("#training"));
