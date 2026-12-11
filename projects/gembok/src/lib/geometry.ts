/**
 * Geometri potongan silinder. SEMUA segmen potongan (2, 3, 4) memakai
 * konstanta yang sama, jadi garis geser dan lima tumpukan pin berada di
 * posisi identik di ketiga segmen.
 */
export type KeyVariant = "none" | "wrong" | "right";
export type Pt = [number, number];

export const SHEAR_Y = 900; // posisi garis geser (SAMA di segmen 2, 3, 4)
export const CEIL_Y = 600; // langit-langit ruang pegas
export const HOUSING = {x: 140, y: 540, w: 800, h: 840};
export const PLUG = {x: 140, y: 900, w: 760, h: 420};
export const CAVITY = {x: 140, y: 1010, w: 740, h: 280};

export const PIN_X = [240, 370, 500, 630, 760]; // tepat 5 tumpukan
export const PIN_W = 64;
export const CHAMBER_W = 76;

export const KEY_PIN_LEN = [190, 230, 180, 210, 200]; // pin kunci: panjang berbeda
export const DRIVER_LEN = 150; // pin penggerak: semua sama
export const REST_BOTTOM = 1180; // ujung pin kunci saat tanpa kunci

export const RIDGE_Y = 1030; // punggung bilah kunci (di antara potongan)
export const KEY_BOTTOM = 1270;
export const KEY_TIP_START_X = 100;
export const KEY_TIP_FINAL_X = 850;
export const KEY_BLADE_LEN = KEY_TIP_FINAL_X - 140; // 710

// Kunci salah: persis satu potongan (pin ke-3) kurang dalam -> pin itu kurang terangkat
export const WRONG_PIN_INDEX = 2;
export const WRONG_EXTRA_DEPTH = 44;

/** y permukaan potongan kunci per pin. Kunci benar: ujung pin kunci tepat di SHEAR_Y. */
export const valleysFor = (v: "wrong" | "right"): number[] =>
  KEY_PIN_LEN.map(
    (len, i) => SHEAR_Y + len + (v === "wrong" && i === WRONG_PIN_INDEX ? WRONG_EXTRA_DEPTH : 0),
  );

/** Profil sisi atas bilah kunci, koordinat lokal k (0 = ujung kunci, naik ke arah gagang). */
export const profilePoints = (valleys: number[]): Pt[] => {
  const pts: Pt[] = [
    [0, 1215],
    [44, RIDGE_Y],
  ];
  [4, 3, 2, 1, 0].forEach((i) => {
    const k = KEY_TIP_FINAL_X - PIN_X[i];
    pts.push([k - 40, RIDGE_Y], [k - 14, valleys[i]], [k + 14, valleys[i]], [k + 40, RIDGE_Y]);
  });
  pts.push([KEY_BLADE_LEN, RIDGE_Y]);
  return pts;
};

export const profileAt = (pts: Pt[], k: number): number => {
  if (k < 0) return Infinity;
  const last = pts[pts.length - 1];
  if (k >= last[0]) return last[1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [k0, y0] = pts[i];
    const [k1, y1] = pts[i + 1];
    if (k >= k0 && k <= k1) {
      const t = k1 === k0 ? 0 : (k - k0) / (k1 - k0);
      return y0 + (y1 - y0) * t;
    }
  }
  return Infinity;
};

export type PinGeom = {
  x: number;
  bottom: number; // ujung bawah pin kunci
  keyTop: number; // sambungan pin kunci / pin penggerak
  driverTop: number;
  crosses: boolean; // pin penggerak melintang garis geser?
};

export const computePins = (variant: KeyVariant, tipX: number, lift = 0): PinGeom[] => {
  const pts = variant === "none" ? null : profilePoints(valleysFor(variant));
  return PIN_X.map((x, i) => {
    let bottom = REST_BOTTOM;
    if (pts) bottom = Math.min(REST_BOTTOM, profileAt(pts, tipX - x));
    bottom -= lift;
    const keyTop = bottom - KEY_PIN_LEN[i];
    const driverTop = keyTop - DRIVER_LEN;
    const crosses = driverTop < SHEAR_Y - 0.5 && keyTop > SHEAR_Y + 0.5;
    return {x, bottom, keyTop, driverTop, crosses};
  });
};

/** Indeks pin penggerak yang melintang pada kondisi akhir (kunci terpasang penuh). */
export const crossingFinal = (variant: KeyVariant): number[] =>
  computePins(variant, KEY_TIP_FINAL_X)
    .map((p, i) => (p.crosses ? i : -1))
    .filter((i) => i >= 0);
