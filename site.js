(function () {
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
})();
