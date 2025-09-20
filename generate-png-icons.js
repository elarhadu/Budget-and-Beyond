import { createCanvas } from "canvas";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // Create gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#3B82F6");
  gradient.addColorStop(1, "#8B5CF6");

  // Draw circle background
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 4, 0, 2 * Math.PI);
  ctx.fill();

  // Draw white border
  ctx.strokeStyle = "white";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Draw "B" text
  ctx.fillStyle = "white";
  ctx.font = `bold ${size / 3}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("B", size / 2, size / 2);

  return canvas.toBuffer("image/png");
}

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, "public", "icons");
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate PNG icons
const sizes = [192, 512];
sizes.forEach((size) => {
  const iconBuffer = createIcon(size);
  const filename = `icon-${size}x${size}.png`;
  fs.writeFileSync(path.join(iconsDir, filename), iconBuffer);
  console.log(`Created ${filename}`);
});

console.log("PNG icons generated successfully!");
