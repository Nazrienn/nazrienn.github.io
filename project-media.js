function mediaButton(className, text, label = text) {
    const button = element("button", className, text);
    button.type = "button";
    button.setAttribute("aria-label", label);
    return button;
}

function mediaOrientation(value) {
    return ["portrait", "landscape", "square"].includes(value) ? value : "";
}

function mediaCounterText(index, total) {
    return [index + 1, total].map((number) => String(number).padStart(2, "0")).join(" / ");
}

function mediaNavigation(total, select, label) {
    const bar = element("div", "media-arrows");
    const previous = mediaButton("media-control media-arrow", "←", "Previous image");
    const next = mediaButton("media-control media-arrow", "→", "Next image");
    const counter = element("span", "media-counter");
    counter.setAttribute("role", "status");
    counter.setAttribute("aria-atomic", "true");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", label);
    previous.disabled = next.disabled = total < 2;
    previous.addEventListener("click", () => select(-1));
    next.addEventListener("click", () => select(1));
    bar.append(previous, counter, next);
    return { bar, counter };
}

function galleryCaption(caption, entry) {
    const parts = [
        entry.title && element("strong", "media-caption-title", entry.title),
        entry.caption && element("span", "", entry.caption),
    ].filter(Boolean);
    caption.replaceChildren(...parts);
    caption.hidden = !parts.length;
}

function showGalleryPicture(frame, entry, onReady, onError) {
    const image = projectImage(entry, entry.label);
    const status = element("span", "media-image-status", "Loading image…");
    frame.dataset.state = "loading";
    frame.replaceChildren(status);
    image.loading = "eager";
    image.draggable = false;
    if (entry.deviceFrame) image.classList.add("media-device-frame");

    image.addEventListener("load", () => {
        if (!frame.contains(image)) return;
        status.remove();
        frame.dataset.state = "ready";
        onReady(image);
    }, { once: true });
    image.addEventListener("error", () => {
        if (!frame.contains(image)) return;
        image.remove();
        status.textContent = "Image unavailable.";
        frame.dataset.state = "error";
        onError?.();
    }, { once: true });
    frame.append(image);
}

function galleryThumbnails(entries, select) {
    const strip = element("div", "media-thumbnails");
    strip.setAttribute("role", "group");
    strip.setAttribute("aria-label", "Screenshot thumbnails");
    const addImage = (button, source) => {
        const image = projectImage(source, "");
        if (!image) return;
        image.addEventListener("error", () => image.remove(), { once: true });
        button.append(image);
    };
    const buttons = entries.map((entry, index) => {
        const position = String(index + 1).padStart(2, "0");
        const button = mediaButton("media-thumbnail", "", `${position} · ${entry.label}`);
        button.dataset.orientation = entry.orientation;
        const number = element("span", "", position);
        number.setAttribute("aria-hidden", "true");
        button.append(number);
        if (entry.thumbnail) addImage(button, entry.thumbnail);
        button.addEventListener("click", () => select(index));
        return button;
    });

    function markActive(index) {
        buttons.forEach((button, position) => {
            if (position === index) button.setAttribute("aria-current", "true");
            else button.removeAttribute("aria-current");
        });
        const available = strip.getBoundingClientRect();
        const active = buttons[index].getBoundingClientRect();
        const left = Math.min(0, active.left - available.left) + Math.max(0, active.right - available.right);
        if (left) {
            const smooth = matchMedia("(prefers-reduced-motion: no-preference)").matches;
            strip.scrollBy({ left, behavior: smooth ? "smooth" : "instant" });
        }
    }

    strip.append(...buttons);
    return {
        strip,
        markActive,
        focus: (index) => buttons[index].focus({ preventScroll: true }),
        showLoadedThumbnail(index, source) {
            if (!buttons[index].querySelector("img")) addImage(buttons[index], source);
        },
    };
}

