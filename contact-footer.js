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

function legacyEmailCopy(address, button) {
    const input = element("textarea", "contact-copy-buffer");
    input.value = address;
    input.readOnly = true;
    document.body.append(input);
    input.focus({ preventScroll: true });
    input.select();
    try {
        return document.execCommand?.("copy") === true;
    } catch {
        return false;
    } finally {
        input.remove();
        button.focus({ preventScroll: true });
    }
}

async function copyContactEmail(address, button, link, status) {
    status.textContent = "";
    try {
        await navigator.clipboard.writeText(address);
        status.textContent = "Email address copied.";
        return;
    } catch {
        if (legacyEmailCopy(address, button)) {
            status.textContent = "Email address copied.";
            return;
        }
    }

    const selection = window.getSelection();
    if (selection) {
        const range = document.createRange();
        range.selectNodeContents(link);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Email address selected. Use your device’s copy command.";
        return;
    }
    status.textContent = "Select the email address and copy it manually.";
}

function renderContactDetails(container, contact, socials) {
    const content = element("div", "contact-details-content");
    if (contact.email) {
        const email = element("div", "contact-email");
        const row = element("div", "contact-email-row");
        const link = publicLink(contact.email, contact.emailLink, "contact-email-link");
        const button = element("button", "contact-action", "Copy email");
        button.type = "button";
        const status = element("p", "contact-copy-status");
        status.setAttribute("role", "status");
        status.setAttribute("aria-atomic", "true");
        button.addEventListener("click", () => copyContactEmail(contact.email, button, link, status));
        row.append(link, button);
        email.append(element("h3", "", "Email"), row, status);
        content.append(email);
    }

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

    if (socials.length) {
        const list = element("ul", "contact-socials");
        list.setAttribute("role", "list");
        for (const entry of socials) {
            const item = element("li");
            const link = publicLink("", entry.href, "contact-social-link", true);
            const text = element("span", "contact-social-text");
            text.append(element("strong", "", entry.platform));
            if (entry.description) text.append(element("span", "", entry.description));
            const arrow = element("span", "contact-social-arrow", "↗");
            arrow.setAttribute("aria-hidden", "true");
            if (entry.icon) link.append(skillIcon(entry.platform, entry.icon));
            link.append(text, arrow);
            item.append(link);
            list.append(item);
        }
        content.append(element("h3", "contact-social-heading", "Professional links"), list);
    }

    if (!content.childElementCount) return false;
    container.replaceChildren(content);
    return true;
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
    container.hidden = false;
}

function footerLinkRow(list, label, href, external = false) {
    const item = element("li");
    item.append(publicLink(label, href, "", external));
    list.append(item);
}

function renderSiteFooter(footer, contact, socials) {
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
    socials.forEach((entry) => footerLinkRow(links, entry.platform, entry.href, true));
    if (contact.emailLink) footerLinkRow(links, "Email", contact.emailLink);
    const back = publicLink("Back to top", "#page-top", "site-footer-top");
    inner.append(legal, links, back);
    footer.append(inner);
    return links;
}

async function renderContactAndFooter() {
    const details = document.querySelector("#contact-details");
    const empty = document.querySelector("#contact-empty");
    const resumeContainer = document.querySelector("#contact-resume");
    const heroActions = document.querySelector(".hero-actions");
    const footer = document.querySelector(".site-footer");
    const contact = publicContact();
    const socials = publicSocials(contact);
    if (details && renderContactDetails(details, contact, socials)) {
        details.hidden = false;
        empty.hidden = true;
    }

    const footerLinks = footer && renderSiteFooter(footer, contact, socials);
    const resume = configuredResume();
    if (!resume || (!resumeContainer && !footerLinks && !heroActions)) return;
    const result = await inspectLocalPdf(resume.url);
    if (!result) return;

    if (resumeContainer) {
        showResumeActions(resumeContainer, resume, result);
        empty.hidden = true;
    }
    if (heroActions) {
        heroActions.append(publicLink("Resume (PDF)", resume.url.href, "hero-resume hero-button hero-button-secondary", true));
    }
    if (footerLinks) footerLinkRow(footerLinks, "Resume", resume.url.href, true);
}

renderContactAndFooter();
