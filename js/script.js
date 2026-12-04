// CONTACT FORM: check the fields when the user clicks Send
const form = document.querySelector("#contact-form");
const thanks = document.querySelector("#form-thanks");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (form.checkValidity()) {
      thanks.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");

      // CONFETTI: a burst when the message is sent (canvas-confetti library)
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.7 },
        disableForReducedMotion: true
      });
    } else {
      thanks.classList.add("d-none");
      form.classList.add("was-validated");
    }
  });
}

// TOOLTIPS: Bootstrap only turns them on when you ask
const tips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tips.forEach(function (tip) {
  new bootstrap.Tooltip(tip);
});

// LIGHTBOX: open the gallery photos big (GLightbox library)
if (document.querySelector(".glightbox")) {
  GLightbox({ loop: true });
}

// DRINKS MENU: search and sort the drinks (List.js library)
if (document.querySelector("#drink-list")) {
  const drinkList = new List("drink-list", {
    valueNames: ["name", "price", { data: ["type"] }]
  });

  // FILTER BUTTONS: All, Hot, Cold
  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const choice = button.dataset.filter;
      drinkList.filter(function (item) {
        return choice === "all" || item.values().type === choice;
      });
      filterButtons.forEach(function (other) {
        other.classList.remove("active");
      });
      button.classList.add("active");
    });
  });

  // NO RESULTS: a message when nothing matches
  const noDrinks = document.querySelector("#no-drinks");
  drinkList.on("updated", function (list) {
    noDrinks.classList.toggle("d-none", list.matchingItems.length > 0);
  });
}

// MOTION: true when the visitor has turned animations off
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// TILT: cards lean towards the mouse (vanilla-tilt library)
if (document.querySelector(".tilt") && !reduceMotion) {
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 8,
    speed: 400,
    glare: true,
    "max-glare": 0.25
  });
}

// TYPING: the hero types drink names (Typed.js library)
const typing = document.querySelector("#typing");

if (typing && !reduceMotion) {
  typing.textContent = "";
  new Typed(typing, {
    strings: ["Ipoh white coffee", "teh tarik", "Kopi O", "iced Milo"],
    typeSpeed: 60,
    backSpeed: 30,
    backDelay: 1500,
    loop: true
  });
}

// STEAM: dots float up like steam (tsParticles library)
if (document.querySelector("#steam") && !reduceMotion) {
  loadSlim(tsParticles).then(() => tsParticles.load({
    id: "steam",
    options: {
      fullScreen: { enable: false },
      particles: {
        number: { value: 40 },
        paint: { fill: { color: { value: "#A4501E" } } },
        opacity: { value: { min: 0.1, max: 0.5 } },
        size: { value: { min: 2, max: 6 } },
        move: { enable: true, direction: "top", speed: 1 }
      },
      // MOUSE: the dots move away from the mouse
      interactivity: {
        events: { onHover: { enable: true, mode: "repulse" } },
        modes: { repulse: { distance: 100 } }
      }
    }
  }));
}

// FLIP CARDS: a click turns the card over
const flips = document.querySelectorAll(".flip");
flips.forEach(function (flip) {
  flip.addEventListener("click", function () {
    flip.classList.toggle("flipped");
  });
});

// 3D MODEL: no turning by itself when animations are off
if (reduceMotion) {
  const models = document.querySelectorAll("model-viewer");
  models.forEach(function (model) {
    model.removeAttribute("auto-rotate");
  });
}

// CUP COLOURS: each button paints the cup
const cupModel = document.querySelector("#cup");
const cupButtons = document.querySelectorAll("[data-cup]");
cupButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const cup = cupModel.model.getMaterialByName("Cup");
    cup.pbrMetallicRoughness.setBaseColorFactor(button.dataset.cup);
  });
});

// CURSOR LABEL: a word follows the mouse over the gallery photos
const label = document.querySelector(".cursor-label");
const hasMouse = window.matchMedia("(hover: hover)").matches;
if (label && hasMouse) {
  document.addEventListener("mousemove", function (event) {
    label.style.left = event.clientX + 0 + "px";
    label.style.top = event.clientY + 0 + "px";
  });
  // PHOTOS: show the label over the gallery photos
  const photos = document.querySelectorAll(".glightbox");
  photos.forEach(function (photo) {
    photo.addEventListener("mouseenter", function () {
      label.classList.add("show");
    });
    photo.addEventListener("mouseleave", function () {
      label.classList.remove("show");
    });
  });
}



// WATER: ripples follow the mouse (jQuery Ripples library)
if (document.querySelector(".water") && !reduceMotion) {
  $(".water").ripples({
    resolution: 512,
    dropRadius: 20,
    perturbance: 0.04
  });

  // RAIN: a drop in a random place every 1.5 seconds
  setInterval(function () {
    const water = $(".water");
    const x = Math.random() * water.outerWidth();
    const y = Math.random() * water.outerHeight();
    water.ripples("drop", x, y, 20, 0.04);
  }, 1500);
}
