import sharp from 'sharp';

async function inspectSprites() {
  const files = [
    'pot_9x9.png',
    'pot_water.png',
    'pot_boil.png',
    'pot_menwater.png',
    'pot_menboil.png',
    'pot_burn.png',
    'men.png',
    'menburn.png'
  ];

  for (const f of files) {
    const meta = await sharp(`src/${f}`).metadata();
    console.log(`${f}: ${meta.width}x${meta.height}, channels: ${meta.channels}, alpha: ${meta.hasAlpha}`);
  }
}

inspectSprites();
