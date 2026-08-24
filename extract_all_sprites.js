import sharp from 'sharp';
import fs from 'fs';

fs.mkdirSync('public/sprites', { recursive: true });
fs.mkdirSync('src/assets/sprites', { recursive: true });

async function makeTransparentBuffer(filePath) {
  const { data, info } = await sharp(filePath).raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  
  // Convert near-white background to transparent (RGB > 240)
  for (let idx = 0; idx < data.length; idx += 4) {
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    if (r >= 240 && g >= 240 && b >= 240) {
      data[idx + 3] = 0;
    }
  }
  return { data, width, height };
}

async function extractGridFrames(filePath, rows, cols, outputPrefix, totalFrames) {
  const { data, width, height } = await makeTransparentBuffer(filePath);
  const cellW = Math.floor(width / cols);
  const cellH = Math.floor(height / rows);
  const count = totalFrames || rows * cols;

  for (let idx = 0; idx < count; idx++) {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const left = c * cellW;
    const top = r * cellH;
    const extractW = Math.min(cellW, width - left);
    const extractH = Math.min(cellH, height - top);

    // Extract cell without chained trim in one step
    const cellPng = await sharp(data, { raw: { width, height, channels: 4 } })
      .extract({ left, top, width: extractW, height: extractH })
      .png()
      .toBuffer();

    // Now trim the transparent border cleanly
    const trimmedBuffer = await sharp(cellPng)
      .trim()
      .png()
      .toBuffer();

    const outPath = `public/sprites/${outputPrefix}_${idx + 1}.png`;
    fs.writeFileSync(outPath, trimmedBuffer);
    fs.writeFileSync(`src/assets/sprites/${outputPrefix}_${idx + 1}.png`, trimmedBuffer);
    console.log(`Saved: ${outPath}`);
  }
}

async function extractMenAndBurn() {
  // 1. Process men.png (left: noodle block, right: soup pack)
  const { data: dm, width: wm, height: hm } = await makeTransparentBuffer('src/men.png');
  
  // Left: Ramen noodle brick
  const noodleBuf = await sharp(dm, { raw: { width: wm, height: hm, channels: 4 } })
    .extract({ left: 150, top: 200, width: 500, height: 500 })
    .png()
    .toBuffer();
  const trimmedNoodle = await sharp(noodleBuf).trim().png().toBuffer();
  fs.writeFileSync('public/sprites/ramen_brick.png', trimmedNoodle);
  fs.writeFileSync('src/assets/sprites/ramen_brick.png', trimmedNoodle);

  // Right: Soup pack
  const soupBuf = await sharp(dm, { raw: { width: wm, height: hm, channels: 4 } })
    .extract({ left: 600, top: 300, width: 300, height: 350 })
    .png()
    .toBuffer();
  const trimmedSoup = await sharp(soupBuf).trim().png().toBuffer();
  fs.writeFileSync('public/sprites/soup_pack.png', trimmedSoup);
  fs.writeFileSync('src/assets/sprites/soup_pack.png', trimmedSoup);

  console.log('Saved ramen_brick.png and soup_pack.png');

  // 2. Process menburn.png (2x2 grid, 4 stages)
  await extractGridFrames('src/menburn.png', 2, 2, 'ramen_burn', 4);
}

async function run() {
  // Empty Pot
  const { data: d9, width: w9, height: h9 } = await makeTransparentBuffer('src/pot_9x9.png');
  const potEmptyRaw = await sharp(d9, { raw: { width: w9, height: h9, channels: 4 } })
    .extract({ left: 20, top: 660, width: 330, height: 260 })
    .png()
    .toBuffer();
  const potEmptyTrimmed = await sharp(potEmptyRaw).trim().png().toBuffer();
  fs.writeFileSync('public/sprites/pot_empty.png', potEmptyTrimmed);
  fs.writeFileSync('src/assets/sprites/pot_empty.png', potEmptyTrimmed);

  // Pot Water Filling (9 frames)
  await extractGridFrames('src/pot_water.png', 3, 3, 'pot_water', 9);

  // Pot Boil (9 frames)
  await extractGridFrames('src/pot_boil.png', 3, 3, 'pot_boil', 9);

  // Pot Men Water (9 frames)
  await extractGridFrames('src/pot_menwater.png', 3, 3, 'pot_menwater', 9);

  // Pot Men Boil (6 frames)
  await extractGridFrames('src/pot_menboil.png', 2, 3, 'pot_menboil', 6);

  // Pot Burn (9 frames)
  await extractGridFrames('src/pot_burn.png', 3, 3, 'pot_burn', 9);

  // Men and Men Burn
  await extractMenAndBurn();

  console.log('All sprites extracted and organized successfully!');
}

run();
