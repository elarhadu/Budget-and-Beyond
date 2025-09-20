import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create a simple SVG icon generator
function createIconSVG(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background circle with gradient -->
  <circle cx="${size / 2}" cy="${size / 2}" r="${
    size / 2 - 2
  }" fill="url(#bgGradient)" stroke="white" stroke-width="2"/>
  
  <!-- Stylized "B" -->
  <text x="${size / 2}" y="${
    size / 2 + size / 8
  }" font-family="Arial, sans-serif" font-size="${
    size / 3
  }" font-weight="bold" text-anchor="middle" fill="white">B</text>
</svg>`;
}

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, "public", "icons");
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate SVG icons
const sizes = [192, 512];
sizes.forEach((size) => {
  const svgContent = createIconSVG(size);
  const filename = `icon-${size}x${size}.svg`;
  fs.writeFileSync(path.join(iconsDir, filename), svgContent);
  console.log(`Created ${filename}`);
});

// Create placeholder PNG files (we'll convert these later)
const pngSizes = [192, 512];
pngSizes.forEach((size) => {
  const filename = `icon-${size}x${size}.png`;
  // Create a simple placeholder file
  fs.writeFileSync(path.join(iconsDir, filename), "");
  console.log(`Created placeholder ${filename}`);
});

console.log("Icons generated successfully!");
