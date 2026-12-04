const STORAGE_KEY = "academicSiteContent";

function getContent() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved?.version === window.SITE_CONTENT?.version) return saved;
    if (saved) localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Use published content when browser storage is unavailable.
  }
  return window.SITE_CONTENT;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setText(selector, text) {
  const node = document.querySelector(selector);
  if (node) node.textContent = text || "";
}

function paperLink(paper) {
  return paper.url?.trim() || paper.pdf?.trim()
    || (paper.doi?.trim() ? `https://doi.org/${paper.doi.trim()}` : "");
}

function linkedTitle(title, url) {
  if (!url) return document.createTextNode(title || "");
  const link = element("a", "", title || "");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function renderPapers(papers, selector) {
  const list = document.querySelector(selector);
  if (!list) return;
  list.replaceChildren(...papers.map((paper) => {
    const item = element("li");
    const title = element("p", "citation-title");
    title.append(linkedTitle(paper.title, paperLink(paper)));
    item.append(title, element("p", "citation-meta", paper.meta || ""));
    if (paper.field) item.append(element("p", "citation-field", [paper.field, paper.subfield].filter(Boolean).join(" · ")));
    return item;
  }));
}

const content = getContent();
if (content) {
  const profile = content.profile || {};
  document.title = `${profile.name || "Binghong Li"} | Academic Website`;
  setText("[data-profile-name]", profile.name);
  setText("[data-profile-role]", profile.heroKicker);
  setText("[data-last-updated]", profile.lastUpdated);
  setText("[data-footer-copy]", profile.footer?.replace(/^\(c\)/, "©"));
  const mail = document.querySelector("[data-contact-email]");
  if (mail) {
    mail.textContent = profile.email || "";
    mail.href = `mailto:${profile.email || ""}`;
  }
  const photo = document.querySelector("[data-profile-photo]");
  if (photo && profile.photo) {
    photo.src = profile.photo;
    photo.alt = profile.name || "Profile portrait";
  }
  document.querySelector("[data-profile-biography]")?.replaceChildren(
    ...[profile.heroSummary, profile.cardSummary].filter(Boolean)
      .flatMap((text) => text.split(/\n\s*\n/))
      .map((text) => element("p", "", text.trim())),
  );
  document.querySelector("[data-research-list]")?.replaceChildren(
    ...(content.research || []).map((research) => {
      const item = element("li");
      item.append(element("strong", "", `${research.title || ""}.`));
      if (research.description) item.append(` ${research.description}`);
      return item;
    }),
  );
  const isPublication = (paper) => /\b(published|forthcoming|accepted)\b/i.test(paper.status || "");
  const papers = content.papers || [];
  renderPapers(papers.filter((paper) => paper.selected), "[data-publications]");
  renderPapers(papers.filter((paper) => isPublication(paper) && !paper.selected), "[data-other-publications]");
  const otherWorking = papers.filter((paper) => !paper.selected && !isPublication(paper));
  renderPapers(otherWorking, "[data-working-papers]");
  const workingSection = document.querySelector("#working-papers");
  if (workingSection) workingSection.hidden = otherWorking.length === 0;
  document.querySelector("[data-education-list]")?.replaceChildren(
    ...(content.education || []).map((education) => {
      const entry = element("div");
      entry.append(
        element("dt", "", education.title || ""),
        element("dd", "", [education.label, education.description].filter(Boolean).join(". ")),
      );
      return entry;
    }),
  );
  document.querySelector("[data-writing-list]")?.replaceChildren(
    ...(content.files || []).map((file) => {
      const item = element("li");
      const link = linkedTitle(file.title, file.url);
      if (file.language && link instanceof HTMLElement) link.lang = file.language;
      item.append(link, element("p", "citation-meta", file.type || ""));
      return item;
    }),
  );
}
