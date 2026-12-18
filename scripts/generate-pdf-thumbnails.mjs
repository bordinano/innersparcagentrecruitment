import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { createCanvas } from 'canvas';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workerPath = path.join(__dirname, '../node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs');
GlobalWorkerOptions.workerSrc = `file://${workerPath}`;

const PDF_DIR = path.join(__dirname, '../public/lead-magnet');
const OUTPUT_DIR = path.join(__dirname, '../public/lead-magnet/thumbnails');

const pdfFiles = [
  { file: 'InnerSparc Real Estate Agent 101.pdf', id: 'agent-101' },
  { file: 'InnerSparc The Digital Real Estate Agent.pdf', id: 'digital-agent' },
  { file: 'InnerSparc The Real Estate Professional Mindset.pdf', id: 'professional-mindset' },
  { file: 'InnerSparc The Real Estate Opportunity.pdf', id: 'opportunity' },
  { file: 'InnerSparc_Your_Dreams_Deserve_A_Chance.pdf', id: 'dreams-chance' },
];

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function generateThumbnail(pdfPath, outputPath, scale = 1.5) {
  try {
    const data = new Uint8Array(fs.readFileSync(pdfPath));
    const pdf = await getDocument({ data }).promise;
    const page = await pdf.getPage(1);

    const viewport = page.getViewport({ scale });
    const canvas = createCanvas(viewport.width, viewport.height);
    const context = canvas.getContext('2d');

    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise;

    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(outputPath, buffer);
    return true;
  } catch (error) {
    console.error(`Error generating thumbnail:`, error.message);
    return false;
  }
}

async function generateThumbnails() {
  for (const { file, id } of pdfFiles) {
    const pdfPath = path.join(PDF_DIR, file);
    const outputPath = path.join(OUTPUT_DIR, `${id}.png`);

    if (fs.existsSync(outputPath)) {
      console.log(`✓ Thumbnail already exists: ${id}.png`);
      continue;
    }

    if (!fs.existsSync(pdfPath)) {
      console.log(`✗ PDF not found: ${file}`);
      continue;
    }

    console.log(`Processing: ${file}...`);
    const success = await generateThumbnail(pdfPath, outputPath);
    if (success) {
      console.log(`✓ Generated: ${id}.png`);
    }
  }
  console.log('\nThumbnail generation complete!');
}

generateThumbnails();