// In the page gallery a vertical gesture can still scroll the document.
// In the viewer, dragging pans the picture whenever it is zoomed.
function bindMediaGestures(surface, swipe, pan) {
    let pointer;
    let ignoreClick = false;

    surface.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        ignoreClick = false;
        const dragging = pan?.enabled() ?? false;
        if (!dragging && event.pointerType === "mouse") return;
        pointer = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            lastX: event.clientX,
            lastY: event.clientY,
            dragging,
        };
        if (dragging) surface.setPointerCapture(event.pointerId);
    });

    surface.addEventListener("pointermove", (event) => {
        if (pointer?.id !== event.pointerId || !pointer.dragging) return;
        pan.move(event.clientX - pointer.lastX, event.clientY - pointer.lastY);
        pointer.lastX = event.clientX;
        pointer.lastY = event.clientY;
    });

    surface.addEventListener("pointerup", (event) => {
        if (pointer?.id !== event.pointerId) return;
        const dx = event.clientX - pointer.startX;
        const dy = event.clientY - pointer.startY;
        const isSwipe = !pointer.dragging && Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2;
        pointer = null;
        if (isSwipe) {
            ignoreClick = true;
            swipe(dx < 0 ? 1 : -1);
        }
    });

    surface.addEventListener("pointercancel", () => { pointer = null; });
    surface.addEventListener("lostpointercapture", () => { pointer = null; });
    surface.addEventListener("click", (event) => {
        if (ignoreClick && event.detail) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
        ignoreClick = false;
    }, true);
}

function createImageViewer(total, step) {
    const dialog = element("dialog", "media-dialog");
    dialog.setAttribute("aria-label", "Fullscreen image viewer");
    const header = element("div", "media-dialog-header");
    const close = mediaButton("media-control", "Close");
    close.autofocus = true;
    const { bar, counter } = mediaNavigation(total, step, "Fullscreen image navigation");
    const stage = element("div", "media-dialog-stage");
    stage.tabIndex = 0;
    stage.setAttribute("aria-label", "Image preview. Use left and right arrows to change images. Hold Shift and use the arrows to pan a zoomed image.");
    const picture = element("div", "media-picture");
    const caption = element("div", "media-caption");
    const footer = element("div", "media-dialog-controls");
    const tools = element("div", "media-zoom-tools");
    tools.setAttribute("role", "group");
    tools.setAttribute("aria-label", "Image zoom");
    const zoomOut = mediaButton("media-control media-arrow", "−", "Zoom out");
    const reset = mediaButton("media-control", "Reset · 100%", "Reset zoom");
    const zoomIn = mediaButton("media-control media-arrow", "+", "Zoom in");
    let image;
    let trigger;
    let backgroundScroll;
    let zoom = 1;
    let x = 0;
    let y = 0;

    function applyZoom() {
        zoomOut.disabled = reset.disabled = !image || zoom === 1;
        zoomIn.disabled = !image || zoom === 4;
        reset.textContent = `Reset · ${Math.round(zoom * 100)}%`;
        reset.setAttribute("aria-label", `Reset · ${Math.round(zoom * 100)}% zoom`);
        stage.classList.toggle("is-zoomed", zoom > 1);
        if (!image) return;
        const boundX = Math.max(0, (image.offsetWidth * zoom - stage.clientWidth) / 2);
        const boundY = Math.max(0, (image.offsetHeight * zoom - stage.clientHeight) / 2);
        x = Math.max(-boundX, Math.min(boundX, x));
        y = Math.max(-boundY, Math.min(boundY, y));
        image.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
    }

    function setZoom(value) {
        zoom = Math.max(1, Math.min(4, value));
        if (zoom === 1) x = y = 0;
        applyZoom();
    }

    function pan(dx, dy) {
        x += dx;
        y += dy;
        applyZoom();
    }

    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    dialog.addEventListener("keydown", (event) => {
        const direction = directions[event.key];
        if (!direction) return;
        const [dx, dy] = direction;
        if (event.shiftKey && zoom > 1) {
            event.preventDefault();
            pan(dx * 48, dy * 48);
        } else if (dx) {
            event.preventDefault();
            step(dx);
        }
    });

    close.addEventListener("click", () => dialog.close());
    zoomOut.addEventListener("click", () => {
        setZoom(zoom - 0.5);
        if (zoomOut.disabled) zoomIn.focus();
    });
    reset.addEventListener("click", () => {
        setZoom(1);
        zoomIn.focus();
    });
    zoomIn.addEventListener("click", () => {
        setZoom(zoom + 0.5);
        if (zoomIn.disabled) zoomOut.focus();
    });
    bindMediaGestures(stage, step, { enabled: () => zoom > 1, move: pan });
    window.addEventListener("resize", () => { if (dialog.open) applyZoom(); });
    dialog.addEventListener("close", () => {
        if (dialog.open) return;
        picture.replaceChildren();
        image = null;
        document.documentElement.classList.remove("media-dialog-open");
        document.documentElement.style.removeProperty("--media-scroll-top");
        window.scrollTo({ top: backgroundScroll, behavior: "instant" });
        trigger?.focus({ preventScroll: true });
    });

    header.append(close);
    stage.append(picture);
    tools.append(zoomOut, reset, zoomIn);
    footer.append(bar, tools);
    dialog.append(header, stage, caption, footer);
    document.body.append(dialog);

    return {
        get open() { return dialog.open; },
        show(button) {
            trigger = button;
            backgroundScroll = window.scrollY;
            document.documentElement.style.setProperty("--media-scroll-top", `-${backgroundScroll}px`);
            document.documentElement.classList.add("media-dialog-open");
            dialog.showModal();
            close.focus({ preventScroll: true });
        },
        update(entry, index) {
            if (tools.contains(document.activeElement)) stage.focus({ preventScroll: true });
            image = null;
            setZoom(1);
            counter.textContent = mediaCounterText(index, total);
            galleryCaption(caption, entry);
            showGalleryPicture(picture, entry, (loaded) => {
                image = loaded;
                applyZoom();
            });
        },
    };
}

