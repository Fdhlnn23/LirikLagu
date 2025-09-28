const lines = [
  { text: "==== Teman Ku Semua Pada Jahat ====", delayAfter: 1000, speedPerChar: 30, color: "default" },
  { text: "", delayAfter: 800, speedPerChar: 10, color: "green" },
  { text: "TANTEEEEEEEE😍", delayAfter: 1500, speedPerChar: 100, color: "red" },
  { text: "Sudah Terbiasa Terjadi Tante... 😡!", delayAfter: 700, speedPerChar: 75, color: "green" },
  { text: "Teman Datang Ketika Lagi Butuh Sajaaa 🤣", delayAfter: 700, speedPerChar: 80, color: "yellow" },
  { text: "Coba Kalo Lagi Susaaahhh 😒", delayAfter: 800, speedPerChar: 80, color: "blue" },
  { text: "Mereka Semua Menghilaaaaaaangggggggg 👻", delayAfter: 10, speedPerChar: 100, color: "magenta" }
];

const COLORS = {
  default: "\x1b[0m",
  green: "\x1b[32m",
  magenta: "\x1b[35m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m"
};

function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

async function typeLine(lineObj) {
  const colorCode = COLORS[lineObj.color] || COLORS.default;
  const text = lineObj.text;
  if (text.length === 0) {
    process.stdout.write("\n");
    return;
  }
  for (const ch of text) {
    process.stdout.write(colorCode + ch + COLORS.default);
    await wait(lineObj.speedPerChar || 30);
  }
  process.stdout.write("\n");
}

(async function() {
  for (const l of lines) {
    await typeLine(l);
    await wait(l.delayAfter || 800);
  }
  console.log("\n-- TikTok: @dadidudedenn --");
})();
