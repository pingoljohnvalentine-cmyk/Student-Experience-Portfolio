const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const toast = (m) => {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2000);
};
const secs = $$("section[id]"),
  links = $$("#links a");
addEventListener(
  "scroll",
  () => {
    let c = "home";
    secs.forEach((s) => {
      if (s.getBoundingClientRect().top < 140) c = s.id;
    });
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + c));
  },
  { passive: true },
);
$$("[data-copy]").forEach(
  (b) =>
    (b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        toast("Copied");
      } catch (e) {
        toast("Select and copy it manually");
      }
    }),
);