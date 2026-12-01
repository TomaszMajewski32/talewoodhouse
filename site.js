(function () {
  var cfg = window.TALEWOOD || {};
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
    // Hiszpański interfejs (ES) dojdzie później: przycisk i klasy t-es.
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
})();