function galleryImages(images, label) {
    return (Array.isArray(images) ? images : []).map((image, position) => {
        const data = typeof image === "string" ? { src: image } : image;
        return {
            ...data,
            src: mediaUrl(data?.src),
            thumbnail: mediaUrl(data?.thumbnail),
            orientation: mediaOrientation(data?.orientation),
            label: data?.title || data?.alt || `${label} ${position + 1}`,
        };
    }).filter((entry) => entry.src);
}

function caseScreenshots(project) {
    const images = galleryImages(project.galleryImages, `${project.title} screenshot`);
    const entries = images.length ? images : Array.from({ length: project.screenshotPlaceholders ?? 0 }, (_, index) => {
        const title = `Screenshot ${index + 1}`;
        return { title, label: title, orientation: "landscape" };
    });
    if (!entries.length) return null;

    const gallery = element("div", "media-gallery");
    gallery.setAttribute("role", "group");
    gallery.setAttribute("aria-label", "Screenshot gallery");
    const figure = element("figure", "media-figure");
    const preview = mediaButton("media-preview", "", "Open screenshot fullscreen");
    const picture = element("span", "media-picture");
    const expand = element("span", "media-expand", "Fullscreen ⤢");
    expand.setAttribute("aria-hidden", "true");
    const caption = element("figcaption", "media-caption");
    const { bar, counter } = mediaNavigation(entries.length, step, "Image navigation");
    const thumbs = galleryThumbnails(entries, select);
    let active = -1;
    let viewer;

    function select(index) {
        if (active === index) return;
        active = index;
        const entry = entries[index];
        preview.setAttribute("aria-label", `Open ${entry.label} fullscreen`);
        preview.removeAttribute("aria-disabled");
        counter.textContent = mediaCounterText(index, entries.length);
        galleryCaption(caption, entry);
        thumbs.markActive(index);
        if (!entry.src) {
            picture.dataset.state = "placeholder";
            picture.replaceChildren(element("span", "media-image-status", "Screenshot coming soon."));
            preview.setAttribute("aria-disabled", "true");
            preview.setAttribute("aria-label", `${entry.label} coming soon`);
            return;
        }
        showGalleryPicture(picture, entry, () => thumbs.showLoadedThumbnail(index, entry.src), () => {
            preview.setAttribute("aria-disabled", "true");
            preview.setAttribute("aria-label", `${entry.label} unavailable`);
        });
        if (viewer?.open) viewer.update(entry, index);
    }

    function step(direction) {
        select((active + direction + entries.length) % entries.length);
    }

    preview.addEventListener("click", () => {
        if (preview.getAttribute("aria-disabled") === "true") return;
        viewer ??= createImageViewer(entries.length, step);
        viewer.show(preview);
        viewer.update(entries[active], active);
    });

    gallery.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
        if (thumbs.strip.contains(event.target)) thumbs.focus(active);
    });

    bindMediaGestures(preview, step);
    preview.append(picture, expand);
    figure.append(preview, caption);
    gallery.append(figure, bar, thumbs.strip);
    select(0);
    return gallery;
}

