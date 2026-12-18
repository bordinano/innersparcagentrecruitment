import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.join(__dirname, '../public/lead-magnet/thumbnails');

const pdfFiles = [
  { id: 'agent-101', title: 'Real Estate Agent 101', color: '#222689', gradient: 'linear-gradient(135deg,#222689 0%,#343db4 100%)' },
  { id: 'digital-agent', title: 'The Digital Real Estate Agent', color: '#1c7d38', gradient: 'linear-gradient(135deg,#1c7d38 0%,#2a9d4a 100%)' },
  { id: 'professional-mindset', title: 'The Real Estate Professional Mindset', color: '#ff9132', gradient: 'linear-gradient(135deg,#ff9132 0%,#ffa74d 100%)' },
  { id: 'opportunity', title: 'The Real Estate Opportunity', color: '#7c3aed', gradient: 'linear-gradient(135deg,#7c3aed 0%,#a855f7 100%)' },
  { id: 'dreams-chance', title: 'Your Dreams Deserve A Chance', color: '#e11d48', gradient: 'linear-gradient(135deg,#e11d48 0%,#f43f5e 100%)' },
];

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

for (const pdf of pdfFiles) {
  const outputPath = path.join(OUTPUT_DIR, `${pdf.id}.svg`);

  const svg = `<svg width="400" height="566" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${pdf.gradient.match(/#[0-9a-f]{6}/i)[0]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${pdf.gradient.match(/#[0-9a-f]{6}/gi)[1]};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad)"/>
  <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-size="24" font-weight="bold" fill="white" opacity="0.9">${pdf.title}</text>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="white" opacity="0.7">First Page Preview</text>
  <rect x="150" y="300" width="100" height="100" fill="white" fill-opacity="0.2" rx="8"/>
  <text x="200" y="355" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-size="48" fill="white" opacity="0.5">📄</text>
</svg>`;

  fs.writeFileSync(outputPath, svg);
  console.log(`Created: ${pdf.id}.svg`);
}

console.log('\nPlaceholder SVGs created successfully!');