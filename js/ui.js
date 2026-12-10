(function () {
  var icons = {
    game: '<rect x="2" y="6" width="20" height="13" rx="5"/><path d="M6 12h6M9 9v6M16 11h.01M19 14h.01"/>',
    film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    cast: '<rect x="3" y="3" width="18" height="13" rx="2"/><path d="m8 21 4-6 4 6z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    obs: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M10 10v11"/>',
    camera: '<path d="M3 7h5l2-3h4l2 3h5v13H3z"/><circle cx="12" cy="13" r="4"/>',
    mixer: '<path d="M5 3v18M12 3v18M19 3v18"/><rect x="2" y="7" width="6" height="4" rx="1"/><rect x="9" y="13" width="6" height="4" rx="1"/><rect x="16" y="6" width="6" height="4" rx="1"/>',
    home: '<path d="m2 11 10-8 10 8M5 10v11h14V10M10 21v-7h4v7"/>',
    energy: '<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
    settings: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>',
    folder: '<path d="M2 5h8l2 3h10v12H2z"/>',
    play: '<path d="m8 4 12 8-12 8z"/>'
  };

  document.querySelectorAll("[data-icon]").forEach(function(el) {
    var path = icons[el.dataset.icon];
    if (path) {
      el.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="1.7" ' +
        'stroke-linecap="round" stroke-linejoin="round">' +
        path + '</svg>';
    }
  });

  var timer;

  window.tanketToast = function(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function() {
      toast.classList.remove("show");
    }, 2500);
  };

  document.addEventListener("keydown", function(e) {
    var directions = [
      "ArrowLeft", "ArrowRight",
      "ArrowUp", "ArrowDown"
    ];

    if (directions.indexOf(e.key) < 0) return;

    var active = document.activeElement;
    if (active.tagName === "INPUT") return;

    var nodes = Array.from(
      document.querySelectorAll("[data-nav]")
    );

    if (!nodes.length) return;

    if (nodes.indexOf(active) < 0) {
      e.preventDefault();
      nodes[0].focus();
      return;
    }

    var a = active.getBoundingClientRect();
    var ax = a.left + a.width / 2;
    var ay = a.top + a.height / 2;
    var best = null;
    var score = Infinity;

    nodes.forEach(function(el) {
      if (el === active) return;

      var r = el.getBoundingClientRect();
      var dx = r.left + r.width / 2 - ax;
      var dy = r.top + r.height / 2 - ay;
      var forward, cross;

      if (e.key === "ArrowRight") {
        forward = dx; cross = dy;
      } else if (e.key === "ArrowLeft") {
        forward = -dx; cross = dy;
      } else if (e.key === "ArrowDown") {
        forward = dy; cross = dx;
      } else {
        forward = -dy; cross = dx;
      }

      if (forward < 10) return;

      var distance = forward + Math.abs(cross) * 3;

      if (distance < score) {
        score = distance;
        best = el;
      }
    });

    if (best) {
      e.preventDefault();
      best.focus();
    }
  });

  var clock = document.getElementById("clock");

  function updateClock() {
    if (clock) {
      clock.textContent = new Date().toLocaleTimeString(
        "nl-BE", {hour:"2-digit", minute:"2-digit"}
      );
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  window.tanketURL = function(value) {
    try {
      var u = new URL(value.trim());
      if (u.protocol !== "http:" &&
          u.protocol !== "https:") return null;
      if (u.username || u.password) return null;
      return u.href;
    } catch(e) {
      return null;
    }
  };
})();
