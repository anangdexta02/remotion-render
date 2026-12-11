export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const SEG_FRAMES = 300; // 10 detik per segmen
export const SEG_COUNT = 6;
export const TOTAL_FRAMES = SEG_FRAMES * SEG_COUNT; // 1800

export const COLORS = {
  bg: "#FFF6E0",
  navy: "#1B2540",
  interior: "#33415F",
  brass: "#FFC93C",
  brassLight: "#FFE08A",
  brassDark: "#F2A900",
  steel: "#C5CFDB",
  steelLight: "#E3E9F0",
  door: "#8FD3C1",
  doorDark: "#5FB7A5",
  keyPin: "#2EC4B6",
  driverPin: "#9B5DE5",
  spring: "#FF9F1C",
  keyRight: "#A9C4E0",
  keyWrong: "#FF8FAB",
  red: "#E63946",
  green: "#2BB673",
  accent: "#FF5A5F",
  white: "#FFFFFF",
} as const;

// ───────────── TEKS NARASI (konstanta; dipakai teks kinetik) ─────────────
export const NARRASI_1 =
  "Gembok kecil ini terlihat sederhana. Kunci masuk, putar, terbuka. Tapi di dalamnya ada lima tumpukan pin kecil yang mengukur kuncimu.";
export const NARRASI_2 =
  "Tanpa kunci, pegas menekan pin penggerak sampai melewati garis geser. Pin itu mengganjal silinder, jadi silinder tidak bisa berputar.";
export const NARRASI_3 =
  "Kunci yang salah mengangkat pin ke tinggi yang salah. Satu pin saja masih melintang, gembok tetap terkunci.";
export const NARRASI_4 =
  "Kunci yang benar mengangkat tiap pin tepat setinggi potongannya. Sambungan semua pin sejajar persis di garis geser.";
export const NARRASI_5 =
  "Tidak ada lagi yang melintang. Silinder bebas berputar, pengait di belakangnya menarik baut, dan gembok pun terbuka.";
export const NARRASI_6 =
  "Lima atau enam tumpukan pin saja. Satu potongan meleset kurang dari setengah milimeter, gembok tetap tidak mau terbuka. Prinsipnya sudah dipakai sejak Mesir kuno, ribuan tahun lalu.";

// Jendela waktu narasi di dalam segmen (frame lokal 0-299).
// Sesuaikan dengan durasi rekaman narasi asli, mis. { start: 12, end: 270 }.
export type SpeechWindow = {start: number; end: number};
export const SPEECH_DEFAULT: SpeechWindow = {start: 8, end: 285};
export const SPEECH: Record<1 | 2 | 3 | 4 | 5 | 6, SpeechWindow> = {
  1: SPEECH_DEFAULT,
  2: SPEECH_DEFAULT,
  3: SPEECH_DEFAULT,
  4: SPEECH_DEFAULT,
  5: SPEECH_DEFAULT,
  6: {start: 8, end: 290},
};

// Baris fakta kecil di bawah frame (segmen 1-5)
export const FACTS = {
  1: "Lima tumpukan pin kecil di dalam silinder",
  2: "Garis geser: batas silinder dan rumahnya",
  3: "Satu pin melintang cukup untuk mengunci",
  4: "Sambungan pin tepat di garis geser",
  5: "Tanpa penghalang, silinder bebas berputar",
} as const;

// Chip fakta segmen 6
export const FINAL_CHIPS = ["5-6 tumpukan pin", "meleset 0,38 mm saja tetap terkunci"];
