/**
 * Encodes the image variants used by /pidurangala-rock/.
 *
 * No photograph of Pidurangala exists in the library, so that guide uses a
 * typographic hero (as /dambulla-cave-temple/ does) and this script produces
 * only the Impact Center figure. The encoder never upscales: a width larger
 * than the source is skipped rather than written soft.
 *
 * Run: node scripts/build-pidurangala-images.mjs
 */
import sharp from 'sharp';

const OUT = 'public/htmlimages';

const JOBS = [
  // 1000x750 landscape. Recovered bottle lids worked into masks: the clearest
  // single picture of what the centre actually does, and unused by the
  // sibling guides, which take ic-bench-laughing and ic-artisan-shelves.
  { from: 'public/htmlimages/ic-lid-masks.jpg', name: 'pdr-impact-center', widths: [600, 1000], quality: 68 },
];

for (const job of JOBS) {
  const meta = await sharp(job.from).metadata();
  for (const w of job.widths) {
    if (w > meta.width) {
      console.log(`  skip ${job.name}-${w}.webp (source is only ${meta.width}px wide)`);
      continue;
    }
    const info = await sharp(job.from)
      .resize({ width: w })
      .webp({ quality: job.quality })
      .toFile(`${OUT}/${job.name}-${w}.webp`);
    console.log(`  ${job.name}-${w}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}
