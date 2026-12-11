// ADAPTASI LOKAL (bukan kode asli Claude): aslinya file ini memuat Nunito
// 800/900 lewat @remotion/google-fonts dari fonts.gstatic.com saat render.
// Di mesin ini Chrome headless tidak bisa menjangkau Google Fonts (egress
// lewat proxy), jadi file font yang sama (Nunito latin variable, v32)
// diunduh sekali ke public/fonts/ dan dimuat lokal. Font, weight, dan
// tampilan identik; hanya sumber file-nya yang berubah.
import {continueRender, delayRender, staticFile} from "remotion";

export const FONT = "Nunito";

const handle = delayRender("Memuat Nunito lokal");
const face = new FontFace(
  FONT,
  `url(${staticFile("fonts/Nunito-latin.woff2")}) format("woff2")`,
  {style: "normal", weight: "800 900"},
);
face
  .load()
  .then((loaded) => {
    document.fonts.add(loaded);
    continueRender(handle);
  })
  .catch((err) => {
    console.error("Gagal memuat Nunito lokal", err);
    continueRender(handle);
  });
