type Item = { title: string; summary: string; image: string };

export function initMobileServicesWheel(section: HTMLElement, items: readonly Item[]): () => void {
  const runway = document.createElement("div");
  runway.className = "mwheel";
  runway.style.height = `calc(${items.length * 70}svh + 100svh)`;

  const sticky = document.createElement("div");
  sticky.className = "mwheel-sticky";

  const cards = items.map(({ title, summary, image }) => {
    const card = document.createElement("a");
    card.className = "mwheel-card";
    card.href = "#journal-preview";
    card.innerHTML = `<img src="${image}" alt="${title}"><h3>${title}</h3><p>${summary}</p><span>Explore products</span>`;
    sticky.appendChild(card);
    return card;
  });

  runway.appendChild(sticky);
  section.appendChild(runway);

  let frame = 0;
  const render = () => {
    frame = 0;
    const distance = runway.offsetHeight - sticky.offsetHeight;
    if (distance <= 0) return;
    const scrolled = 72 - runway.getBoundingClientRect().top;
    const position = Math.min(1, Math.max(0, scrolled / distance)) * (cards.length - 1);

    cards.forEach((card, i) => {
      const d = i - position;
      const a = Math.abs(d);
      card.style.transform = `translate(-50%, -50%) translate(${d * 85}%, ${d * d * 40}px) rotate(${d * 12}deg) scale(${1 - Math.min(a, 1) * 0.12})`;
      card.style.opacity = String(Math.max(0, 1 - a * 0.45));
      card.style.zIndex = String(100 - Math.round(a * 10));
      card.style.pointerEvents = a < 0.5 ? "auto" : "none";
    });
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  render();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    runway.remove();
  };
}