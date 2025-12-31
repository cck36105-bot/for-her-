const startBtn = document.getElementById("startBtn");
const textBox = document.getElementById("textBox");
const sky = document.getElementById("sky");

// ===== ข้อความ =====
const message =
`HAPPY NEW YEAR
ขอให้เป็นปีที่ดีของ you`;

let charIndex = 0;
let typingInterval = null;
let fireworkInterval = null;

// กดปุ่มเริ่ม
startBtn.onclick = () => {
  startBtn.style.display = "none";
  startTyping();
  startFireworks();
};

// พิมพ์ข้อความรัว ๆ
function startTyping() {
  typingInterval = setInterval(() => {
    if (charIndex < message.length) {
      textBox.textContent += message[charIndex];
      charIndex++;
    } else {
      clearInterval(typingInterval);
    }
  }, 60);
}

// เริ่ม loop พลุ
function startFireworks() {
  fireworkInterval = setInterval(() => {
    launchFirework();
  }, 900);
}

// ยิงจรวด
function launchFirework() {
  const rocket = document.createElement("div");
  rocket.className = "rocket";

  const x = Math.random() * window.innerWidth;
  rocket.style.left = x + "px";

  sky.appendChild(rocket);

  setTimeout(() => {
    explode(x, window.innerHeight * 0.35);
    rocket.remove();
  }, 1000);
}

// ระเบิด
function explode(x, y) {
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("div");
    s.className = "spark";

    s.style.left = x + "px";
    s.style.top = y + "px";

    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 80;

    s.style.setProperty("--x", Math.cos(angle) * dist + "px");
    s.style.setProperty("--y", Math.sin(angle) * dist + "px");

    sky.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
}