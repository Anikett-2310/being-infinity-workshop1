var users = [

  { id: 1, name: "John Doe", gender: "Male", image: "eps.png" },
  { id: 2, name: "Jane Smith", gender: "Female", image: "step.png" }
];

const image = document.querySelector("#profile-image");
const name = document.querySelector("#profile-name");
const gender = document.querySelector("#profile-gender");
const toggleButton = document.querySelector("#toggle-button");
const randomButton = document.querySelector("#random-button");

var curID = 0;

function updateProfile(user) {
  name.textContent = user.name;
  gender.textContent = user.gender;
  image.src = user.image;
  image.alt = `Portrait of ${user.name}`;
}

function toggleuser() {
  curID = (curID + 1) % users.length;
  updateProfile(users[curID]);
}

updateProfile(users[curID]);
toggleButton.addEventListener("click", toggleuser);

function randomUser() {
  fetch("https://randomuser.me/api/")
  .then(function(res){
    if (!res.ok) {
      throw new Error("Random user request failed: " + res.status);
    }
    return res.json();
  })
  .then(function(data){
    if (!data.results || !data.results[0]) {
      throw new Error("Random user response did not contain a user");
    }

    var person = data.results[0];
    updateProfile({
      name: person.name.first + " " + person.name.last,
      gender: person.gender,
      image: person.picture.large
    });
  })
  .catch(function(err){
    console.error("Could not load a random user:", err);
  });
}

randomButton.addEventListener("click", randomUser);

// 3D tilt and cursor-tracked glow on the profile card.
const card = document.querySelector(".card");

if (card && window.matchMedia("(hover: hover)").matches) {
  card.addEventListener("mousemove", function (event) {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -12;
    const rotateY = ((x / rect.width) - 0.5) * 12;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    card.style.setProperty("--glow-x", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--glow-y", `${(y / rect.height) * 100}%`);
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
}

function spawnRipple(event, button) {
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

  button.appendChild(ripple);
  ripple.addEventListener("animationend", function () {
    ripple.remove();
  });
}

document.addEventListener("click", function (event) {
  const button = event.target instanceof Element ? event.target.closest(".button") : null;
  if (button) {
    spawnRipple(event, button);
  }
});

(function () {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduce) return;

  const root = document.documentElement;
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  const canvas = document.getElementById("trail-canvas");
  const ctx = canvas.getContext("2d");
  const clickable = "a, button, .button, input, select, textarea, [role='button']";

  let mx = innerWidth / 2;
  let my = innerHeight / 2;
  let particles = [];
  let hue = 0;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  addEventListener("resize", resize);
  root.classList.add("has-custom-cursor");

  addEventListener("mousemove", function (event) {
    mx = event.clientX;
    my = event.clientY;
    document.body.classList.add("cursor-visible");
    dot.style.transform = "translate(" + mx + "px," + my + "px)";
    ring.style.transform = "translate(" + mx + "px," + my + "px)";

    hue = (hue + 2) % 24;
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: mx,
        y: my,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        size: Math.random() * 4 + 2,
        life: 1,
        hue: hue + Math.random() * 12
      });
    }
  });

  document.addEventListener("mouseleave", function () {
    document.body.classList.remove("cursor-visible");
  });
  document.addEventListener("mouseenter", function () {
    document.body.classList.add("cursor-visible");
  });
  addEventListener("mousedown", function () {
    ring.classList.add("is-down");
  });
  addEventListener("mouseup", function () {
    ring.classList.remove("is-down");
  });

  document.addEventListener("mouseover", function (event) {
    if (event.target instanceof Element && event.target.closest(clickable)) {
      ring.classList.add("is-hover");
    }
  });
  document.addEventListener("mouseout", function (event) {
    if (event.target instanceof Element && event.target.closest(clickable)) {
      ring.classList.remove("is-hover");
    }
  });

  addEventListener("click", function (event) {
    for (let i = 0; i < 18; i++) {
      const angle = (Math.PI * 2 * i) / 18;
      const speed = Math.random() * 3 + 1.5;
      particles.push({
        x: event.clientX,
        y: event.clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 2,
        life: 1,
        hue: hue + Math.random() * 12
      });
    }
  });

  function loop() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = "lighter";
    for (let i = particles.length - 1; i >= 0; i--) {
      const particle = particles[i];
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life -= 0.025;
      particle.size *= 0.97;
      if (particle.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.fillStyle = "hsla(" + particle.hue + ",90%,60%," + (particle.life * 0.7) + ")";
      ctx.shadowColor = "hsl(" + particle.hue + ",90%,60%)";
      ctx.shadowBlur = 12;
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    requestAnimationFrame(loop);
  }

  loop();
})();