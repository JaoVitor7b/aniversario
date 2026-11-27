(function () {
  var hoursEl = document.getElementById("cd-hours");
  var minutesEl = document.getElementById("cd-minutes");
  var secondsEl = document.getElementById("cd-seconds");
  var titleEl = document.getElementById("cd-title");
  var subEl = document.getElementById("cd-sub");

  function updateCountdown() {
    var now = new Date();
    var target = new Date(2026, 10, 27, 0, 0, 0);
    var diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      titleEl.textContent = "Chegou o Seu Grande Dia";
      subEl.textContent = "Feliz aniversário, meu amor. Que este novo ciclo seja majestoso.";
      return;
    }

    var totalSeconds = Math.floor(diff / 1000);
    var h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    var m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    var s = String(totalSeconds % 60).padStart(2, "0");

    hoursEl.textContent = h;
    minutesEl.textContent = m;
    secondsEl.textContent = s;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  var openBtn = document.getElementById("open-letter-btn");
  var closedBox = document.getElementById("letter-closed");
  var openBox = document.getElementById("letter-body");

  openBtn.addEventListener("click", function () {
    closedBox.style.display = "none";
    openBox.classList.add("open");
  });

  var celebrateBtn = document.getElementById("celebrate-btn");
  celebrateBtn.addEventListener("click", function () {
    for (var i = 0; i < 24; i++) {
      var span = document.createElement("span");
      span.className = "petal-particle";
      span.style.left = Math.random() * 96 + 2 + "%";
      var duration = 4.5 + Math.random() * 3.5;
      var delay = Math.random() * 1.2;
      var size = 10 + Math.random() * 10;
      span.style.animationDuration = duration + "s";
      span.style.animationDelay = delay + "s";
      var fill = i % 2 === 0 ? "#c6a66b" : "#b98a9a";
      span.innerHTML =
        '<svg width="' +
        size +
        '" height="' +
        size +
        '" viewBox="0 0 16 16" fill="none">' +
        '<path d="M8 1C11 4.5 13 7.5 13 10.5C13 13 10.8 15 8 15C5.2 15 3 13 3 10.5C3 7.5 5 4.5 8 1Z" fill="' +
        fill +
        '"/></svg>';
      document.body.appendChild(span);
      (function (el, ms) {
        setTimeout(function () {
          el.remove();
        }, ms);
      })(span, (duration + delay + 0.5) * 1000);
    }
  });
})();

(function () {
  var track = document.getElementById("carousel-track");
  var dotsBox = document.getElementById("carousel-dots");
  var prev = document.getElementById("carousel-prev");
  var next = document.getElementById("carousel-next");
  var slides = track.children;
  var idx = 0;
  for (var i = 0; i < slides.length; i++) {
    var d = document.createElement("button");
    d.type = "button";
    d.className = "carousel-dot";
    d.setAttribute("aria-label", "Ir para parte " + (i + 1));
    (function (n) { d.addEventListener("click", function () { go(n); }); })(i);
    dotsBox.appendChild(d);
  }
  function go(n) { track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior: "smooth" }); }
  function update() {
    idx = Math.round(track.scrollLeft / (track.clientWidth + 16));
    var dots = dotsBox.children;
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle("active", i === idx);
    prev.disabled = idx === 0;
    next.disabled = idx === slides.length - 1;
  }
  prev.addEventListener("click", function () { go(Math.max(0, idx - 1)); });
  next.addEventListener("click", function () { go(Math.min(slides.length - 1, idx + 1)); });
  track.addEventListener("scroll", update);
  document.getElementById("open-letter-btn").addEventListener("click", function () { setTimeout(update, 50); });
  update();
})();
