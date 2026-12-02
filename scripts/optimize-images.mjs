// Copies selected originals (read-only source) into public/illustrations as WebP.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const ORIGINALS = path.resolve(root, '../../originals');
const REVIEW = path.resolve(root, '../assets-review/flourish-cards');
const OUT = path.resolve(root, '../public/illustrations');
mkdirSync(OUT, { recursive: true });

// name -> [source file, max width]. Lyme art, the chart screenshots and enWAnq1iHY are deliberately left out.
const jobs = {
  'diver': [`${ORIGINALS}/kGCdLvrNhX_2k5coa.png`, 1100],
  'shell': [`${ORIGINALS}/gT6KnDwulY_2k47va.png`, 700],
  'spirals': [`${ORIGINALS}/RTwUEBp-DM_2k4epi.png`, 900],
  'girl-bed': [`${ORIGINALS}/hl3Y7wsN1R_2k47u4.png`, 1700],
  'thought-bubble': [`${ORIGINALS}/nKhgohbFmD_2k45dd.png`, 700],
  'card-ptsd': [`${ORIGINALS}/ET1fP4UU3t_2k45jc.png`, 500],
  'card-adhd-finger': [`${ORIGINALS}/US4lzaOUyX_2k5ljn.png`, 500],
  'card-autism': [`${ORIGINALS}/Xu-tNTsdv__2k45jc.png`, 500],
  'card-adhd': [`${ORIGINALS}/e0gTmZZbXR_2k45jc.png`, 500],
  'card-bipolar': [`${ORIGINALS}/mG9kwsKFUr_2k45jc.png`, 500],
  'card-going-on': [`${ORIGINALS}/m_0yn37ryA_2k45jc.png`, 500],
  'fall-find-out': [`${ORIGINALS}/HZFtJC5zkf_2k47s6.png`, 700],
  'fall-adhd': [`${ORIGINALS}/Z2APqMUoBu_2k47sf.png`, 600],
  'fall-bipolar': [`${ORIGINALS}/_84J1j7dC9_2k47s6.png`, 700],
  'fall-autism': [`${ORIGINALS}/zwaqqk8VC9_2k47s6.png`, 600],
  'fall-ptsd': [`${ORIGINALS}/X1rrFGrmne_2k47s6.png`, 500],
  'falling-phone': [`${ORIGINALS}/viS3tdhhqD_2k47qv.png`, 1100],
  'falling': [`${ORIGINALS}/Y-p_X1aUOA_2k47v7.png`, 1400],
  'light-figure': [`${ORIGINALS}/QK4MoViFk5_2k47g0.png`, 1400],
  'lilies-strip': [`${ORIGINALS}/UvBLNbKsSa_2k5tf8.png`, 700],
  'light-beam': [`${ORIGINALS}/DlcE35Fz74_2k5tgt.png`, 700],
  'water-column': [`${ORIGINALS}/yrxcock0Xy_2k49fu.png`, 600],
  'lilies-fire': [`${ORIGINALS}/hoRHDhIHg0_2k5tav.png`, 1200],
  'crowd': [`${ORIGINALS}/V_KLhBliuz_2k3d6n.png`, 1500],
  'shell-figure': [`${ORIGINALS}/gTtJlRJqI2_2k6e9g.png`, 900],
  'queue': [`${ORIGINALS}/bq41VjQOUV_2k4k4t.png`, 1500],
  'table': [`${ORIGINALS}/FgpYySwXBD_2k6e9g.png`, 1200],
  'factor-definitions': [`${REVIEW}/card1.png`, 900],
  'factor-internet': [`${REVIEW}/card2.png`, 900],
  'factor-technology': [`${REVIEW}/card3.png`, 900],
  'factor-screening': [`${REVIEW}/card4.png`, 900],
};

// Crops (source px) that trim stray marks lying outside the drawing; the original files are never touched.
const cropByName = { 'girl-bed': { left: 0, top: 0, width: 2080, height: 1573 }, 'fall-find-out': { left: 0, top: 0, width: 1010, height: 1227 }, 'queue': { left: 90, top: 540, width: 1860, height: 1120 }, 'table': { left: 450, top: 70, width: 1990, height: 1940 } };
for (const [name, [src, width]] of Object.entries(jobs)) {
  let img = sharp(src);
  const crop = cropByName[name];
  if (crop) img = img.extract(crop);
  const info = await img.resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`${OUT}/${name}.webp`);
  console.log(name, info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
}

// Lily pads: the original blue watercolour (UvBLNbKsSa) sits under the vines-and-figures layer (V2UDk9tRcq).
// Both originals are 892x2160 and are layered unchanged; only the empty transparent margin is trimmed.
{
  const bg = `${ORIGINALS}/UvBLNbKsSa_2k5tf8.png`;
  const fg = `${ORIGINALS}/V2UDk9tRcq_2k5tbf.png`;
  const layered = await sharp(bg).composite([{ input: fg }]).png().toBuffer();
  const info = await sharp(layered).extract({ left: 0, top: 235, width: 892, height: 1860 }).webp({ quality: 84 }).toFile(`${OUT}/vines.webp`);
  console.log('vines (with blue background)', info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
}
