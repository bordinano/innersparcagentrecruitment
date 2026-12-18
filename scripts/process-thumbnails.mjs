import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createCanvas, loadImage } from 'canvas';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INPUT_DIR = path.join(__dirname, '../public/lead-magnet');
const OUTPUT_DIR = path.join(__dirname, '../public/lead-magnet/thumbnails');

const pdfFiles = [
  { input: 'InnerSparc Real Estate Agent 101.jpg', output: 'agent-101.jpg' },
  { input: 'InnerSparc The Digital Real Estate Agent.jpg', output: 'digital-agent.jpg' },
  { input: 'InnerSparc The Real Estate Professional Mindset.jpg', output: 'professional-mindset.jpg' },
  { input: 'InnerSparc The Real Estate Opportunity.jpg', output: 'opportunity.jpg' },
  { input: 'InnerSparc_Your_Dreams_Deserve_A_Chance.jpg', output: 'dreams-chance.jpg' },
];

// Target dimensions - consistent for all thumbnails
const TARGET_WIDTH = 400;
const TARGET_HEIGHT = 566; // ~A4 ratio (0.707)

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function processThumbnail(inputPath, outputPath) {
  try {
    const image = await loadImage(inputPath);
    const canvas = createCanvas(TARGET_WIDTH, TARGET_HEIGHT);
    const ctx = canvas.getContext('2d');

    // Calculate scaling to fit within target while maintaining aspect ratio
    const scale = Math.min(TARGET_WIDTH / image.width, TARGET_HEIGHT / image.height);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;

    // Center the image
    const x = (TARGET_WIDTH - drawWidth) / 2;
    const y = (TARGET_HEIGHT - drawHeight) / 2;

    // Fill background with white (in case of any gaps)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);

    // Draw image centered
    ctx.drawImage(image, x, y, drawWidth, drawHeight);

    // Save as JPEG with good quality
    const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });
    fs.writeFileSync(outputPath, buffer);

    console.log(`✓ ${path.basename(outputPath)}: ${TARGET_WIDTH}x${TARGET_HEIGHT} (source: ${image.width}x${image.height})`);
    return true;
  } catch (error) {
    console.error(`✗ Error processing ${inputPath}:`, error.message);
    return false;
  }
}

async function main() {
  console.log('Processing thumbnails...\n');
  for (const { input, output } of pdfFiles) {
    const inputPath = path.join(INPUT_DIR, input);
    const outputPath = path.join(OUTPUT_DIR, output);

    if (!fs.existsSync(inputPath)) {
      console.log(`✗ Source not found: ${input}`);
      continue;
    }
    await processThumbnail(inputPath, outputPath);
  }
  console.log('\nDone! All thumbnails are now consistent: 400x566');
}

main();