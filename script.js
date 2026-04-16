// scroll animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach((sec) => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});

// buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

let noCount = 0;

yesBtn.addEventListener("click", () => {
  response.innerText = "Knew it 😌 good decision. very proud of you";
  startConfetti();
});

noBtn.addEventListener("click", () => {
  noCount++;

  if (noCount === 1) {
    response.innerText = "Are you sure? 👀";
  } else if (noCount === 2) {
    response.innerText = "Think again. carefully.";
  } else {
    response.innerText = "Wrong answer detected 🚫";
  }

  // move button (works on mobile tap too)
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// simple confetti
function startConfetti() {
  for (let i = 0; i < 50; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");
    document.body.appendChild(confetti);

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-10px";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.position = "fixed";
    confetti.style.background = "hsl(" + Math.random() * 360 + ",100%,50%)";

    let fall = Math.random() * 3 + 2;

    confetti.animate(
      [
        { transform: "translateY(0px)" },
        { transform: `translateY(${window.innerHeight}px)` },
      ],
      {
        duration: fall * 1000,
        easing: "linear",
      },
    );

    setTimeout(() => confetti.remove(), fall * 1000);
  }
}
