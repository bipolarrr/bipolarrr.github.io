export const esc = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// English may contain presentation markup; Korean is always plain text.
export const b = (en, ko) =>
  `<bi-text><en-text lang="en">${en}</en-text><ko-text lang="ko">${esc(ko)}</ko-text></bi-text>`;
export const track = (id, title, titleKo, artist, year, why, whyKo) =>
  `<button class="track" data-track="${id}"><span class="play-icon" aria-hidden="true">▶</span><span><b>${b(title, titleKo)}</b><small>${artist} · ${year}</small></span><span class="track-why">${b(why, whyKo)}</span></button>`;
export const photo = (file, alt, caption, captionKo) =>
  `<figure class="photo"><img src="assets/images/${file}" alt="${esc(alt)}" loading="lazy"><figcaption>${b(caption, captionKo)}</figcaption></figure>`;
export const cause = (items) =>
  `<div class="cause-line">${items.map(([label, ko, en, textKo]) => `<p><span>${b(label, ko)}</span>${b(en, textKo)}</p>`).join("")}</div>`;
