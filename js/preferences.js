(function () {
  var key = "tanketAppearance";

  var defaults = {
    theme: "dark",
    accent: "#90b8ff",
    background: "aurora"
  };

  function load() {
    try {
      return Object.assign({}, defaults,
        JSON.parse(localStorage.getItem(key) || "{}"));
    } catch(e) {
      return Object.assign({}, defaults);
    }
  }

  function apply(p) {
    var root = document.documentElement;

    root.setAttribute("data-theme", p.theme);
    root.setAttribute("data-background", p.background);
    root.style.setProperty("--accent", p.accent);
  }

  window.TanketPrefs = {
    defaults: defaults,
    load: load,
    apply: apply,
    save: function(p) {
      localStorage.setItem(key, JSON.stringify(p));
      apply(p);
    }
  };

  apply(load());
})();
