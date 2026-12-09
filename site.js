(function () {
  document.documentElement.classList.add("js");
  /* Konfiguracja formularzy (jedno miejsce).
     Gdy konta będą gotowe, wpisz wartości poniżej i wgraj ten plik.

     contactFormId:
       Publiczny identyfikator formularza Formspree (nie jest to tajny klucz).
       Bierz go z adresu https://formspree.io/f/XXXXXXX i wpisz sam XXXXXXX,
       albo wklej cały adres. Puste pole = formularz zostaje nieaktywny.

     newsletterFormId:
       Publiczny identyfikator albo pełny adres action formularza MailerLite
       (z kodu embed, gdy będzie gotowy). Puste pole = zapis zostaje nieaktywny.

     Hiszpański interfejs (ES) dojdzie później: przycisk i klasy t-es.
  */
  var defaults = {
    facebook: "https://www.facebook.com/share/1FjmEsEHjP/",
    instagram: "https://www.instagram.com/talewoodhouse/",
    contactFormId: "",
    newsletterFormId: ""
  };
  var cfg = window.TALEWOOD = Object.assign({}, defaults, window.TALEWOOD || {});

  var links = document.querySelectorAll("[data-social]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var key = a.getAttribute("data-social");
    var url = (cfg[key] || "").trim();
    var soon = a.querySelectorAll(".social__soon");
    if (url) {
      a.setAttribute("href", url);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
      a.removeAttribute("aria-disabled");
      for (var s = 0; s < soon.length; s++) soon[s].hidden = true;
    } else {
      a.setAttribute("href", "#");
      a.setAttribute("aria-disabled", "true");
      a.removeAttribute("target");
      a.removeAttribute("rel");
      a.addEventListener("click", function (e) { e.preventDefault(); });
    }
  }

  var buttons = document.querySelectorAll("[data-set-lang]");
  function setLang(lang) {
    if (lang !== "en" && lang !== "pl") lang = "pl";
    document.documentElement.lang = lang;
    document.body.setAttribute("data-lang", lang);
    for (var b = 0; b < buttons.length; b++) {
      var on = buttons[b].getAttribute("data-set-lang") === lang;
      buttons[b].classList.toggle("is-active", on);
      buttons[b].setAttribute("aria-pressed", on ? "true" : "false");
    }
    try { localStorage.setItem("talewood-lang", lang); } catch (e) {}
    var imgs = document.querySelectorAll("[data-alt-pl]");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var nextAlt = lang === "en" ? img.getAttribute("data-alt-en") : img.getAttribute("data-alt-pl");
      if (nextAlt) img.alt = nextAlt;
    }
  }
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].addEventListener("click", function () {
      setLang(this.getAttribute("data-set-lang"));
    });
  }
  var saved = null;
  try { saved = localStorage.getItem("talewood-lang"); } catch (e) {}
  setLang(saved || "pl");

  function formAction(kind, raw) {
    var id = (raw || "").trim();
    if (!id) return "";
    if (/^https?:\/\//i.test(id)) return id;
    if (kind === "contact") return "https://formspree.io/f/" + id;
    return id;
  }

  function activateForm(form) {
    var kind = form.getAttribute("data-form");
    var action = "";
    if (kind === "contact") action = formAction(kind, cfg.contactFormId);
    if (kind === "newsletter") action = formAction(kind, cfg.newsletterFormId);
    var btn = form.querySelector(".form__btn");
    var soons = form.querySelectorAll(".form__soon");
    if (!action) {
      form.addEventListener("submit", function (e) { e.preventDefault(); });
      return;
    }
    form.setAttribute("action", action);
    form.setAttribute("method", "post");
    form.setAttribute("accept-charset", "UTF-8");
    if (btn) {
      btn.removeAttribute("disabled");
      var pl = btn.querySelector(".t-pl");
      var en = btn.querySelector(".t-en");
      if (kind === "contact") {
        if (pl) pl.textContent = "Wyślij";
        if (en) en.textContent = "Send";
      } else {
        if (pl) pl.textContent = "Zapisz się";
        if (en) en.textContent = "Subscribe";
      }
    }
    for (var j = 0; j < soons.length; j++) soons[j].hidden = true;
  }

  var forms = document.querySelectorAll("form[data-form]");
  for (var f = 0; f < forms.length; f++) activateForm(forms[f]);

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  var revealNodes = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    for (var r = 0; r < revealNodes.length; r++) revealNodes[r].classList.add("is-in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var n = 0; n < entries.length; n++) {
        if (entries[n].isIntersecting) {
          entries[n].target.classList.add("is-in");
          io.unobserve(entries[n].target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    for (var r2 = 0; r2 < revealNodes.length; r2++) io.observe(revealNodes[r2]);
  }

  var carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    var slides = carousel.querySelectorAll("[data-slide]");
    var dots = carousel.querySelectorAll("[data-dot]");
    var prev = carousel.querySelector("[data-prev]");
    var nextBtn = carousel.querySelector("[data-next]");
    var pauseBtn = carousel.querySelector("[data-pause]");
    var bar = carousel.querySelector("[data-bar]");
    var index = 0;
    var timer = null;
    var paused = reduceMotion || slides.length < 2;

    function show(n) {
      if (!slides.length) return;
      index = (n + slides.length) % slides.length;
      for (var s = 0; s < slides.length; s++) {
        var on = s === index;
        slides[s].classList.toggle("is-active", on);
        slides[s].setAttribute("aria-hidden", on ? "false" : "true");
        if (dots[s]) {
          if (on) dots[s].setAttribute("aria-current", "true");
          else dots[s].removeAttribute("aria-current");
        }
      }
      if (bar) {
        bar.classList.remove("is-run");
        if (!paused) {
          void bar.offsetWidth;
          bar.classList.add("is-run");
        }
      }
    }
    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
      if (bar) bar.classList.remove("is-run");
    }
    function start() {
      stop();
      if (paused || slides.length < 2) return;
      timer = setInterval(function () { show(index + 1); }, 6000);
      if (bar) {
        void bar.offsetWidth;
        bar.classList.add("is-run");
      }
    }
    function setPaused(on) {
      paused = on;
      if (pauseBtn) {
        pauseBtn.setAttribute("aria-pressed", on ? "true" : "false");
        var pl = pauseBtn.querySelector("[data-pause-pl]");
        var en = pauseBtn.querySelector("[data-pause-en]");
        if (pl) pl.textContent = on ? "Wznów" : "Wstrzymaj";
        if (en) en.textContent = on ? "Play" : "Pause";
      }
      if (on) stop();
      else start();
    }
    if (prev) prev.addEventListener("click", function () { show(index - 1); if (!paused) start(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(index + 1); if (!paused) start(); });
    if (pauseBtn) pauseBtn.addEventListener("click", function () { setPaused(!paused); });
    for (var d = 0; d < dots.length; d++) {
      dots[d].addEventListener("click", function () {
        show(parseInt(this.getAttribute("data-dot"), 10) || 0);
        if (!paused) start();
      });
    }
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", function () { if (!paused) start(); });
    carousel.addEventListener("focusin", stop);
    carousel.addEventListener("focusout", function (e) {
      if (!carousel.contains(e.relatedTarget) && !paused) start();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (!paused) start();
    });
    show(0);
    setPaused(paused);
  }

  var quoteRoot = document.querySelector("[data-quotes]");
  if (quoteRoot) {
    var quotes = quoteRoot.querySelectorAll("[data-quote]");
    if (reduceMotion || quotes.length < 2) {
      quoteRoot.classList.add("is-static");
    } else {
      var qi = 0;
      var qt = null;
      function showQuote(n) {
        qi = (n + quotes.length) % quotes.length;
        for (var q = 0; q < quotes.length; q++) quotes[q].classList.toggle("is-active", q === qi);
      }
      function qstart() {
        if (qt) clearInterval(qt);
        qt = setInterval(function () { showQuote(qi + 1); }, 7000);
      }
      quoteRoot.addEventListener("mouseenter", function () { if (qt) clearInterval(qt); });
      quoteRoot.addEventListener("mouseleave", qstart);
      quoteRoot.addEventListener("focusin", function () { if (qt) clearInterval(qt); });
      quoteRoot.addEventListener("focusout", qstart);
      showQuote(0);
      qstart();
    }
  }
})();
