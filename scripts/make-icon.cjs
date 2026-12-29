const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico');

async function main() {
  const root = path.resolve(__dirname, '..');
  const source = path.join(root, 'public', 'center-motos-logo.jpg');
  const output = path.join(root, 'build', 'center-motos.ico');
  await fs.mkdir(path.dirname(output), { recursive: true });
  const png = await sharp(source, { failOn: 'none' })
    .resize(256, 256, { fit: 'contain', background: '#ffffff' })
    .png()
    .toBuffer();
  const ico = await pngToIco(png);
  await fs.writeFile(output, ico);
  console.log('Icono Center Motos generado: 256x256 desde el logo oficial.');
}
main().catch((error) => { console.error(error); process.exit(1); });