function renderModellingGallery(gallery, updateCount) {
    for (const model of modellingProjects) {
        const title = typeof model?.title === "string" ? model.title.trim() : "";
        if (!title || model.visible === false || model.sample) continue;
        const entries = [
            ...galleryImages(model.images, `${title} render`),
            ...galleryImages(model.wireframes, `${title} wireframe`),
        ];
        if (!entries.length) continue;

        const figure = element("figure", "model-figure");
        const button = mediaButton("model-preview", "", `Open ${title} fullscreen`);
        button.disabled = true;
        const caption = element("figcaption", "model-caption");
        caption.append(element("h4", "", title));
        if (model.description) caption.append(element("p", "", model.description));

        let previewIndex = 0;
        let active = 0;
        let viewer;
        function setPreview() {
            const entry = entries[previewIndex];
            if (!entry) {
                figure.remove();
                updateCount(gallery.childElementCount);
                return;
            }
            const image = projectImage(entry.thumbnail || entry.src, "");
            image.addEventListener("load", () => { button.disabled = false; }, { once: true });
            image.addEventListener("error", () => {
                if (image.src !== entry.src) {
                    image.src = entry.src;
                } else {
                    previewIndex++;
                    setPreview();
                }
            });
            button.replaceChildren(image);
        }

        function step(direction) {
            active = (active + direction + entries.length) % entries.length;
            viewer.update(entries[active], active);
        }

        button.addEventListener("click", () => {
            active = previewIndex;
            viewer ??= createImageViewer(entries.length, step);
            viewer.show(button);
            viewer.update(entries[active], active);
        });
        figure.append(button, caption);
        gallery.append(figure);
        setPreview();
    }
    updateCount(gallery.childElementCount);
}

function videoTracks(video, tracks) {
    const entries = Array.isArray(tracks) ? tracks : [tracks];
    for (const entry of entries) {
        const data = typeof entry === "string" ? { src: entry } : entry;
        const src = mediaUrl(data?.src);
        if (!src) continue;
        const track = document.createElement("track");
        track.kind = data.kind === "subtitles" ? "subtitles" : "captions";
        track.srclang = data.srcLang || "en";
        track.label = data.label || "Captions";
        track.default = data.default === true;
        track.src = src;
        video.append(track);
    }
}

function localDemo(entry, title, pauses, pauseOthers) {
    const video = element("video", "case-player");
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", title);
    const poster = mediaUrl(entry.poster);
    if (poster) video.poster = poster;
    videoTracks(video, entry.captions);
    pauses.set(video, () => video.pause());
    video.addEventListener("play", () => pauseOthers(video));
    video.addEventListener("error", () => {
        pauses.delete(video);
        video.replaceWith(element("p", "case-video-error", "Video unavailable."));
    }, { once: true });
    video.src = entry.src;
    return video;
}

let youtubeApi;

