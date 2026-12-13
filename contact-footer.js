function publicText(value) {
    return typeof value === "string" ? value.trim() : "";
}

function professionalEmail(value) {
    const address = publicText(value);
    return /^[^\s@,;"<>]+@[^\s@,;"<>.]+(?:\.[^\s@,;"<>.]+)+$/.test(address) ? address : "";
}

function professionalNumber(value) {
    const display = publicText(value);
    const digits = display.replace(/\D/g, "");
    if (!/^\+?[\d ()-]+$/.test(display) || !/^\d{6,15}$/.test(digits)) return null;
    return { display, digits };
}

function externalProfileUrl(value) {
    try {
        const url = new URL(publicText(value));
        if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url.href;
    } catch {
        // Missing values leave the link unconfigured.
    }
    return "";
}

function publicContact() {
    if (contactInformation.visible === false) return {};
    const email = professionalEmail(contactInformation.email);
    const whatsapp = professionalNumber(contactInformation.whatsapp);
    return {
        email,
        emailLink: email ? `mailto:${encodeURIComponent(email).replace("%40", "@")}` : "",
        phone: professionalNumber(contactInformation.phone),
        whatsapp: whatsapp && /^[1-9]\d{6,14}$/.test(whatsapp.digits) ? `https://wa.me/${whatsapp.digits}` : "",
        location: publicText(contactInformation.location ?? personalProfile.location),
        availability: publicText(contactInformation.availability ?? personalProfile.availability),
    };
}

function publicSocials(contact) {
    const entries = socialProfiles
        .filter((entry) => entry && entry.visible !== false)
        .map((entry) => ({ ...entry, platform: publicText(entry.platform), href: externalProfileUrl(entry.url) }))
        .filter(({ platform, href }) => platform && href);
    if (contact.whatsapp && !entries.some(({ platform }) => platform.toLowerCase() === "whatsapp")) {
        entries.push({ platform: "WhatsApp", href: contact.whatsapp });
    }
    return entries.sort((first, second) =>
        (first.order ?? Number.MAX_SAFE_INTEGER) - (second.order ?? Number.MAX_SAFE_INTEGER));
}

function publicLink(label, href, className = "project-link", external = false) {
    const link = element("a", className, label);
    link.href = href;
    if (external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }
    return link;
}

function renderContactDetails(container, contact, socials) {
    const content = element("div", "contact-details-content");
    const links = element("ul", "contact-links");
    links.setAttribute("role", "list");
    if (contact.email) {
        const item = element("li");
        const link = publicLink(contact.email, contact.emailLink, "contact-action contact-email-link");
        link.prepend(skillIcon("Email", "images/contact/email.svg"));
        item.append(link);
        links.append(item);
    }

    const resumeUrl = resumeInformation.visible === false ? "" : externalProfileUrl(resumeInformation.url);
    if (resumeUrl) {
        const item = element("li");
        const link = publicLink("Resume", resumeUrl, "contact-action", true);
        link.prepend(skillIcon("Resume", "images/contact/resume.svg"));
        item.append(link);
        links.append(item);
    }

    for (const entry of socials) {
        const item = element("li");
        const link = publicLink("", entry.href, "contact-action contact-social-link", true);
        const text = element("span", "contact-social-text");
        text.append(element("strong", "", entry.platform));
        if (entry.description) text.append(element("span", "", entry.description));
        if (entry.icon) link.append(skillIcon(entry.platform, entry.icon));
        link.append(text);
        if (entry.platform.toLowerCase() !== "linkedin") {
            const arrow = element("span", "", "↗");
            arrow.setAttribute("aria-hidden", "true");
            link.append(arrow);
        }
        item.append(link);
        links.append(item);
    }
    if (links.childElementCount) content.append(links);

    const facts = element("dl", "contact-facts");
    const phone = contact.phone && publicLink(contact.phone.display,
        `tel:${contact.phone.display.startsWith("+") ? "+" : ""}${contact.phone.digits}`, "contact-phone");
    for (const [label, value] of [["Phone", phone], ["Location", contact.location], ["Availability", contact.availability]]) {
        if (!value) continue;
        const item = element("div");
        const detail = element("dd");
        detail.append(value);
        item.append(element("dt", "", label), detail);
        facts.append(item);
    }
    if (facts.childElementCount) content.append(facts);

    if (!content.childElementCount) return false;
    container.replaceChildren(content);
    return true;
}

function renderContactDialog(trigger) {
    const dialog = createNavigationDialog(trigger);
    const contact = publicContact();
    const details = element("div");
    const empty = element("p", "", "I’ll add my contact details when they’re ready to share.");
    if (renderContactDetails(details, contact, publicSocials(contact))) {
        dialog.append(details);
    } else {
        dialog.append(empty);
    }

    return { dialog, empty };
}

function configuredResume() {
    const path = publicText(resumeInformation.filePath);
    if (resumeInformation.visible === false || !path || /^(?:[a-z][a-z\d+.-]*:|[/\\])/i.test(path)) return null;

    const absolute = mediaUrl(path);
    if (!absolute) return null;
    const url = new URL(absolute);
    const directory = new URL("./", document.baseURI);
    if (url.origin !== directory.origin || !url.pathname.startsWith(directory.pathname)
        || !/\.pdf$/i.test(url.pathname)) return null;
    url.hash = "";

    const fallback = `${publicText(personalProfile.name).replace(/\s+/g, "-") || "Portfolio"}-Resume.pdf`;
    const filename = (publicText(resumeInformation.downloadFilename) || fallback).replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-");
    return { url, filename: /\.pdf$/i.test(filename) ? filename : `${filename}.pdf` };
}

function resumeSize(value) {
    const bytes = Number(value);
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    const divisor = bytes >= 1024 ** 2 ? 1024 ** 2 : 1024;
    const size = new Intl.NumberFormat("en", { maximumFractionDigits: 1 }).format(bytes / divisor);
    return `${size} ${divisor === 1024 ? "KB" : "MB"}`;
}

function showResumeActions(container, resume, result) {
    const panel = element("div", "contact-resume-panel");
    panel.append(element("h3", "", "Resume"));
    const details = [];
    const updated = publicText(resumeInformation.lastUpdated);
    const size = resumeSize(result.bytes) || publicText(resumeInformation.fileSize);
    if (updated) details.push(`Updated ${updated}`);
    if (size) details.push(size);
    if (details.length) panel.append(element("p", "contact-resume-meta", details.join(" · ")));

    const actions = element("div", "contact-resume-actions");
    const view = publicLink("View Resume", resume.url.href, "contact-action", true);
    const download = publicLink("Download CV", resume.url.href, "contact-action contact-action-primary");
    download.download = resume.filename;
    actions.append(view, download);
    panel.append(actions);
    container.append(panel);
}

function renderBackToTop() {
    const back = publicLink("↑", "#page-top", "back-to-top");
    back.setAttribute("aria-label", "Back to top");
    back.title = "Back to top";

    function updateVisibility() {
        back.hidden = window.scrollY < 120;
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("pageshow", updateVisibility);
    document.body.append(back);
}

function renderSiteFooter(footer) {
    if (footerInformation.visible === false) {
        footer.hidden = true;
        return null;
    }

    const inner = element("div", "site-footer-inner");
    const legal = element("div");
    const name = publicText(footerInformation.copyrightName) || personalProfile.name;
    legal.append(element("p", "", `© ${new Date().getFullYear()} ${name}`));
    if (publicText(footerInformation.credit)) legal.append(element("p", "", footerInformation.credit));

    const links = element("ul", "site-footer-links");
    links.setAttribute("role", "list");
    inner.append(legal, links);
    footer.append(inner);
    renderBackToTop();
    return links;
}

async function renderContactAndFooter() {
    const trigger = document.querySelector("#contact-trigger");
    const contactDialog = trigger && renderContactDialog(trigger);
    const heroActions = document.querySelector(".hero-actions");
    const footer = document.querySelector(".site-footer");

    const footerLinks = footer && renderSiteFooter(footer);
    const resume = configuredResume();
    if (!resume || (!contactDialog && !footerLinks && !heroActions)) return;
    const result = await inspectLocalPdf(resume.url);
    if (!result) return;

    if (contactDialog) {
        showResumeActions(contactDialog.dialog, resume, result);
        contactDialog.empty.remove();
    }
    if (heroActions) {
        heroActions.append(publicLink("Resume (PDF)", resume.url.href, "hero-resume hero-button hero-button-secondary", true));
    }
    if (footerLinks) {
        const item = element("li");
        item.append(publicLink("Resume", resume.url.href, "", true));
        footerLinks.append(item);
    }
}

renderContactAndFooter();
