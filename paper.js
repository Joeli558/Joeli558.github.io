const requestedId = new URLSearchParams(window.location.search).get("id");
const content = window.SITE_CONTENT || {};
const paper = requestedId
  ? (content.papers || []).find((item) => item.id === requestedId)
  : content.papers?.[0];

function setText(selector, text) {
  const node = document.querySelector(selector);
  if (node) node.textContent = text || "";
}

function addLink(label, url) {
  if (!url) return;
  const link = document.createElement("a");
  link.textContent = label;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.querySelector("[data-paper-links]")?.append(link);
}

if (paper) {
  document.title = `${paper.title} | Binghong Li`;
  setText("[data-detail-title]", paper.title);
  setText("[data-detail-meta]", paper.meta);
  setText("[data-detail-doi]", paper.doi ? `DOI: ${paper.doi}` : "");
  addLink("Publisher page", paper.url || (paper.doi ? `https://doi.org/${paper.doi.trim()}` : ""));
  addLink("Read PDF", paper.pdf);
  const mail = document.querySelector("[data-detail-mail]");
  if (mail) mail.href = `mailto:${content.profile?.email || "libinghong84@gmail.com"}?subject=${encodeURIComponent(paper.title)}`;
} else {
  document.title = "Paper not listed | Binghong Li";
  setText("[data-detail-title]", "Paper not listed");
  setText("[data-detail-meta]", "Please browse the current publications.");
}