function loadYouTubeApi() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    youtubeApi ??= new Promise((resolve) => {
        const script = document.createElement("script");
        window.onYouTubeIframeAPIReady = () => resolve(window.YT);
        script.src = "https://www.youtube.com/iframe_api";
        script.addEventListener("error", () => {
            youtubeApi = null;
            resolve(null);
        }, { once: true });
        document.head.append(script);
    });
    return youtubeApi;
}

function youtubeDemo(entry, title, pauses, pauseOthers) {
    const block = element("div", "case-youtube");
    const actions = element("div", "case-video-actions");
    const load = mediaButton("case-video-load", "Load YouTube video", `Load YouTube video: ${title}`);
    const open = element("a", "project-link", "Open on YouTube");
    open.href = `https://www.youtube.com/watch?v=${entry.src}`;
    const poster = projectImage(entry.poster, "");
    if (poster) {
        poster.className = "case-youtube-poster";
        poster.addEventListener("error", () => poster.remove(), { once: true });
        block.append(poster);
    }
    actions.append(load, open);
    block.append(actions);

    load.addEventListener("click", async () => {
        pauseOthers();
        const frame = element("iframe", "case-player");
        frame.id = `youtube-${entry.src}`;
        frame.title = title;
        frame.loading = "lazy";
        const embed = new URL(`https://www.youtube-nocookie.com/embed/${entry.src}`);
        embed.searchParams.set("playsinline", "1");
        const hosted = ["https:", "http:"].includes(location.protocol);
        if (hosted) {
            embed.searchParams.set("enablejsapi", "1");
            embed.searchParams.set("origin", location.origin);
        }
        frame.src = embed.href;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allowFullscreen = true;
        poster?.remove();
        actions.before(frame);
        load.remove();
        frame.focus();

        if (!hosted) return;
        const api = await loadYouTubeApi();
        if (!api?.Player || !frame.isConnected) return;
        new api.Player(frame, {
            events: {
                onReady: ({ target }) => pauses.set(frame, () => {
                    if ([api.PlayerState.PLAYING, api.PlayerState.BUFFERING].includes(target.getPlayerState())) {
                        target.pauseVideo();
                    }
                }),
                onStateChange: ({ data }) => {
                    if (data === api.PlayerState.PLAYING) pauseOthers(frame);
                },
            },
        });
    }, { once: true });

    return block;
}

function linkedInDemo(entry, title) {
    const embedUrl = new URL(entry.src);
    const compact = embedUrl.searchParams.get("compact") === "1";
    const post = element("div", "case-linkedin-post");
    const link = element("a", "project-link", "Open on LinkedIn");
    link.href = `${embedUrl.origin}${embedUrl.pathname.replace("/embed/feed/", "/feed/")}`;

    // LinkedIn's embed allows HTTP(S) pages as ancestors, so local files use the post link.
    if (!["http:", "https:"].includes(location.protocol)) {
        post.append(link);
        return post;
    }

    const frame = element("iframe", "case-linkedin-embed");
    frame.classList.toggle("case-linkedin-embed-compact", compact);
    frame.src = embedUrl.href;
    frame.title = `${title} on LinkedIn`;
    frame.width = "504";
    frame.height = compact ? "399" : "506";
    frame.loading = "lazy";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";

    post.append(frame, link);
    return post;
}

function driveDemo(entry, title) {
    const container = element("div", "case-drive-video");
    const viewUrl = new URL(entry.src);
    viewUrl.pathname = viewUrl.pathname.replace(/\/preview$/, "/view");
    const link = element("a", "project-link", "Open in Google Drive");
    link.href = viewUrl.href;

    if (["http:", "https:"].includes(location.protocol)) {
        const frame = element("iframe", "case-player");
        frame.title = `${title} on Google Drive`;
        frame.loading = "lazy";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.src = entry.src;
        container.append(frame);
    }

    container.append(link);
    return container;
}

