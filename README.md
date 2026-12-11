# Remotion Render

Repo untuk render video Remotion di GitHub Actions. Repo ini **public**, jadi
menit GitHub Actions-nya gratis tanpa batas.

## Cara render

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render** di sebelah kiri.
3. Klik **Run workflow**.
4. Isi:
   - **project**: nama folder di `projects/` (contoh: `gembok`)
   - **composition**: ID komposisi Remotion (contoh: `PinTumblerExplainer`)
   - **output**: nama file hasil tanpa `.mp4` (contoh: `gembok`)
   - **release**: biarkan tercentang kalau mau hasil juga dibuatkan Release.
5. Klik **Run workflow** (tombol hijau), lalu tunggu sampai selesai
   (tanda centang hijau). Video 60 detik biasanya beberapa menit.

## Cara unduh hasil

- **Release** (paling gampang dari HP): buka halaman utama repo, klik
  **Releases** di sebelah kanan, pilih render terbaru, unduh file `.mp4`-nya.
  Langsung bisa diputar, tidak perlu unzip.
- **Artifacts**: buka run yang selesai di tab Actions, gulir ke bawah ke
  bagian **Artifacts**, unduh zip-nya. Artifact tersimpan 90 hari.

## Render otomatis saat push

Kalau ada perubahan di folder `projects/<nama>/`, workflow otomatis
me-render project itu. Syaratnya, folder project punya file `render.json`:

```json
{"composition": "PinTumblerExplainer", "output": "gembok"}
```

## Cara menambah project baru

1. Salin folder project Remotion ke `projects/<nama-project>/`.
   Isinya minimal: `package.json`, `package-lock.json`, `src/index.ts`,
   `remotion.config.ts`, dan folder `public/` kalau ada aset.
2. Buat `projects/<nama-project>/render.json` berisi ID komposisi dan
   nama output (lihat contoh di atas).
3. Commit dan push. Render lewat tab Actions seperti di atas, atau
   biarkan render otomatis jalan karena push.

Catatan: font dan aset lain sebaiknya disimpan lokal di `public/`
(contohnya `projects/gembok/public/fonts/`) supaya render tidak
bergantung pada jaringan luar.

## Peringatan repo public

Repo ini bisa dilihat semua orang. **Jangan simpan rahasia di sini**:
tidak ada password, token, API key, atau file `.env`. Kalau project
butuh rahasia, simpan di Settings → Secrets and variables → Actions,
lalu baca dari workflow sebagai secret.

## Batas yang perlu tahu

- Satu file di git maksimal **100 MB**. Video hasil render tidak masuk
  git, melainkan ke Artifacts/Release, jadi aman.
- Satu job render maksimal **6 jam**. Video kita jauh di bawah itu.
- Artifact tersimpan **90 hari**, Release tersimpan sampai dihapus.
- Lisensi Remotion gratis untuk individu dan tim kecil (maksimal 3 orang).

## Project yang ada

- `projects/gembok/` — Cara Kerja Mesin: gembok pin tumbler,
  komposisi `PinTumblerExplainer`, 1080x1920, 30 fps, 60 detik.
