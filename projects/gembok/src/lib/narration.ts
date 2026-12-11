import {SEG_FRAMES} from "../config";

export type TimedWord = {text: string; start: number};
export type TimedLine = {text: string; words: TimedWord[]; start: number; end: number};

/**
 * Membagi narasi menjadi baris pendek (satu baris tampil sekali) dan memberi
 * waktu muncul tiap kata, proporsional dengan panjang kata + jeda tanda baca,
 * di antara speechStart dan speechEnd (frame lokal segmen).
 */
export const buildLines = (
  text: string,
  speechStart: number,
  speechEnd: number,
  maxChars = 24,
): TimedLine[] => {
  const tokens = text.trim().split(/\s+/);
  const weights = tokens.map((t) => t.length + (/[.,!?]$/.test(t) ? 5 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  const span = speechEnd - speechStart;

  let acc = 0;
  const words: TimedWord[] = tokens.map((t, i) => {
    const start = Math.round(speechStart + (acc / total) * span);
    acc += weights[i];
    return {text: t, start};
  });

  const groups: TimedWord[][] = [];
  let cur: TimedWord[] = [];
  let curLen = 0;
  for (const w of words) {
    const prev = cur[cur.length - 1];
    const prevEndsSentence = prev ? /[.!?]$/.test(prev.text) : false;
    const nextLen = cur.length === 0 ? w.text.length : curLen + 1 + w.text.length;
    if (cur.length > 0 && (prevEndsSentence || nextLen > maxChars)) {
      groups.push(cur);
      cur = [w];
      curLen = w.text.length;
    } else {
      cur.push(w);
      curLen = nextLen;
    }
  }
  if (cur.length) groups.push(cur);

  return groups.map((g, i) => ({
    words: g,
    text: g.map((w) => w.text).join(" "),
    start: g[0].start,
    end: i < groups.length - 1 ? groups[i + 1][0].start : SEG_FRAMES,
  }));
};
