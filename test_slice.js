import sharp from 'sharp';
import fs from 'fs';

async function testGridSlice() {
  fs.mkdirSync('public/sprites', { recursive: true });

  // 1. Process pot_9x9.png (1106 x 960, 3 cols x 3 rows)
  // Let's inspect pot_9x9 cell size: w ~ 1106 / 3 = 368.6, h ~ 960 / 3 = 320
  const pot9 = await sharp('src/pot_9x9.png').raw().toBuffer({ resolveWithObject: true });
  const { data: d9, info: i9 } = pot9;
  
  // Make white transparent:
  for (let idx = 0; idx < d9.length; idx += 4) {
    if (d9[idx] >= 245 && d9[idx + 1] >= 245 && d9[idx + 2] >= 245) {
      d9[idx + 3] = 0;
    }
  }

  // Extract the bottom-left symmetric pot (Row 3, Col 1 -> x=0..368, y=640..960)
  // Or find bounding box of non-transparent pixels in cell (0, 0)
  await sharp(d9, { raw: { width: i9.width, height: i9.height, channels: 4 } })
    .extract({ left: 20, top: 660, width: 330, height: 260 })
    .trim()
    .png()
    .toFile('public/sprites/pot_empty.png');

  console.log('pot_empty.png saved!');
}

testGridSlice();
