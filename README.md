# eOuting ITU

eOuting ITU merekod, meluluskan dan memantau pergerakan keluar masuk pelajar Institut Teknologi Unggas.

**Production: eOuting V3 di atas GAS/Google Sheets. Eksperimen Worker/D1 telah dihentikan.** Frontend aktif ialah [GitHub Pages eOuting](https://itumelaka.github.io/eouting/) daripada [itumelaka/eouting](https://github.com/itumelaka/eouting). Frontend eoutingV2 telah retired. Live pada 23 Disember 2026: frontend **v3.0.2** (cache `2.4.0-r44`), GAS **Version 30**. Awalan `2.4.0` pada nama cache ialah nama lama, bukan version aplikasi.

## v3.0.2 — 23 Disember 2026

Tetapan Pelajar (Admin): status jelas sebagai lencana dan kad ada petunjuk tekan. Frontend sahaja, cache r44. Butiran: [Changelog](docs/CHANGELOG.md).

## v3.0.1 — 23 Disember 2026

Sesi pelajar tersimpan dipulihkan tanpa menunggu senarai nama, jadi buka semula app lebih laju. Frontend sahaja, cache r43; GAS kekal Version 30. Butiran: [Changelog](docs/CHANGELOG.md).

## v3.0.0 — 23 Disember 2026

Satu backend sahaja (`eOuting ITU Production`); projek GAS lama dan staging ditutup. eSlot: HEP tentukan tugas hukuman setiap pelatih. Cara guna eOuting kekal sama. Butiran: [Changelog](docs/CHANGELOG.md).

## Milestone 23 Disember 2026 — v2.5.1 hingga v2.5.6

Kitaran penuh mohon → lulus/tolak → keluar → masuk telah diuji live dengan akaun ujian:

- **Pelajar:** Permintaan Khas dan kenderaan masuk ITU; plat Grab boleh diisi selepas diluluskan atau selepas keluar; sebab penolakan dipaparkan.
- **Warden/HEP:** keputusan kenderaan, pengesahan sebelum lulus, dan sebab wajib semasa menolak.
- **Guard:** senarai kenderaan dibenarkan masuk hari ini, carian no. plat dan plat Grab pada kad pelajar.
- **Ujian automatik:** 1024 PASS / 0 FAIL.

Status dan perkara yang belum disahkan: [Project Status](docs/PROJECT_STATUS.md).

## v2.5.6 — 23 Disember 2026

Semua makluman dipaparkan di tengah skrin. Cache r41, frontend sahaja.

## v2.5.5 — 23 Disember 2026

Grab tunggu di luar gate utama ITU. Pelajar boleh isi no. plat selepas diluluskan, **termasuk selepas Guard sahkan keluar**. GAS **Version 29**, cache r40. Butiran: [Changelog](docs/CHANGELOG.md).

## v2.5.4 — 23 Disember 2026

Sebab wajib diisi semasa Warden/HEP menolak dan dipaparkan kepada pelajar; versi pertama modul plat Grab. GAS **Version 28**, cache r39. Butiran: [Changelog](docs/CHANGELOG.md).

## v2.5.3 — 23 Disember 2026

Guard mendapat senarai **Kenderaan Dibenarkan Masuk Hari Ini** dan carian ikut no. plat. Cache r38, frontend sahaja. Butiran: [Changelog](docs/CHANGELOG.md).

## v2.5.2 — 23 Disember 2026

GAS production **Version 27**, cache r37. Pembetulan selepas ujian hujung ke hujung: borang **Cuti Semester** boleh dihantar semula, *Batal* pada catatan masuk Guard, loading Guard, pengesahan sebelum Warden lulus/tolak, angka 0 telefon waris, semakan masa dirancang keluar (AM/PM), tarikh pada kad pelajar dan Telegram Cuti Krismas, serta teks yang tidak nampak. Butiran dan NOT VERIFIED: [Changelog](docs/CHANGELOG.md) / [Project Status](docs/PROJECT_STATUS.md).

## v2.5.1 — 23 Disember 2026

**Permintaan Khas** dalam borang (termasuk kenderaan masuk ITU) dengan keputusan Warden dan paparan Guard, serta pembetulan tarikh/kiraan lewat. Cache r33, GAS **Version 25**. Butiran: [Changelog](docs/CHANGELOG.md).

## eSlot — 19 Disember 2026

Modul hukuman slot reban sebagai PWA berasingan ([eSlot](https://itumelaka.github.io/eslotitu/)) berkongsi GAS ini (tab `HUKUMAN_SLOT`, GAS **Version 24**). Hanya HEP/Admin tetapkan slot; Warden pantau sahaja. Pelatih slot disekat outing pada hujung minggu slot dan nama mereka keluar dalam pengumuman bergerak di page depan eOuting. Butiran: [eSlot](docs/ESLOT.md).

## Frontend r31 — 18 Disember 2026

Modul pelajar LI Luar kini menggunakan popup 3D besar di tengah skrin untuk keputusan berjaya/gagal serta loading semasa mendapatkan GPS dan menghantar selfie. `dialog.js?v=3`, `li-luar.js?v=7`, cache `eouting-cache-v2.4.0-r31`. Live GitHub Pages disahkan pada commit [adfa0ce](https://github.com/itumelaka/eouting/commit/adfa0ceff5efa70db6c813e4f196ea8d34323d00); 986/988 ujian lulus, dua known failures sahaja. Tiada perubahan GAS/Sheets. Panduan briefing pelajar dan had verification: [LI Luar](docs/LI_LUAR.md) / [Project Status](docs/PROJECT_STATUS.md).

## v2.5.0 — 15 Disember 2026

Tema seragam untuk semua page: biru gelap **#152E40** + hijau lime **#CEFF52** (`theme.css?v=3`, `glass.css?v=3`, cache r28). Frontend sahaja. Butiran: [Changelog](docs/CHANGELOG.md).

## v2.4.9 — 14 Disember 2026

GAS production **Version 20**, frontend **v2.4.9** (cache r26). Baharu: checkbox **Masa keluar** dalam Tetapan Outing; kad Warden/Guard tunjuk tarikh mohon, masa dirancang keluar dan dijangka pulang; popup 3D dalam app (`assets/dialog.js`); Admin **Tutup Rekod** → status terminal `DITUTUP_ADMIN` untuk pelajar yang tidak akan kembali (nyahaktifkan pelajar, jangan padam row); **pin lokasi peta** (OpenStreetMap + carian + GPS, link Google Maps) wajib untuk `LI_KELUAR_ASRAMA` sahaja. Butiran dan NOT VERIFIED: [Changelog](docs/CHANGELOG.md).

## Modul LI Luar — 11 Disember 2026

Modul baharu untuk pelajar ITU yang LI di luar tetapi tinggal di asrama ITU: Check Out / Sampai Tempat L.I. / Check In dengan selfie dan GPS (Check Out/In dalam 100 m dari parking motor ITU), Telegram setiap aktiviti, pemantauan Warden/HEP/Admin, trigger 12 malam. Data dalam tab `LI_LUAR_LOG`. Pelancaran asal GAS **Version 13** (11 Disember); frontend terkini `li-luar.js?v=7` (r31). Ujian dengan fon sebenar belum dibuat. Butiran: [LI Luar](docs/LI_LUAR.md).

## Checkpoint 4 Oktober 2026

- Production live sekitar **12:40 MYT: 424 request**, D1 snapshot **412**; shared **397**, production-only **27**, D1-only **15**. Shared exact **395**; satu perubahan lifecycle dan satu isu serialization `catatan`. Daripada **14 production KELUAR**, **13 missing D1** dan **1 pending D1**. Snapshot tidak dijamin current selepas semakan.
- Parity rehearsal sahaja: **34 profil** pada snapshot terdahulu; **34 metadata foto/32 rujukan**, **397 request pada 39 medan**, **3097 audit occurrences matched**. Ini bukan parity production terkini. Metadata foto tidak membuktikan akses/binari Drive.
- Mirror GAS **Version 6** menunjuk spreadsheet production dan update snapshot tanpa freshness guard; **tiada bukti stale overwrite berlaku**.
- `OPERATIONAL_MIRROR_ENABLED=false` deployed **staging sahaja**, Worker `8e835591-1d6d-4c48-bf0f-a6cb90d193b1`. Cron **13:05:26 MYT SKIPPED**, processed/succeeded/failed **0**. Direct gate local-tested, belum live mutation-tested.
- Queue **0 sebelum deploy**. Mutation D1 ketika disabled masih berjalan dan ID dikekalkan/enqueued; cron tidak memadam queue. **Jangan enable sebelum sasaran dan queue direconcile.** Gate ini tidak menyekat semua GAS/Telegram/photo actions.
- Gate implementation **focused 164/164 PASS**, bukan full suite. Diagnostic GAS sementara dibackup dan dibuang daripada source local; tiada GAS deploy dibuat.

Bukti lengkap, had verification dan gate terbuka: [Project Status](docs/PROJECT_STATUS.md). Fresh production pre-flight, lifecycle/roster invariants, classification tambahan staging, rollback rehearsal dan QA foto/flow masih wajib sebelum cutover.

## Architecture dan authority

```text
Production PWA -> GAS -> Google Sheets (authority)
                    -> private Google Drive -> Telegram + AUDIT_LOG
Localhost staging -> Worker -> D1 (flow yang telah dimigrasikan)
                            -> operational mirror DISABLED -> retry queue dikekalkan
Trusted photo     -> D1 metadata + PHOTO_OPERATIONS/CAS -> HMAC GAS QA adapter -> private Drive
```

Selepas cutover yang belum dibuat, D1 disasarkan menjadi authority operasi/metadata dan Sheets downstream mirror/reporting. Jangan gunakan staging sebagai writable master production kedua. Source/frontend kini mempunyai route Admin, roster, staff create/update/toggle, Guardian Contact, return-selfie dan trusted photo; ketersediaan route tidak membuktikan deployed/E2E parity. Fungsi hybrid yang berbaki boleh menggunakan GAS.

## Flow dan role

- Pelajar login dengan `student_id + no_matrik`, memohon, membatalkan pending/approved dengan sebab 5–500 aksara, melihat status/history sendiri dan menghantar selfie jika diwajibkan.
- Warden/HEP login nama + PIN, approve/reject dan mengendalikan fallback No-Guard. Guard mengesahkan keluar/masuk. Admin mengurus config/master data dan tidak memperoleh checkout authority.
- Lifecycle: `MENUNGGU_KELULUSAN -> DILULUSKAN_WARDEN -> KELUAR -> SELESAI`; rejected/cancelled terminal tidak menghalang permohonan baharu. Backend menguatkuasakan ownership, race/idempotency dan duplicate active request.
- No-Guard request Student hanya menulis `DEPARTURE_CONFIRMATION_REQUESTED`; Warden authenticated melakukan checkout akhir dengan audit `WARDEN_REMOTE_CHECKOUT`, tanpa memalsukan Guard. Gate No-Guard berasingan daripada gate mirror.
- `OUTING_TYPES` mengawal date/day/time window, departure restrictions, kelulusan dan selfie. Jenis standard dan custom menggunakan config; readiness dan backend validation mengatasi state browser.
- Urgency `NORMAL/DUE_SOON/LATE/CRITICAL/ACTION_REQUIRED`, approval priority dan lifecycle ialah dimensi berasingan. Guardian Contact memerlukan Warden authentication, eligibility recheck dan audit sebelum disclosure.
- Canonical LI UNISZA ialah `kelas=LI`, `institution_code=UNISZA`; non-LI institution kosong. Prefix ID migration-only; kumpulan login data-driven.
- Current Hostel Residents ialah derived active students tolak latest authoritative `KELUAR`, bukan bukti fizikal atau field presence kedua.

## Foto dan privasi

Foto profil dan selfie pulang menggunakan folder/lifecycle berasingan. Profile thumbnail batch dan full preview satu pelajar memerlukan authorization, menggunakan cache sesi, serta tidak mendedahkan Drive ID/URL/token. Return-selfie memerlukan ownership, `SELESAI` dan `masa_masuk`; status bukti berasingan daripada lifecycle.

Trusted D1 READ/UPLOAD/REMOVE, manual recovery termasuk real staging timeout, dan cleanup old-photo manual/retry telah mempunyai QA staging terhad. Independent Drive trash proof selepas REMOVE, duplicate trusted REMOVE E2E, cleanup audit-failure E2E dan changed-state recovery masih terbuka; automatic recovery/cleanup belum tersedia. Lihat [bukti foto](docs/PROJECT_STATUS.md#phase-6c--trusted-photo-migration--kemas-kini-28-september-2026).

Public monitoring hanya membawa `nama | kelas | jenis_permohonan | status | lewat | belum_masuk`. Direktori public tidak membawa no. matrik; roster nama minimum authenticated dan summary aggregate-only. Tiada fallback operational POST gagal kepada public data. API/imej sensitif network-only, tidak disimpan dalam PWA Cache Storage. Admin restore menggunakan sessionStorage tab, expiry absolute 12 jam dan backend revalidation; PIN tidak masuk localStorage/log.

## Local development dan validation

Mock UI terasing:

```powershell
python -m http.server 8080
```

Buka `http://localhost:8080/?mock=1`. Tanpa mock, localhost boleh menghubungi staging/hybrid remote; static server sahaja tidak mengasingkan database atau Telegram. Gunakan [Local QA](docs/LOCAL_DEV.md) untuk focused tests dan senario selamat.

```powershell
node --test tests/*.test.js
node --check assets/app.js
node --check service-worker.js
Get-Content gas/Code.gs -Raw -Encoding utf8 | node --check -
git diff --check
```

Full suite pada 18 Disember 2026: **986 PASS / 2 known FAIL**; bukan clean pass. Rujuk [Project Status](docs/PROJECT_STATUS.md) untuk nama ujian dan had verification. Full **744/744** ialah close-out **27 Ogos**; focused **164/164** ialah implementation gate **4 Oktober**. Dokumentasi ini tidak mengarahkan deploy atau migration.

## Dokumentasi projek

| Dokumen | Tujuan |
|---|---|
| [Project Status](docs/PROJECT_STATUS.md) | Checkpoint, bukti dan had verification |
| [TODO](docs/TODO.md) | Gate cutover dan future enhancements |
| [Architecture](docs/ARCHITECTURE.md) | Authority, komponen dan API boundaries |
| [Database](docs/DATABASE.md) | Schema, mapping dan reconciliation |
| [Flow](docs/FLOW.md) | Lifecycle dan role flow |
| [eSlot](docs/ESLOT.md) | Hukuman slot reban: PWA eSlot, sekatan outing, ticker |
| [LI Luar](docs/LI_LUAR.md) | Modul pelajar LI di luar yang tinggal di asrama (selfie + GPS) |
| [Deployment](docs/DEPLOYMENT.md) | Runbook deployment/rollback |
| [Release Checklist](RELEASE_CHECKLIST.md) | Go/No-Go gates |
| [Local Development](docs/LOCAL_DEV.md) | Mock, tests dan QA |
| [GAS Setup](docs/GAS_SETUP.md) | Source/manifest/helper GAS |
| [Security](docs/SECURITY.md) | Authentication, privacy dan mirror risks |
| [Changelog](docs/CHANGELOG.md) | Sejarah bertarikh; bukan status runtime semasa |
