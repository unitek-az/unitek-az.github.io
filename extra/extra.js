// Müştəri düymələri: WhatsApp-da yaz və linki kopyala.
// index.html "UNITEK Manager" proqramından gəlir, bu fayl ona toxunmur — kartları oxuyub düymə əlavə edir.
(() => {
  const DEFAULTS = {
    phone: "",
    message: "Salam! Bu məhsulla maraqlanıram:\n{ad} ({kod})\nQiymət: {qiymet}\n{link}",
  };
  let settings = { ...DEFAULTS };
  let links = {};

  const text = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");
  const slug = (s) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

  const icons = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  };

  let toastTimer;
  function toast(msg) {
    let t = document.querySelector(".u-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "u-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      ta.remove();
      return ok;
    }
  }

  function product(card) {
    const name = text(card.querySelector("h3"));
    const sku = text(card.querySelector(".sku"));
    return {
      name,
      sku,
      price: text(card.querySelector(".price")),
      link: links[name] || location.origin + location.pathname + "#" + card.id,
    };
  }

  function fill(template, p) {
    return template
      .replace(/\{ad\}/g, p.name)
      .replace(/\{kod\}/g, p.sku)
      .replace(/\{qiymet\}/g, p.price)
      .replace(/\{link\}/g, p.link);
  }

  function addButtons(card, used) {
    if (card.querySelector(".u-actions")) return;
    let id = "m-" + slug(text(card.querySelector("h3")) || "mehsul");
    while (used.has(id)) id += "-2";
    used.add(id);
    card.id = id;

    const row = document.createElement("div");
    row.className = "u-actions";
    row.innerHTML =
      `<button type="button" class="u-btn u-wa">${icons.wa}<span>WhatsApp</span></button>` +
      `<button type="button" class="u-btn u-copy">${icons.copy}<span>Kopyala</span></button>`;
    row.querySelector(".u-copy").title = "Məhsulun linkini kopyala";
    card.appendChild(row);

    row.querySelector(".u-wa").addEventListener("click", (e) => {
      e.stopPropagation();
      const msg = encodeURIComponent(fill(settings.message || DEFAULTS.message, product(card)));
      const phone = String(settings.phone || "").replace(/\D/g, "");
      window.open(`https://wa.me/${phone}?text=${msg}`, "_blank", "noopener");
    });

    row.querySelector(".u-copy").addEventListener("click", async (e) => {
      e.stopPropagation();
      toast((await copy(product(card).link)) ? "Link kopyalandı" : "Kopyalamaq alınmadı");
    });
  }

  function highlightFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const card = id && document.getElementById(id);
    if (!card || !card.classList.contains("card")) return;
    card.style.display = "";
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("u-focus");
    setTimeout(() => card.classList.remove("u-focus"), 2600);
  }

  async function init() {
    const used = new Set();
    document.querySelectorAll(".card").forEach((c) => addButtons(c, used));
    highlightFromHash();
    window.addEventListener("hashchange", highlightFromHash);

    const url = (p) => new URL(p, document.baseURI).href;
    const [s, l] = await Promise.allSettled([
      fetch(url("extra/settings.json?t=" + Date.now()), { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
      fetch(url("extra/product-links.json")).then((r) => (r.ok ? r.json() : null)),
    ]);
    if (s.status === "fulfilled" && s.value) settings = { ...DEFAULTS, ...s.value };
    if (l.status === "fulfilled" && l.value) links = l.value;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
