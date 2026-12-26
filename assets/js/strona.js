// Powiększanie map i prezentacja PDF wczytywana na żądanie.
document.documentElement.classList.add("js");

const lupa = document.createElement("dialog");
lupa.className = "lupa";
lupa.setAttribute("aria-label", "Powiększona mapa");
lupa.innerHTML = `
  <header>
    <button type="button" class="przycisk lekki" data-skala aria-pressed="false">Pełny rozmiar</button>
    <button type="button" class="przycisk" data-zamknij>Zamknij</button>
  </header>
  <div class="okno" tabindex="0" aria-label="Podgląd mapy, przewijany"><img alt=""></div>`;
const obraz = lupa.querySelector("img");
const okno = lupa.querySelector(".okno");
const skala = lupa.querySelector("[data-skala]");
const telefon = matchMedia("(max-width: 47.99rem)");

function ustawSkale(pelna) {
  lupa.classList.toggle("pelna", pelna);
  skala.setAttribute("aria-pressed", String(pelna));
  skala.textContent = pelna ? "Dopasuj do ekranu" : "Pełny rozmiar";
}

// Po powiększeniu przewija okno do klikniętego miejsca mapy.
obraz.addEventListener("click", (e) => {
  const r = obraz.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  const pelna = !lupa.classList.contains("pelna");
  ustawSkale(pelna);
  if (pelna) {
    okno.scrollLeft = x * obraz.offsetWidth - okno.clientWidth / 2;
    okno.scrollTop = y * obraz.offsetHeight - okno.clientHeight / 2;
  }
});
skala.addEventListener("click", () => ustawSkale(!lupa.classList.contains("pelna")));
lupa.querySelector("[data-zamknij]").addEventListener("click", () => lupa.close());
lupa.addEventListener("close", () => obraz.removeAttribute("src"));

// Bez skryptów mapa jest zwykłym odnośnikiem do pełnego obrazu.
const odnosniki = document.querySelectorAll("a[data-powieksz]");
if (odnosniki.length) document.body.append(lupa);
odnosniki.forEach((a) => {
  const guzik = document.createElement("button");
  guzik.type = "button";
  guzik.className = a.className;
  guzik.append(...a.childNodes);
  a.replaceWith(guzik);
  guzik.addEventListener("click", () => {
    const zrodlo = guzik.closest("figure").querySelector("img");
    obraz.src = a.href;
    obraz.alt = zrodlo.alt;
    // Na telefonie dopasowana mapa byłaby tak samo mała jak na stronie.
    ustawSkale(telefon.matches);
    lupa.showModal();
    okno.scrollTo(0, 0);
  });
});

document.querySelectorAll("[data-pdf]").forEach((guzik) => {
  guzik.addEventListener("click", () => {
    const ramka = document.createElement("iframe");
    ramka.src = guzik.dataset.pdf;
    ramka.title = guzik.dataset.tytul;
    guzik.closest(".prezentacja").append(ramka);
    guzik.remove();
    ramka.focus();
  });
});
