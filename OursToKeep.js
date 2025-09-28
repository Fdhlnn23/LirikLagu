const lines = [
  { text: "Ours To Keep - Kendis", delayAfter: 1000, speedPerChar: 30, color: "default" },
  { text: "", delayAfter: 600, speedPerChar: 10, color: "green" },
  { text: "I've been thinking of you", delayAfter: 1500, speedPerChar: 80, color: "green" },
  { text: "And I've been missing your voice on the other side", delayAfter: 2200, speedPerChar: 75, color: "green" },
  { text: "And I've been dreaming of you", delayAfter: 1500, speedPerChar: 80, color: "green" },
  { text: "And I can hear you singing through the Silent Night", delayAfter: 1400, speedPerChar: 80, color: "green" },
  { text: "", delayAfter: 600, speedPerChar: 10, color: "green" },
  { text: "Do you ever feel the need to get away from me?", delayAfter: 1000, speedPerChar: 120, color: "magenta" },
  { text: "Do I bore you?", delayAfter: 900, speedPerChar: 120, color: "magenta" },
  { text: "Or do you want to take me from this crowded place to", delayAfter: 1200, speedPerChar: 80, color: "magenta" },
  { text: "Somewhere we can find some peace", delayAfter: 500, speedPerChar: 80, color: "magenta" },
  { text: "And the world is ours to keep", delayAfter: 2000, speedPerChar: 80, color: "magenta" }
];

const COLORS = {
  default: "\x1b[0m",
  green: "\x1b[32m",
  magenta: "\x1b[35m"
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
