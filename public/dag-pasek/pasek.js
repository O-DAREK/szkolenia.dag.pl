/*
 * Pasek nawigacji między stronami DAG: dag.pl, soc.dag.pl, os.dag.pl, szkolenia.dag.pl.
 * Wstawia na samą górę strony wiersz logotypów. Logo bieżącej strony jest jaśniejsze.
 * Ten sam plik jest na każdej stronie, w folderze /dag-pasek/ razem z logotypami.
 */
/* Przełącznik „pracownik”: ?wewn=1 ustawia, ?wewn=0 kasuje ciasteczko dag_wewn dla całego .dag.pl.
   Parametr znika z paska adresu, żeby nie dało się go skopiować klientowi. */
(function(){
  try{
    var q = new URLSearchParams(location.search).get("wewn");
    if(q !== "1" && q !== "0") return;
    var c = "dag_wewn=internal; domain=.dag.pl; path=/; SameSite=Lax; Secure; max-age=";
    document.cookie = c + (q === "1" ? "63072000" : "0");
    var u = new URL(location.href);
    u.searchParams.delete("wewn");
    history.replaceState(null, "", u.pathname + u.search + u.hash);
  }catch(e){}
})();

(function () {
  if (document.getElementById("dag-pasek")) {
    return;
  }

  var strony = [
    { id: "dag", adres: "https://dag.pl/", nazwa: "DAG", szer: 162 },
    { id: "soc", adres: "https://soc.dag.pl/", nazwa: "SOC.DAG", szer: 282 },
    { id: "os", adres: "https://os.dag.pl/", nazwa: "OS.DAG", szer: 243 },
    { id: "szkolenia", adres: "https://szkolenia.dag.pl/", nazwa: "SZKOLENIA.DAG", szer: 462 }
  ];

  // Bieżąca strona po nazwie hosta (window.dagPasekStrona tylko do testów lokalnych).
  var host = location.hostname.replace(/^www\./, "");
  var biezaca = window.dagPasekStrona || (host === "dag.pl" ? "dag" : host.split(".")[0]);

  // Strony z menu przyklejonym na stałe (position: fixed) do góry ekranu.
  // Pasek przesuwa takie menu w dół o swoją wysokość, dopóki sam jest widoczny.
  var przesun = {
    dag: "header:not(.clone){top:var(--dag-pasek-off,0px)!important;transition:none!important}",
    soc: "header.fixed.top-0{top:var(--dag-pasek-off,0px)!important;transition-property:background-color,box-shadow,padding!important}"
  }[biezaca];

  var css =
    "#dag-pasek{position:relative;z-index:1000;display:flex;align-items:center;gap:28px;" +
    "height:36px;margin:0;padding:0 20px;box-sizing:border-box;background:#0b0b0c;" +
    "border-bottom:1px solid rgba(255,255,255,.08);overflow-x:auto;scrollbar-width:none}" +
    "#dag-pasek::-webkit-scrollbar{display:none}" +
    "#dag-pasek a{display:flex;align-items:center;flex:none;height:100%;margin:0;padding:0;" +
    "border:0;background:none;text-decoration:none;opacity:.4;transition:opacity .15s}" +
    "#dag-pasek a:hover,#dag-pasek a:focus-visible{opacity:.8}" +
    "#dag-pasek a[aria-current]{opacity:1}" +
    "#dag-pasek img{display:block;height:16px;width:auto;max-width:none;margin:0;border:0}" +
    "#dag-pasek .dag-pasek-anon{flex:none;font:500 11px/1 system-ui,-apple-system,'Segoe UI',sans-serif;" +
    "letter-spacing:.04em;color:rgba(255,255,255,.45);white-space:nowrap}" +
    "#dag-pasek .dag-pasek-anon[hidden]{display:none}" +
    "@media (max-width:480px){#dag-pasek{gap:18px;height:32px;padding:0 14px}" +
    "#dag-pasek img{height:13px}}" +
    (przesun || "");

  var styl = document.createElement("style");
  styl.id = "dag-pasek-styl";
  styl.textContent = css;
  (document.head || document.documentElement).appendChild(styl);

  var pasek = document.createElement("nav");
  pasek.id = "dag-pasek";
  pasek.setAttribute("aria-label", "Strony DAG");
  strony.forEach(function (s) {
    var a = document.createElement("a");
    a.href = s.adres;
    a.title = s.nazwa;
    if (s.id === biezaca) {
      a.setAttribute("aria-current", "page");
    }
    var img = document.createElement("img");
    img.src = "/dag-pasek/" + s.id + ".png";
    img.alt = s.nazwa;
    img.width = Math.round(s.szer * 16 / 60);
    img.height = 16;
    a.appendChild(img);
    pasek.appendChild(a);
  });

  // Napis „anonimowo” za logotypami, gdy Google Analytics nie liczy tej wizyty:
  // brak zgody na statystyki na bieżącej stronie albo przeglądarka oznaczona jako „pracownik”.
  var zgody = {
    dag: ["dag-zgoda", "tak"],
    soc: ["soc-zgoda", "tak"],
    os: ["os-zgoda", "tak"],
    szkolenia: ["cookie-consent", "granted"]
  };
  var anonim = document.createElement("span");
  anonim.className = "dag-pasek-anon";
  anonim.textContent = "anonimowo";
  pasek.appendChild(anonim);

  function czyAnonimowo() {
    if (/(?:^|;\s*)dag_wewn=internal/.test(document.cookie)) {
      return true;
    }
    try {
      if (localStorage.getItem("os-wewn") === "1") {
        return true;
      }
      var z = zgody[biezaca];
      return !z || localStorage.getItem(z[0]) !== z[1];
    } catch (e) {
      return true;
    }
  }

  function odswiezAnonim() {
    anonim.hidden = !czyAnonimowo();
  }

  odswiezAnonim();
  // Po kliknięciu w baner zgody decyzja zapisuje się od razu, więc sprawdzamy ją chwilę później.
  document.addEventListener("click", function () {
    setTimeout(odswiezAnonim, 0);
  }, true);
  window.addEventListener("storage", odswiezAnonim);

  function ustawPrzesuniecie() {
    var odstep = Math.max(0, pasek.offsetHeight - window.pageYOffset);
    document.documentElement.style.setProperty("--dag-pasek-off", odstep + "px");
  }

  function wstaw() {
    document.body.insertBefore(pasek, document.body.firstChild);
    if (przesun) {
      ustawPrzesuniecie();
      window.addEventListener("scroll", ustawPrzesuniecie, { passive: true });
      window.addEventListener("resize", ustawPrzesuniecie);
    }
  }

  if (document.body) {
    wstaw();
  } else {
    document.addEventListener("DOMContentLoaded", wstaw);
  }
})();
