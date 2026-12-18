# Modul LI Luar — eOuting ITU

Untuk **pelajar ITU yang menjalani Latihan Industri (LI) di luar tetapi masih tinggal di asrama ITU**. Pelajar bebas keluar masuk; Warden/HEP/Admin memantau pergerakan harian.

> Bukan `OUTING_LI`. `OUTING_LI` ialah untuk pelajar institusi lain yang menjalani LI **di ITU**.
> Pelajar ITU yang LI di luar dan **tidak** tinggal di asrama mengisi jenis outing `LI_KELUAR_ASRAMA` (Admin → Tetapan Outing), bukan modul ini.

## Status release frontend r31 — 18 Disember 2026

| Komponen | Versi / status |
|---|---|
| Frontend GitHub Pages | `assets/dialog.js?v=3`, `assets/li-luar.js?v=7` |
| Service worker | `eouting-cache-v2.4.0-r31` |
| Commit release | [adfa0ce](https://github.com/itumelaka/eouting/commit/adfa0ceff5efa70db6c813e4f196ea8d34323d00) |
| Syntax dan live asset/hash | PASS |
| Full suite | 986 PASS, 2 known FAIL; tiada kegagalan tambahan |
| Telefon pelajar sebenar, GPS/selfie E2E, Telegram | NOT VERIFIED |

Tiada perubahan GAS, Google Sheet atau deployment GAS bagi r31. Toast Warden/Admin kekal seperti biasa. Butiran ujian di [Project Status](PROJECT_STATUS.md).

## Manual briefing pelajar LI Luar

Portal rasmi: <https://itumelaka.github.io/eouting/>. Modul ini khusus untuk pelajar ITU yang menjalani LI di luar tetapi tinggal di asrama ITU.

1. **Log masuk** — buka portal pada telefon; pilih kelas dan nama sendiri, isi No. Matrik, tekan **Masuk sebagai Pelajar**. Cari kad **Keluar L.I.**. Jika belum Check Out, status ialah **DI ASRAMA**.
2. **Check Out** — di parking motor ITU (dalam radius 100 m), isi **Tempat LI**, tekan **Check Out (Keluar Asrama) + Selfie**. Ambil selfie semasa di lokasi; tunggu popup berjaya. Status **DALAM PERJALANAN / DI LUAR**.
3. **Sampai di LI** — apabila tiba di tempat latihan, tekan **Sampai Tempat L.I. + Selfie**, ambil selfie di lokasi dan tunggu popup berjaya. Status **DI TEMPAT L.I.**. Tiada syarat radius parking untuk tindakan ini; GPS masih wajib.
4. **Check In** — setelah kembali ke parking motor ITU (dalam radius 100 m), tekan **Check In (Masuk Asrama) + Selfie**. Ambil selfie, tunggu popup berjaya dan pastikan status kembali **DI ASRAMA**.

Setiap tindakan: ambil selfie → tunggu loading **Mendapatkan lokasi GPS...** → **Menghantar selfie & lokasi...** → tunggu keputusan popup dan semak status. Jangan tutup aplikasi ketika processing; tekan **OK** jika berjaya, **Faham** jika tidak berjaya. Hidupkan internet, kamera dan Location (GPS), benarkan lokasi tepat. Jika GPS lemah, pergi kawasan terbuka dan cuba semula. Jangan guna gambar lama atau palsukan lokasi. Jika kad tiada atau masalah berulang, maklumkan Warden/HEP; jangan tinggalkan rekod terbuka.

Bahan briefing 18 Disember: **Infografik_eOuting_LI_Luar_A1_Landscape.pdf** (A1 841 × 594 mm) dan **Infografik_eOuting_LI_Luar_A1_Landscape.png** (5298 × 3742 px), disediakan berasingan kepada pemilik, bukan fail production. Empat langkah, peringatan GPS, selfie dan QR portal; QR belum diuji dengan kamera sebenar.

## Status pelancaran asal — 11 Disember 2026

| Komponen | Versi |
|---|---|
| Frontend | `assets/li-luar.js?v=5` (GitHub Pages, `main`) |
| GAS production | Deployment production, **Version 13** (11 Dis 2026, 16:15) |
| Commit utama | `f047fa8` modul, `b7a4b25` label, `f380df6` GPS, `70a12b7` radius 100 m |

Telah disahkan: kod live GAS sepadan dengan repo sebelum setiap penggantian; endpoint live menjawab `getLiLuarStatus`; Admin boleh tick pelajar; kad pelajar dipaparkan.
**Belum disahkan dengan fon sebenar:** muat naik selfie, Telegram foto + link peta, penciptaan tab `LI_LUAR_LOG`, prompt lokasi iPhone/Android, ketepatan 100 m di parking, trigger 12 malam berbunyi.

## Flow

1. **Admin** → Pelajar → kad *LI Luar* → tick pelajar (tidak terhad kepada kelas tertentu; kelas `LI` disembunyikan). Pelajar dengan rekod terbuka tidak boleh di-untick.
2. **Pelajar** log masuk biasa → kad **Keluar L.I.**:
   - **DI ASRAMA** → isi *Tempat LI* → **Check Out (keluar asrama)** + selfie.
   - **DI LUAR** → **Sampai Tempat L.I.** + selfie, atau terus **Check In**.
   - **SAMPAI_LI** → **Check In (masuk asrama)** + selfie.
3. Setiap tindakan: foto ke Drive (`SELFIE_FOLDER_ID`, nama `LILUAR_<stage>_<id>_<ts>.jpg`), Telegram (best-effort, tidak menyekat pelajar), `AUDIT_LOG` (`LI_LUAR_KELUAR/SAMPAI/MASUK`).
4. **Warden/HEP/Admin** → kad pemantauan: siapa di luar, rekod terkini, 📍 link peta, baris merah *Lepas 12 malam*. Butang **Tutup** untuk pelajar lupa Check In (`DITUTUP_WARDEN`, audit `LI_LUAR_TUTUP_MANUAL`).
5. **Trigger harian ~00:05** (`liLuarMidnightCheck`) menghantar senarai pelajar masih di luar ke Telegram. Dipasang sekali melalui `installLiLuarMidnightTrigger`.

Hujung minggu pelajar boleh isi *Pulang Bermalam* seperti biasa. Modul ini tidak mengubah `OUTING_REQUESTS`, `submitRequest`, login atau kiraan penghuni asrama.

## GPS / geofence

| Tindakan | Syarat |
|---|---|
| Check Out, Check In | Mesti dalam **100 m** dari titik parking motor ITU `2.3838333, 102.0891111` |
| Sampai Tempat L.I. | Rekod koordinat sahaja, tiada had jarak |
| Semua | GPS wajib; ketepatan ≤ **100 m**, jika tidak pelajar diminta cuba lagi |

- Frontend: `getCurrentPosition` (`enableHighAccuracy`, timeout 25 s, `maximumAge 0`), semakan jarak awal, mesej panduan jika lokasi ditolak.
- Backend menyemak semula (haversine) — semakan frontend bukan authority.
- GPS hanya diminta bila pelajar LI Luar menekan butang modul; pelajar lain tidak terjejas.
- GPS boleh dipalsukan dengan app khusus; **selfie kekal bukti utama**, GPS lapisan tambahan.
- Ubah radius: `LI_LUAR_RADIUS_M` (`gas/Code.gs`) **dan** `RADIUS_M` (`assets/li-luar.js`), kemudian bump `?v=` dalam `index.html` dan deploy GAS versi baru.

## Data

Tab **`LI_LUAR_LOG`** (dalam spreadsheet production sedia ada, dicipta automatik):

`log_id, tarikh, student_id, no_matrik, nama, kelas, tempat_li, status, masa_keluar, selfie_keluar_id, masa_sampai_li, selfie_sampai_li_id, masa_masuk, selfie_masuk_id, ditutup_oleh, catatan, updated_at, lokasi_keluar, gps_keluar, lokasi_sampai_li, gps_sampai_li, lokasi_masuk, gps_masuk`

- `status`: `DI_LUAR`, `SAMPAI_LI`, `MASUK_ASRAMA`, `DITUTUP_WARDEN`.
- `lokasi_*`: `lat,lng` (6 titik perpuluhan). `gps_*`: ketepatan dan jarak dari ITU, cth. `±12 m, 35 m dari ITU`.
- Kolum `lokasi_*`/`gps_*` ditambah automatik (`ensureHeaders_`) pada rekod pertama.

Kolum baharu **`STUDENTS`**: `li_luar_aktif`, `li_luar_tempat` (ditambah bila Admin tick pelajar pertama).

Respons API kepada frontend tidak mendedahkan Drive file ID (`ada_selfie_*` boolean sahaja).

## API (`doPost` action)

| Action | Peranan |
|---|---|
| `getLiLuarStatus` | Pelajar (`student_id` + `no_matrik`) |
| `liLuarCheckOut`, `liLuarArrive`, `liLuarCheckIn` | Pelajar + selfie + `lat/lng/accuracy` |
| `getLiLuarMonitoring`, `closeLiLuarByWarden` | Warden/HEP atau Admin |
| `getLiLuarAdminStudents`, `setLiLuarStudent` | Admin |

## Fail

- `gas/Code.gs` — blok `LI_LUAR_*` di hujung fail + 8 baris router dalam `doPost`.
- `assets/li-luar.js` — modul berasingan; membalut `renderStudent`, `renderWarden`, `renderAdminStudentsV200` tanpa mengubah `assets/app.js`.
- `index.html` — `<script src="assets/li-luar.js?v=N">` selepas `app.js`.