function caseVideoPlayer(entry, title, pauses) {
    if (entry.type === "linkedin") return linkedInDemo(entry, title);
    if (entry.type === "drive") return driveDemo(entry, title);
    function pauseOthers(active) {
        for (const [player, pause] of pauses) {
            if (player !== active) pause();
        }
    }

    return entry.type === "youtube"
        ? youtubeDemo(entry, title, pauses, pauseOthers)
        : localDemo(entry, title, pauses, pauseOthers);
}

function expandableCaseVideos(project, entries) {
    const gallery = element("div", "case-players");
    const grid = element("div", "case-video-grid");
    const panel = element("div", "case-video-panel");
    const header = element("div", "case-video-panel-header");
    const title = element("h3", "");
    const close = mediaButton("media-control", "Close video");
    const body = element("div", "case-video-card");
    const pauses = new Map();
    let activeButton;

    panel.id = "case-expanded-video";
    panel.hidden = true;
    panel.setAttribute("role", "region");
    title.id = "case-expanded-video-title";
    panel.setAttribute("aria-labelledby", title.id);
    header.append(title, close);
    panel.append(header, body);

    function collapse() {
        if (!activeButton) return;
        const video = body.querySelector("video");
        body.replaceChildren();
        if (video) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        }
        pauses.clear();
        panel.hidden = true;
        activeButton.setAttribute("aria-expanded", "false");
        activeButton = null;
    }

    function closePlayer() {
        const trigger = activeButton;
        collapse();
        trigger?.focus();
    }

    close.addEventListener("click", closePlayer);
    gallery.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !activeButton || document.fullscreenElement) return;
        event.preventDefault();
        closePlayer();
    });

    entries.forEach((entry, index) => {
        const name = entry.title || `${project.title} video ${index + 1}`;
        const button = mediaButton("case-video-tile", "", name);
        button.setAttribute("aria-controls", panel.id);
        button.setAttribute("aria-expanded", "false");

        const thumbnail = element("span", "case-video-tile-thumbnail");
        const poster = projectImage(entry.poster, "");
        if (poster) {
            poster.addEventListener("error", () => poster.remove(), { once: true });
            thumbnail.append(poster);
        }
        const play = element("span", "case-video-tile-play");
        play.setAttribute("aria-hidden", "true");
        thumbnail.append(play);
        if (entry.duration) thumbnail.append(element("span", "case-video-tile-duration", entry.duration));
        button.append(thumbnail, element("span", "case-video-tile-title", name));

        button.addEventListener("click", () => {
            const alreadyOpen = activeButton === button;
            collapse();
            if (alreadyOpen) return;

            activeButton = button;
            button.setAttribute("aria-expanded", "true");
            title.textContent = name;
            body.dataset.orientation = mediaOrientation(entry.orientation);
            if (entry.description) body.append(element("p", "case-video-description", entry.description));
            const player = caseVideoPlayer(entry, name, pauses);
            body.append(player);
            panel.hidden = false;
            panel.scrollIntoView({ block: "nearest", behavior: "instant" });
            close.focus({ preventScroll: true });
            if (player instanceof HTMLVideoElement) player.play().catch(() => {});
        });
        grid.append(button);
    });

    gallery.append(grid, panel);
    return gallery;
}

function caseDemo(project) {
    const entries = projectVideos(project);
    if (!entries.length) {
        return project.videoPlaceholder
            ? element("p", "case-video-placeholder", project.videoPlaceholder)
            : null;
    }
    if (project.videoLayout === "expandable") return expandableCaseVideos(project, entries);

    const players = element("div", "case-players");
    const pauses = new Map();

    entries.forEach((entry, index) => {
        const card = element("div", "case-video-card");
        const title = entry.title || `${project.title} video ${index + 1}`;
        card.dataset.orientation = mediaOrientation(entry.orientation);
        if (entry.title || entries.length > 1) card.append(element("h3", "", title));
        if (entry.description) card.append(element("p", "case-video-description", entry.description));
        card.append(caseVideoPlayer(entry, title, pauses));
        players.append(card);
    });
    return players;
}
