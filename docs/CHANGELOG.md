# Changelog

Setiap entri ialah checkpoint **pada tarikh tersebut**, termasuk version, counts, branch dan hasil suite; bukan pengesahan runtime semasa. [Project Status](PROJECT_STATUS.md) memegang status 4 Oktober; release lama tidak perlu diulang sebagai migration/QA aktif.

## 2026-12-23 — v3.0.2: kad pelajar Admin lebih jelas (cache r43 → r44; frontend sahaja)

- Tetapan Pelajar: status dipaparkan sebagai lencana berwarna (hijau = Aktif, kelabu = Tidak Aktif), bukan seperti butang.
- Setiap kad ada petunjuk *Tekan untuk tindakan* / *Tutup*. Butang Edit, Buang Foto, Aktifkan dan Nyahaktif tidak berubah.
- GAS kekal Version 30; Sheet tidak disentuh.
- Turut direkodkan untuk v3.0.1: pemulihan sesi pelajar diuji live di Chrome dengan akaun ujian; rekod diminta serentak dengan senarai nama (3.2–10.1 saat bergantung pada GAS). Akaun ujian dinyahaktifkan semula.

## 2026-12-23 — v3.0.1: sesi pelajar dipulihkan lebih cepat (cache r42 → r43; frontend sahaja)

- Apabila app dibuka semula dengan sesi pelajar tersimpan, rekod pelajar diambil terus tanpa menunggu senarai nama log masuk. Senarai nama tetap dimuat serentak.
- Warden, Guard, Admin dan log masuk baharu tidak berubah. GAS kekal Version 30; Sheet tidak disentuh.
- Ujian mock (setiap bacaan dilambatkan 2 saat): pemulihan sesi pelajar 4.4 → 2.4 saat.
- NOT VERIFIED: masa sebenar pada fon dengan data Google sebenar.

## 2026-12-23 — v3.0.0: eOuting V3, satu backend sahaja; tugas eSlot ditentukan HEP (cache r41 → r42; GAS Version 30)

- **Nama V3** kini merujuk kepada production semasa (GitHub Pages → GAS → Google Sheets). Eksperimen Worker/D1 yang dahulu dirujuk sebagai "V3" telah **dihentikan**; kodnya kekal dalam `proxy/` sebagai sejarah.
- Projek GAS lama (Legacy, BETA, Untitled, Staging Photo Adapter QA, STAGING HtmlService) ditutup. Hanya `eOuting ITU Production` kekal.
- Trigger lima minit `scanReturnOperationalNotifications_` dipindahkan daripada projek Legacy ke Production melalui `installReturnNotificationTrigger()`.
- **eSlot:** HEP/Admin menentukan tugas hukuman bagi setiap pelatih (`tugas`, `tugas_pelatih`) dan boleh menukarnya (`TUKAR_TUGAS`) sebelum pelatih mula bertugas. Kolum baharu `tugas` ditambah di hujung tab `HUKUMAN_SLOT`; kosong = bertugas di reban. Tugas selain reban: lapor diri dalam 1 km dari Unit Biosekuriti, tiada nombor reban. Warden kekal pantau sahaja.
- Aliran outing, login dan paparan eOuting tidak berubah. Ujian automatik 1035 PASS / 0 FAIL.
- NOT VERIFIED: flow eSlot pada fon sebenar, Telegram lewat balik sebenar daripada Production.

## 2026-12-23 — v2.5.6: makluman di tengah skrin (cache r40 → r41)

- Kotak makluman (berjaya, ralat, versi baharu) dipindahkan ke tengah skrin; sebelum ini di atas pada PC dan di bawah pada fon. CSS sahaja, GAS kekal Version 29.
- QA live v2.5.4–v2.5.6 dengan akaun ujian (PASS): sebab tolak wajib, kad penolakan pelajar, Grab tanpa plat, lulus, keluar, plat diisi selepas keluar, plat pada kad/carian Guard, *Batal* catatan masuk, sahkan masuk. Rekod ujian dikosongkan dan akaun ujian dinyahaktifkan. NOT VERIFIED: Tukar Plat Grab, fon sebenar, Grab sebenar.

## 2026-12-23 — v2.5.5: Grab tunggu di luar gate utama; plat boleh diisi selepas keluar (cache r39 → r40; GAS Version 29)

- Pembetulan peraturan v2.5.4: Grab / e-hailing **tidak masuk kawasan ITU**. Pilihan *Kenderaan perlu masuk* disembunyikan untuk Grab, GAS sentiasa mengosongkan `kenderaan_masuk` untuk Grab, dan Grab tidak muncul dalam *Kenderaan Dibenarkan Masuk Hari Ini*.
- **Isi/Tukar Plat Grab** tersedia untuk semua permohonan Grab yang berstatus `DILULUSKAN_WARDEN` atau `KELUAR`, tanpa kelulusan kenderaan. Tamat apabila pelajar disahkan pulang.
- Guard: plat Grab (atau "GRAB – plat belum diisi") dipaparkan pada kad pelajar, dengan nota "Tunggu di luar gate utama ITU". Sahkan Keluar tidak disekat.

## 2026-12-23 — v2.5.4: Grab / e-hailing — plat menyusul; sebab penolakan (cache r38 → r39; GAS Version 28)

- Borang: *Kenderaan perlu masuk kawasan ITU* dengan jenis **Grab / e-hailing** tidak lagi mewajibkan no. plat (borang + GAS). Jenis lain kekal wajib.
- Selepas Warden/HEP benarkan kenderaan, pelajar mendapat butang **Isi Plat Grab** / **Tukar Plat Grab** pada Status Semasa sehingga disahkan keluar.
- Action GAS baharu `updateRideHailingPlate`: pelajar pemilik sahaja; perlu `DILULUSKAN_WARDEN` + Grab + `kenderaan_masuk=Ya` + `permintaan_status=DIBENARKAN`. Audit `UPDATE_RIDE_HAILING_PLATE` (sebelum/selepas) dan Telegram.
- Guard: "GRAB – plat belum diisi" (kuning) sehingga plat dihantar, kemudian plat dipaparkan seperti kenderaan lain. Sahkan Keluar tidak disekat jika plat kosong.
- Warden/HEP: *Tolak* membuka popup sebab yang wajib diisi (5–300 aksara); *Batal* tidak menolak. Disimpan dalam `catatan`, audit dan Telegram ("Sebab Ditolak").
- Pelajar: penolakan terbaharu kini dipaparkan sebagai kad *Permohonan Ditolak* dengan sebab. Sebelum ini hanya "Tiada permohonan aktif".
- Tiada kolum baharu; plat disimpan dalam `butiran_kenderaan`.
- Ujian: `ride-hailing-plate-v254.test.js`. NOT VERIFIED: Grab sebenar, fon sebenar.

## 2026-12-23 — v2.5.3: Guard — Kenderaan Dibenarkan Masuk Hari Ini (cache r37 → r38)

- Seksyen baharu di atas senarai Guard: no. plat besar, nama/kelas, tarikh, masa dirancang keluar dan sebab. Hanya `kenderaan_masuk=Ya` + `permintaan_status=DIBENARKAN` dengan **tarikh keluar hari ini** (diluluskan atau sedang keluar). Yang telah keluar ditanda dan turun ke bawah.
- Carian Guard kini menerima no. plat (jarak/sengkang diabaikan) untuk semua senarai Guard.
- Kotak kenderaan/permintaan khas pada semua kad memaparkan "Untuk tarikh".
- Frontend sahaja; tiada perubahan GAS atau Sheets. Senarai ikut auto refresh Guard sedia ada (30 saat).
- Had: hari pelajar pulang tidak disenaraikan; keputusan Warden masih nampak pada kad pelajar.
- Ujian: `guard-vehicles-v253.test.js`. NOT VERIFIED: paparan live dengan kenderaan sebenar, fon Guard.

## 2026-12-23 — v2.5.2: Pembetulan flow selepas ujian hujung ke hujung (cache r34 → r37; GAS Version 26 → 27)

- Guard: *Batal* pada popup Catatan Masuk kini benar-benar membatalkan; sebelum ini pelajar tetap disahkan masuk.
- Guard: loading dipaparkan semasa Sahkan Keluar/Masuk dan kad dikemas kini sebaik GAS menjawab.
- Warden: popup pengesahan sebelum Luluskan/Tolak (termasuk keputusan kenderaan).
- Telefon waris: 0 di depan dikekalkan dalam Sheet; rekod lama dipulihkan semasa paparan, Telegram dan pautan panggilan.
- Masa dirancang keluar yang lebih awal daripada had jenis outing, atau sudah berlalu lebih 15 minit, ditolak (borang + GAS).
- Kad pelajar memaparkan tarikh keluar, masa dirancang keluar dan jangkaan pulang.
- Lencana Selesai (pelajar/Warden) dan Kecemasan (Warden): teks kini nampak; butang *Muat Semula* pada notis Versi Baru Tersedia juga (`theme.css?v=7`).
- Telegram: jenis custom (cth Cuti Krismas) kini memaparkan tarikh keluar, tarikh/masa pulang dan waris (GAS Version 27).
- Commit: `1370670`, `e7723a9`, `5306332` dan commit dokumentasi/r37 selepasnya.
- Ujian: `flow-fixes-v252.test.js`; full suite 1006 PASS / 2 known FAIL (sama seperti r31).
- PASS (live, akaun ujian): mohon, lulus dengan/tanpa kenderaan, sekatan sebelum masa keluar, Sahkan Keluar, Sahkan Masuk, batal oleh pelajar, penolakan 5:00 pagi, telefon waris `0…`; Telegram mohon/batal/masuk disahkan pengguna.
- NOT VERIFIED: *Batal* catatan masuk, loading Guard dan popup pengesahan Warden selepas pembetulan (ujian kod sahaja); Sahkan Keluar/Masuk Cuti Krismas; mesej Telegram Krismas format baharu; selfie pulang; fon sebenar.

## 2026-12-23 — Pembetulan borang Cuti Semester (cache r33 → r34)

- Punca: Cuti Semester menggunakan laluan hantar berasingan (`buildSemesterPayloadV160`) yang tidak menghantar `masa_keluar_dirancang`, `permintaan_khas` dan `kenderaan_masuk`. GAS menolak permohonan dengan "Masa dirancang keluar diperlukan." walaupun borang lengkap.
- Ketiga-tiga medan kini dihantar; semakan tujuan dan no. plat Permintaan Khas turut dijalankan. Tiada perubahan GAS atau Sheets.
- Ujian: `semester-payload-v252.test.js`. PASS: permohonan Cuti Semester live selepas deploy (akaun ujian, kemudian pelajar sebenar melalui Telegram, 23 Dis).

## 2026-12-23 — v2.5.1: Permintaan Khas + pembetulan tarikh/lewat (cache r32 → r33)

**Status: frontend dalam `main`; `gas/Code.gs` dideploy ke production sebagai GAS Version 25 pada 23 Dis 2026, 8:10 pagi (deployment sedia ada, URL kekal).**

- **Permintaan Khas** (menggantikan WhatsApp): borang ada teks bebas (maks 300) dan kotak *Kenderaan perlu masuk kawasan ITU* (wajib tujuan + no. plat). Warden pilih *Luluskan + Kenderaan Masuk/Permintaan*, *Luluskan Outing Sahaja* atau *Tolak*. Keputusan dan no. plat dipaparkan pada kad Guard, kad pelajar dan Telegram. Kolum baharu `permintaan_khas`, `kenderaan_masuk`, `permintaan_status` (dicipta automatik semasa permohonan pertama).
- Borang Permintaan Khas tersembunyi sehingga GAS menghantar `special_request_enabled`, supaya frontend baharu selamat dengan GAS lama.
- Lewat palsu: jenis custom tanpa tarikh balik (cth `KHAS`, `CUTI_KRISMAS`) direkod `lewat=Ya` setiap kali; kini kosong. Jenis custom yang ada tarikh tetapi tiada masa (cth `KLINIK`) guna had 10:00 malam. Rekod lama tidak diubah.
- "Masa keluar telah tiba" sehari awal: tarikh Sheets (ISO UTC) kini ditukar ke tarikh Malaysia.
- "Belum Masuk" selepas 10 malam hari pertama untuk cuti berbilang hari: kini ikut tarikh balik sebenar.
- Tarikh keluar yang telah berlalu ditolak (borang + GAS). Admin diberi amaran jika jenis outing tiada *Tarikh balik* dan bukan *Pulang hari sama*.
- Cache rekod harian GAS tidak pernah aktif kerana lajur tanpa tajuk dalam `OUTING_REQUESTS`; lajur itu kini diabaikan.
- Ujian: `special-request-v251.test.js`. NOT VERIFIED: permohonan sebenar, Telegram, fon sebenar.

## 2026-12-19 — Guard: butang Sahkan Masuk nampak kosong (cache r31 → r32)

- Punca: `theme.css` (tema Navy + Lime) memberi butang `.in-button` di dashboard Guard latar #152E40 **dan** teks #152E40, jadi butang Sahkan Masuk kelihatan seperti bar gelap kosong.
- `theme.css?v=4`: blok pembetulan di hujung fail — teks putih atas butang Sahkan Masuk (Guard), butang tindakan pelajar (`#pelajar .action-button`) dan kad keutamaan Warden `warden-urgency-action-required`, yang mempunyai isu sama. Butang Sahkan Keluar dan logik tidak berubah.
- `index.html`, `service-worker.js`: cache r31 → r32; ujian rujukan cache dikemas kini. Tiada fail GAS, Sheets atau deployment GAS disentuh.
- PASS: computed style butang Sahkan Masuk = latar rgb(21,46,64), teks putih (render tempatan Chrome); full suite 986/988 (2 known failures sama seperti sebelum ini).
- NOT VERIFIED: paparan live Guard/Warden selepas deploy dengan data sebenar.

## 2026-12-19 — eSlot: hukuman slot reban (GAS Version 21 → 24)

- PWA baharu eSlot ([itumelaka/eslotitu](https://github.com/itumelaka/eslotitu)) berkongsi backend ini; tab `HUKUMAN_SLOT`. Butiran: [eSlot](ESLOT.md).
- GAS: blok `eSLOT — HUKUMAN SLOT`; v21 asas, v22 ticker awam, v24 Warden view-only (hanya HEP/Admin tetapkan). `submitRequest` menyekat outing pada hujung minggu slot.
- Frontend: `assets/hukuman-slot.js` (PR #19, #23, #24, #25): tag nama, banner, sekat jenis outing, ticker "SLOT MINGGU INI".
- PASS: ticker live dengan slot sebenar. NOT VERIFIED: lapor diri pelatih di fon sebenar, Telegram gambar.

## 2026-12-18 — LI Luar: popup besar, loading GPS/selfie (cache r31)

- Patch yang dibekalkan pemilik projek diterapkan pada base `110a7b0` (Merge PR #18), 19 fail sahaja; release commit remote [adfa0ce](https://github.com/itumelaka/eouting/commit/adfa0ceff5efa70db6c813e4f196ea8d34323d00). Git tree remote disahkan sepadan tepat dengan tree commit tempatan yang diuji; penghantaran melalui sambungan GitHub tanpa force push kerana terminal tiada credentials.
- `dialog.js?v=3`: `window.ituAlert()` untuk popup 3D satu butang, `window.ituLoading.show/update/hide()` untuk loading tengah skrin dengan tema Navy #152E40 + Lime #CEFF52.
- `li-luar.js?v=7`: selepas pelajar ambil selfie, loading semasa mendapatkan GPS dan menghantar selfie/lokasi. Popup kejayaan dengan OK; kegagalan dengan Faham. Toast Warden/Admin kekal. Geofence 100 m dan API asal tidak berubah.
- `index.html`, `service-worker.js`: r30 → r31; ujian rujukan cache dikemas kini. Tiada fail GAS, Sheets atau deployment GAS disentuh.
- PASS: kedua-dua syntax check, full suite 986/988 (2 known failures sahaja); live URL biasa mengandungi kedua-dua versi JS dan cache `eouting-cache-v2.4.0-r31`; hash kedua-dua JS live sepadan dengan fail yang diuji.
- NOT VERIFIED: flow sebenar pada telefon, GPS/selfie E2E dan Telegram. Nama ujian gagal serta had bukti di [Project Status](PROJECT_STATUS.md).
- Panduan briefing pelajar: infografik A1 landscape (841 × 594 mm), empat langkah, QR portal; salinan PDF/PNG disediakan kepada pemilik projek secara berasingan. Rujuk [LI Luar](LI_LUAR.md) untuk manual teks. QR belum diuji dengan kamera telefon sebenar.

## 2026-12-15 — Peta pin lokasi: scroll & satelit (cache r29 → r30)

- r30: butang pilihan Peta/Satelit dikecilkan (gaya input global sebelum ini membesarkan radio dan menutup tepi peta). Live disahkan: 24/24 tile satelit Esri dimuat di Chrome PC.

- `lokasi-pin.js?v=2`: scroll tetikus atas peta kini scroll page (tiada zoom roda); di fon satu jari = scroll page (seret peta dimatikan), zoom guna butang +/− atau cubit; ketik masih letak pin. Butang **Peta / Satelit** (Esri World Imagery + label tempat, percuma tanpa API key).
- QA tempatan (Playwright + Leaflet setempat): roda atas peta scroll page 300px tanpa ubah peta; tukar Satelit berfungsi; mod fon `dragging` off, `touch-action: pan-x pan-y`. NOT VERIFIED: imej satelit sebenar dimuat di live (hos tile disekat dalam workspace), rasa sentuhan di fon sebenar.

## 2026-12-15 — v2.5.0: tema Navy + Lime untuk semua page

Arahan pengguna 14 Dis (kebenaran penuh, dijalankan 15 Dis 02:50). Frontend sahaja; tiada perubahan GAS/sheet.

- Palet baharu: biru gelap **#152E40** + hijau lime **#CEFF52**. Page depan (`glass.css?v=3`) kini latar navy berkaca dengan aksen lime (butang Masuk & pil kohort lime, teks navy). Page dalam (`theme.css?v=3`) kekal permukaan cerah (#EEF2F4) untuk kad/borang, teks navy, tab aktif navy dengan garis lime, butang utama lime, jalur lime di session bar.
- Punca isu putih-atas-putih dibaiki pada akar: `theme.css` `:root` tidak lagi set `--deep-navy/--navy/--primary` kepada `#ffffff` (kini `#152e40`; `--success:#1f6b49`). Warna status kekal (merah Lewat/Tolak, kuning Menunggu, hijau Sudah Pulang). Badge Pulang Bermalam: navy + teks lime.
- Popup 3D (`dialog.js?v=2`): ikon navy, butang OK lime teks navy; popup merah tidak berubah.
- Versi paparan **v2.5.0**, cache **r28**.
- QA: imbasan Playwright mock semua tab (page depan, Pelajar, Warden, Guard, Dashboard, Admin) dua arah (cerah-atas-cerah & gelap-atas-gelap): **0** isu. Tests 985/988 (3 kegagalan sedia ada). NOT VERIFIED: rupa di fon/iPad sebenar dan data live.

## 2026-12-14 — v2.4.9: masa keluar, kad Warden, popup 3D, Tutup Rekod, pin peta LI

Arahan pengguna: deploy terus ke live. GAS production Version 17 → **18 → 19 → 20** (deployment sedia ada, Description diisi); kod editor disahkan sama dengan repo sebelum setiap penggantian. Frontend PR #9–#12 di-merge ke `main`; cache `r22` → `r26`; versi paparan `v2.4.0` → **`v2.4.9`**.

- **PR #9 / GAS v18** — Tetapan Outing: checkbox baharu **Masa keluar** (`OUTING_TYPES.require_departure_time`, kosong = false). Bila ditanda, pelajar wajib isi **Masa Dirancang Keluar** (`OUTING_REQUESTS.masa_keluar_dirancang`, HH:mm). Kad Warden/Guard: Mohon/Lulus/Keluar/Masuk tunjuk tarikh + masa, baris Masa Dirancang Keluar dan Dijangka Pulang. Telegram ada baris Masa Dirancang Keluar. Pemantauan Semasa: nama pelajar dan nombor Penghuni Semasa tidak lagi putih atas putih (`glass.css?v=2`).
- **PR #10** — `assets/dialog.js`: popup 3D dalam app (`ituConfirm`/`ituPrompt`) ganti `window.confirm/prompt` untuk Admin, Guard Keluar/Masuk dan LI Luar; fallback ke dialog pelayar. Guard semak lock semula selepas popup (elak double submit). Frontend sahaja.
- **PR #11 / GAS v19** — Admin **Tutup Rekod**: action `closeRequestByAdmin` (Admin sahaja, hanya status `KELUAR`, sebab 5–300 aksara) → status terminal baharu **`DITUTUP_ADMIN`** (bukan `SELESAI`). Kolum `sebab_tutup_admin`, `masa_tutup_admin`, `ditutup_oleh`; `lewat` dikira semasa tutup; audit `ADMIN_CLOSE_REQUEST`. Untuk pelajar yang tidak akan kembali (dibuang / tarik diri); pelajar juga perlu dinyahaktifkan melalui Admin. Jangan padam row/nama di Sheet.
- **PR #12 / GAS v20** — **Pin lokasi peta** untuk `LI_KELUAR_ASRAMA` sahaja (`assets/lokasi-pin.js`): peta OpenStreetMap + carian Nominatim + butang GPS (percuma, tiada API key). Pin wajib (frontend + backend), disimpan `lokasi_lat`/`lokasi_lng` (6 titik perpuluhan). Kad Warden/Guard dan Telegram ada link Google Maps. Public monitoring tidak membawa koordinat.
- Tests: 984/987 pada akhir sesi; 3 kegagalan sedia ada sebelum perubahan (r20 commit `fb54c5e` tiada dalam shallow clone, dua semakan regex sumber). Ujian baharu: `admin-close-request-v247`, `location-pin-v248`.
- PASS live: page `v2.4.9`, endpoint GAS v19/v20 menjawab, carian peta + pin + GPS diuji pengguna di Chrome PC. NOT VERIFIED: permohonan sebenar dengan pin/masa keluar, kad Warden & Telegram dengan data sebenar, Tutup Rekod pada rekod sebenar, popup di flow Guard/LI Luar di fon.
- **PR #14 (frontend, cache r27)** — Link 📍 Buka di Google Maps juga dipaparkan di Admin → Pemantauan (kad) dan Admin → Rekod Master (Lihat Butiran). Kad Guard sengaja tidak memaparkan pin (arahan pengguna). Tiada perubahan GAS.
- **PR #15 (frontend, `theme.css?v=2`)** — Dashboard Hari Ini: label kad rekod (Jenis Permohonan:, Lokasi:, dll) putih atas putih sejak tema hijau 8 Dis (`--deep-navy:#fff` dalam `theme.css`). Kini gelap. Imbasan mock semua tab: Dashboard 12 → 0; Pelajar/Warden/Admin bersih.
- Isu diketahui: scroll tetikus/jari di atas peta menggerakkan peta, bukan page (belum dibaiki).

## 2026-12-12 — LI Luar: langkah Android dalam mesej lokasi ditolak

- Mesej ralat bila akses lokasi ditolak kini ada langkah Android (Chrome: kebenaran Lokasi + Gunakan lokasi tepat) di sebelah langkah iPhone. Teks sahaja; logik GPS, radius 100 m, had ketepatan, Telegram, trigger dan GAS tidak berubah.
- Frontend `li-luar.js?v=5` (GitHub Pages, `main`). Tiada deploy GAS. Arahan pengguna: push terus ke live.

## 2026-12-11 — Modul LI Luar + GPS geofence (production)

- Modul baharu untuk pelajar ITU LI di luar yang masih tinggal di asrama: Admin tick pelajar; pelajar Check Out / Sampai Tempat L.I. / Check In dengan selfie; Telegram setiap aktiviti; kad pemantauan Warden/HEP/Admin dengan tutup manual dan tanda *Lepas 12 malam*; trigger harian `liLuarMidnightCheck` dipasang. Tab baharu `LI_LUAR_LOG`, kolum `STUDENTS.li_luar_aktif/li_luar_tempat`.
- GPS: Check Out/Check In dalam radius parking motor ITU (80 m pada Version 12, **100 m pada Version 13**); Sampai L.I. rekod koordinat sahaja; ketepatan maks 100 m; link Google Maps di Telegram dan pemantauan. Semakan frontend + backend.
- Jenis outing `LI_KELUAR_ASRAMA` dicipta melalui Admin untuk pelajar LI yang tidak tinggal di asrama. `OUTING_LI` (pelajar institusi lain LI di ITU) tidak diubah.
- Commit `f047fa8`, `b7a4b25`, `f380df6`, `70a12b7`. GAS production Version 11 → 12 → 13; kod live disahkan sepadan dengan repo sebelum setiap penggantian. Arahan pengguna: deploy terus ke live tanpa QA berasingan.
- Belum disahkan: flow pelajar sebenar dengan fon (selfie, Telegram, `LI_LUAR_LOG`, prompt lokasi, ketepatan di parking), trigger 12 malam berbunyi. Rujuk [LI Luar](LI_LUAR.md).

## 2026-10-04 — reconciliation, live gap dan mirror staging disabled

- Source audit docs bermula pada main/HEAD dan origin/main `1e46eb3` (`fix: disable staging operational mirror to production Sheets`); reconciliation dokumentasi terdahulu `cbb4015`. Ini bukan rekod commit baharu audit dokumentasi ini.
- Production kekal GAS/Sheets, tiada cutover. Rehearsal local matched: profil 34/34 daripada snapshot terdahulu (belum refreshed 4 Oktober); metadata foto 34/34 dan 32/32 refs; request 397/397 pada 39 mapping fields; audit 3097/3097 occurrences melalui ordinal case-sensitive multiset. Foto metadata bukan akses/binari Drive verification.
- Tambahan staging rehearsal: 3 pelajar, 1 photo ref, 15 request dan 117 audit occurrences; staging request 412/audit3214. Missing/mismatch request/duplicate ID 0, foto tiada duplicate/placeholder/incomplete pair, audit missing/duplicate keys/schema violations 0. Tambahan belum classified untuk cutover.
- Lima tujuan mismatch eksport awal ialah encoding output PowerShell; UTF-8 reexport membuktikan U+00B2 dan 5/5 matched tanpa database fix.
- Comparison live sekitar **12:40 MYT**: production **424**, D1 snapshot **412**, shared **397**, production-only **27**, D1-only **15**; shared exact **395**, satu lifecycle mismatch dan satu serialization catatan (numeric raw sama, display TIME Sheets vs string D1). Daripada **14 production KELUAR**, **13 missing D1**, **1 pending D1**. Snapshot terikat waktu semakan; rehearsal PASS bukan parity production terkini.
- GAS operational mirror deployed **Version 6** confirmed menuju spreadsheet production, snapshot update tanpa freshness guard; **tiada bukti stale overwrite berlaku**. Ia berasingan daripada projek photo adapter QA Version 6.
- Queue sebelum deploy **0**. Gate `OPERATIONAL_MIRROR_ENABLED=false` deployed **staging sahaja**, Worker `8e835591-1d6d-4c48-bf0f-a6cb90d193b1`. Cron **13:05:26 MYT** log `OUTING_REQUEST_MIRROR_RECONCILIATION_SKIPPED`, processed/succeeded/failed **0**. Direct gate local-tested, belum live mutation-tested.
- Disabled mutation utama D1 masih commit dan enqueue/retain ID; reconciliation tidak read/delete queue atau mark success. Jangan enable sebelum target/queue reconciled; rollback revision lama tanpa gate boleh re-enable mirror.
- Implementation validation **focused 164/164 PASS**, syntax/diff-check PASS; bukan full suite. Diagnostic GAS sementara dibackup/dibuang source local tanpa GAS deploy. Production GAS/Sheets tidak dimutasi sesi ini; tiada sync/import/cutover.
- Audit semua 12 Markdown first-party menyelaraskan status/runbook/TODO, membuang checklist beta obsolete dan repeat histories, membetulkan claim Admin route tiada serta baseline suite/version seolah-olah current. Kod/config/test/snapshot/SQL tidak termasuk perubahan dokumentasi ini.

## 2026-09-28 — trusted photo manual recovery, cleanup dan real timeout

- `16ea4f0` trusted REMOVE, `a6a9a7a` manual recovery, `dc6c9de` old-photo cleanup dan `70e5642` real timeout verification ialah checkpoint source/history. Trusted READ/UPLOAD/REMOVE menggunakan real D1 metadata, HMAC adapter, PHOTO_OPERATIONS journal/CAS dan private Drive; production tetap GAS/Sheets.
- Staging photo adapter QA Version 5: trusted READ thumbnail/full verified. Satu REMOVE UI Admin: D1 photo pair kosong, journal COMPLETED/attempt1/old metadata matched dan audit; raw HTTP200 tidak ditangkap, independent isTrashed dan duplicate REMOVE E2E masih terbuka.
- Photo QA Version 6: inspection negative guards/sanitization, synthetic REMOVE recovery/retry, synthetic UPLOAD fail-closed DRIVE_FILE_NOT_FOUND, real UPLOAD expected-new tanpa CAS kedua, expected-old dengan CAS, dan RECONCILE_REQUIRED expected-new recovery verified. Fault injection manual terhad, bukan proof semua crash paths; audit correlation request_id=operation_id dan attempts1 dikekalkan.
- Real timeout selepas Drive create: Worker PENDING/UPSTREAM_OUTCOME_UNKNOWN/EXPECTED_OLD/no audit; manual recovery menjadi COMPLETED, attempts1, error cleared dan tepat satu audit. QA-only timeout hook dikeluarkan selepas verification.
- Photo QA Version 7/Worker `2d87c662-f04c-4217-979c-96a7bd88de52`: manual old-photo cleanup TRASHED/retry ALREADY_TRASHED verified, tepat satu audit, journal/foto baharu unchanged. Audit-failure selepas trash E2E dan changed-state quarantine recovery belum verified; automatic recovery/cleanup belum tersedia.
- Historical local validation: recovery10/10, recovery+adapter25/25, Worker108/108, full951/951; cleanup focused141/141/full959/959. Ini hasil checkpoint, bukan current suite runs. Butiran kes dan had bukti disimpan dalam [Project Status](PROJECT_STATUS.md#phase-6c--trusted-photo-migration--kemas-kini-28-september-2026).

## 2026-09-25 hingga 27 — canonical LI UNISZA dan sumber rehearsal

- `f0b4eaf` (25 September) canonical assignment dan `0e3dcbb` (27 September) runtime canonical grouping. LI UNISZA menggunakan kelas LI/institution UNISZA, key GROUP:LI:UNISZA; non-LI institution kosong, prefix ID migration-only. Legacy key GROUP:UNISZA:UNISZA dalam checkpoint 22 September di bawah ialah sejarah, bukan kontrak current.
- Snapshot September mempunyai 34 pelajar/32 photo refs dan **371 request**. CSV sumber rehearsal Oktober ialah **397 request**; live 424 pada 4 Oktober bukan count snapshot September/Oktober rehearsal. Pembetulan staging bukan production migration.
- Insiden lifecycle LI terdahulu belum dibuktikan puncanya; jangan mengaitkan kategori dengan status atau mirror overwrite tanpa bukti. Masih perlu invariant dan fresh-source reconciliation.

## 2026-09-23 — checkpoint Admin D1 createStaff

- Checkpoint source ketika itu `98f2d11` dan perubahan createStaff belum committed pada waktu QA; deployment staging `20a462a5-3fbb-438f-8ed7-3827de6e63b2`, bukan keadaan Git semasa.
- WARDENS staging ditambah nullable TEXT email/no_tel/catatan, existing rows6 kekal. Manual API QA createStaff lulus persistence/audit, duplicate ID/nama, invalid role/PIN/status dan required PIN; response tidak membawa PIN.
- updateStaff/toggleStaffStatus belum routed pada checkpoint ini, tetapi **kini wujud dalam source Worker/frontend**. Historical createStaff QA tidak membuktikan route lain deployed/E2E; Admin roster/auth/Guardian/return-selfie source tersedia kini tidak menutup parity.

## 2026-09-22 — V3 staging: dynamic student groups dan D1 hostel roster

### Milestone No-Guard dan async mirror terdahulu (kini operational mirror disabled)

- Tag v3-no-guard-staging-qa: Student requestDepartureConfirmation/audit dedup/Telegram, Warden pending queue/confirmWardenRemoteCheckout, transition approved -> KELUAR dengan guard_keluar_by kosong, WARDEN_REMOTE_CHECKOUT dan completion Telegram/idempotency serta UI Student verified staging. Commits 22833e2/d6cee79 mengekalkan guidance/context; bukan QA direct disabled gate 4 Oktober.
- Tag v3-async-mirror-qa: enam mutation utama D1 menggunakan background mirror selepas commit, durable retry/reconciliation setiap lima minit. QA scheduler orphan row sementara lulus dan queue kembali kosong pada checkpoint September. Bukan current queue count dan bukan kebenaran replay ke production kini.

### Checkpoint grouping/roster

- Checkpoint: `e30a0fb feat: add D1 hostel roster parity and dynamic student groups`, branch `wip/eouting_v3_recovery_20260921`. Branch sudah pushed dan working tree bersih pada checkpoint sebelum kemas kini dokumentasi ini; butiran dalam [Project Status](PROJECT_STATUS.md).
- V3 masih **staging**; production frontend kekal **V2/GAS/Google Sheets**. Staging D1 ialah `eouting_staging`, staging Worker selepas roster deploy ialah `3c5856b5-3515-4098-a578-d3fadb60344c`.
- Dynamic grouping menggunakan `STUDENT_GROUPS` / `LI_INSTITUTIONS`; migration baharu `proxy/d1/002_student_group_config.sql` dan `proxy/d1/003_student_group_config_seed.sql`. Kumpulan production yang dimirror: A2, A3, LI, TEST, UNISZA. UNISZA aktif; UMK/UPM inactive. Dua pelajar LI UNISZA dimasukkan ke D1 staging.
- Directory staging parity: `GROUP:A2`, `GROUP:A3`, `GROUP:TEST` → `Test Sahaja`, `GROUP:UNISZA:UNISZA` → `LI UNISZA`.
- `getCurrentHostelRoster` D1 staging implemented bagi Warden/Guard; frontend staging route Warden/Guard ke D1 dan Admin ke GAS kerana Admin auth belum dimigrasi. Semua pelajar aktif di hostel kecuali latest authoritative request `KELUAR`; fallback `Belum Dikonfigurasi`; projection pelajar hanya nama.
- QA staging lulus menurut checkpoint pemilik projek: 33 aktif, 2 out now, 31 in hostel; A2 11, A3 18, Test Sahaja 0, LI UNISZA 2.
- Milestone staging sebelumnya juga telah melengkapkan async/background D1 -> Sheets mirror, durable retry/reconciliation serta No-Guard end-to-end QA; catatan gap 21 September di bawah ialah sejarah.
- Baki utama: Admin D1 authentication/parity, pengurangan dependency GAS secara berperingkat, reproducible D1 data/config sync dan sambungan V3 migration.

### Incident deployment Worker dan rollback

Worker sempat tersalah deploy ke production kerana `wrangler deploy` dijalankan tanpa `--env staging`. Production segera rollback ke versi asal `a483bda0-77db-4189-8d29-1984e2f4f758` pada checkpoint ini; ini bukan semakan deployment semasa. Ini bukan production V3 cutover. Setakat semakan checkpoint ini, tiada bukti berlaku production data corruption; production Worker telah dipulihkan semula ke versi asal.

Selepas incident ini, semua staging deployment mesti menggunakan explicit `npx wrangler deploy --env staging` dari direktori `proxy`. Tiada deployment dijalankan dalam kemas kini dokumentasi ini.

## 2026-09-21 — V3.0 Cloud Architecture / D1 -> Sheets mirror QA checkpoint

- Production V2 kekal GitHub Pages + Google Apps Script + Google Sheets; tiada production cutover ke Cloudflare. Frontend localhost menggunakan Worker `eouting-api-proxy-staging` dan D1 `eouting_staging` bagi flow V3 yang telah dimigrasikan, dengan D1 sebagai authoritative operational source.
- QA manual end-to-end D1 -> Google Sheets telah lulus untuk `submitRequest`, `cancelStudentRequest`, `approveRequest`, `rejectRequest`, `confirmOut` dan `confirmIn`, berdasarkan pengesahan pemilik projek. Target mirror ialah tab `OUTING_REQUESTS` dalam eOuting ITU Database.
- `04368d2 feat: add D1 outing request mirror endpoint` menambah private action GAS `mirrorOutingRequestFromD1` dengan `D1_MIRROR_SECRET`.
- `2e17068 feat: mirror D1 outing requests to Sheets staging` menyambungkan operational mirror daripada D1.
- GAS deployment yang menyokong mirror dikemas kini pada 21 September 2026. `9dc258e fix: point staging worker to current GAS deployment` mengarahkan Worker staging kepada deployment yang betul.
- Git checkpoint `v3-d1-sheets-mirror-qa` menunjuk kepada `9dc258e`.
- Known issue: mirror masih synchronous; GAS yang lambat atau unavailable boleh menyebabkan latency UI atau `UPSTREAM_DELIVERY_FAILED` / `outcome_unknown`. Next priority ialah async/background mirror selepas D1 commit, retry queue dan reconciliation supaya kegagalan GAS tidak melambatkan response pengguna.
- Feature parity pengesahan keluar tanpa Guard / remote checkout production masih perlu diteliti kerana belum dipaparkan sepenuhnya dalam staging V3. V3 belum production-ready dan full migration belum selesai.

## 2026-08-27 — Version 57 production rollout close-out (v2.4.0)

### Production state

- Rollout selesai dan production verified pada 27 Ogos 2026 selepas smoke testing berjaya. Frontend aktif tunggal ialah repository `itumelaka/eouting` pada `https://itumelaka.github.io/eouting/`.
- `itumelaka/eoutingV2` telah retired dan diarchive sebagai historical read-only repository. Routing frontend `/eoutingV2` serta beta endpoint selection telah dibuang daripada active codebase.
- GAS production dan staging masing-masing berada pada **Version 57**. Description production ialah `eOuting v2.4.0 production - PERF-01 Phase 1 + config readiness fix`. Deployment Version 55 yang diasingkan kekal sebagai rollback/control, bukan production aktif.
- Admin Config Readiness menunjukkan `Config Active`. Full regression terakhir sebelum release lulus **744/744**; pengguna production melaporkan loading yang nyata lebih pantas dan lancar.

### PERF-01 Phase 1

- Commit `f086c9d` mengoptimumkan projection Current Hostel Presence dan Departure Audit tanpa mengubah schema atau lifecycle.
- Commit `44631ec` mengurangkan latency directory/login/dashboard dan action: hasil Warden approve/reject authoritative digunakan segera dengan reconciliation coalesced, roster tidak direload untuk approval/rejection sahaja, read-only POST berkongsi request in-flight, refresh overlap dicegah, saved Student restore tidak menggandakan today-record load, full profile photo dimuat on-demand, dan directory Warden/Guard diterapkan secara bebas.
- Redundant request-sheet scans dalam mutation dikurangkan dengan menggunakan rekod authoritative yang telah dibaca dan update yang telah ditulis. ScriptLock dan semantics approve/reject/confirm-out/confirm-in/submit kekal.
- Pengoptimuman yang masih deferred, bukan fixed: Telegram synchronous pada write path, polisi timeout/retry GET, kecekapan TTL cache dan polling, imej/aset first-load yang besar, serta architecture lock/index yang lebih luas.

### Config dan UI

- Commit `a27a979` membetulkan readiness false-positive: `departure_allowed_days` memerlukan `require_leave_date=true` hanya apabila `same_day_only=false`. Runtime departure-day enforcement, flow `OUTING_BIASA`, Pulang Bermalam dan Guard date validation tidak berubah.
- `PULANG_BERMALAM` kekal sengaja configurable untuk permohonan pada mana-mana hari. Guard masih tidak boleh mengesahkan keluar sebelum approved leave date.
- Commits `1f14435` dan `028a0e4` meningkatkan global typography serta Public Monitoring KPI contrast. Commit `3bf27e0` mencerahkan dark navy/teal surfaces secara konservatif; suite brightness/contrast termasuk dalam full regression **744/744**.
- Commit `12d7114` menetapkan satu frontend aktif sahaja. Commit `db8fac5` yang pernah menunjuk beta frontend kepada staging dikekalkan sebagai sejarah sebelum beta routing ditamatkan.

## 2026-08-25 — r19/r20 production close-out dan Version 56 HOLD (v2.4.0)

### Keadaan production semasa

- Frontend production kekal display `v2.4.0` dan kini menggunakan asset/cache `2.4.0-r20` / `eouting-cache-v2.4.0-r20`.
- Backend production ialah GAS **Version 55**. Version 56 wujud tetapi **bukan production**, berada pada status **HOLD**, dan deployment staging P0 diasingkan serta dikekalkan sementara untuk validasi kestabilan.
- Commit P0 `f086c9d` wujud pada `main` tempatan sahaja ketika close-out ini; branch tempatan adalah satu commit di hadapan `origin/main`. Dokumentasi ini tidak menyatakan commit tersebut telah berada pada remote.

### r19 — ketahanan live API frontend

- Frontend/cache `2.4.0-r19` menetapkan timeout setiap cubaan GET live kepada 22 saat, mengehadkan jumlah kepada dua cubaan, dan hanya retry kegagalan transient dengan jitter serta diagnostic yang selamat.
- Permintaan GET serupa yang masih in-flight dideduplikasi. Kegagalan monitoring Admin dan roster penghuni semasa diasingkan, data Admin last-good dikekalkan apabila refresh gagal, dan direktori login Pelajar boleh dirender sebelum master Warden/Guard selesai.
- Full regression r19 lulus **699/699**. Perubahan ini frontend-only; GAS production kekal Version 55. Ia mengurangkan impak kegagalan sementara, bukan menjamin semua kegagalan delivery Apps Script dapat dicegah.

### r20 — audit typography dan contrast global

- Frontend/cache `2.4.0-r20` membaiki kebolehbacaan jadual cerah Statistik Admin, konflik warna inherited dark/light, disabled state, placeholder, browser autofill, label/helper konfigurasi Admin, placeholder carian Guard dan kad Admin inactive.
- Semakan wakil desktop dan mobile selesai. Full regression r20 lulus **713/713**; tiada perubahan backend atau GAS.

### Audit performance dan scalability

- GAS + Google Sheets kekal sesuai untuk skala ITU semasa yang kecil dan satu kampus. Risiko utama ialah row sejarah yang berulang kali diproses sebagai state operasi semasa, bukannya keperluan segera untuk migrasi database.
- Julat perancangan, bukan hard limit: bawah kira-kira 5k–10k request umumnya manageable; sekitar 10k–25k optimisasi sepatutnya tersedia; sekitar 25k–50k current-hostel dan query sejarah tanpa cache menjadi high risk; sekitar 50k–100k dengan concurrency material memerlukan struktur active/archive serta summary/index.
- Dapatan utama ialah current-hostel `O(S×R)`, departure audit `O(K×A)`, full historical request scans, contention `ScriptLock` global, polling tab tersembunyi, dan rendering semua data/foto dalam Admin Students. Strategi archive diperlukan kemudian.
- Laluan medium-term pilihan ialah GAS + Sheets yang dioptimumkan dan diarchive. Postgres/Supabase hanya pilihan skala besar masa hadapan; migrasi database tidak diperlukan sekarang.

### P0-1 dan P0-2 — implemented/tested, held from production

- P0-1 menukar reconstruction current-hostel daripada `O(S×R)` kepada `O(S+R)` melalui satu Map latest-request-by-student. Semantik latest request dikekalkan: hanya latest authoritative `KELUAR` bermaksud Pelajar berada di luar. Snapshot presence `ScriptCache` dikongsi selama 20 saat dengan invalidation berpusat; public kekal aggregate-only, manakala roster authenticated dan grouping tidak berubah. Tiada perubahan schema. Regression selepas P0-1 lulus **720/720**.
- P0-2 menukar projection departure audit daripada `O(K×A)` kepada `O(K+A)` melalui satu Map audit-state mengikut `request_id`, mengekalkan hanya action audit sedia ada yang relevan dan semantik urutan row. Row Student authenticated ditapis sebelum enrichment apabila selamat; semantik Warden/Guard tidak berubah. Tiada perubahan schema. Combined regression lulus **726/726**.
- Kedua-duanya telah diimplementasi dan diuji tetapi **held from production**; production Version 55 tidak mempunyai optimisasi P0 tersebut.

### Insiden delivery Version 56 dan rollback

1. Source P0-1 + P0-2 dihantar ke Apps Script dan stored Version 56 `eOuting v2.4.0 performance P0-1 P0-2` diwujudkan.
2. Deployment production ditukar sementara daripada Version 55 kepada Version 56.
3. Production menunjukkan kegagalan delivery Apps Script berselang: HTML 404 daripada `script.googleusercontent.com`, latency teruk, kegagalan fetch/CORS-like di browser, dan health endpoint turut terjejas.
4. Production dirollback kepada Version 55 dan selepas itu lulus **10/10** health checks.
5. Deployment staging awam berasingan pada Version 56 menghasilkan semula ketidakstabilan, manakala control deployment Version 55 yang baharu stabil.
6. Staging Version 56 kemudian kembali sihat tanpa perubahan source atau metadata. Execution history menunjukkan execution `doGet` Version 56 yang berkorelasi selesai normal dalam beberapa saat ketika client masih stalled atau kemudian menerima HTML 404.
7. Bukti paling kuat konsisten dengan anomali rollout/propagation pada redirect atau result-delivery selepas execution yang berkaitan dengan Version 56. Google tidak mengesahkan outage, dan P0 tidak dianggap terbukti bebas daripada isu; **source-level evidence did not demonstrate P0 logic as the cause**.

Announcement Banner turut gagal dimuat semasa window insiden. Banner menggunakan POST authenticated dan backend path itu tidak berubah dalam Version 56. POST belum mempunyai `AbortController` atau timeout 22 saat setara GET, dan network/server error ditukar secara senyap kepada banner tersembunyi. Pemerhatian konsisten dengan insiden delivery yang lebih luas, tetapi tiada execution `doPost` banner tertentu dapat dikenal pasti secara unik. Ketahanan POST ialah backlog masa hadapan, bukan kerja yang telah diimplementasi.

### Gate sebelum mempertimbangkan Version 56 semula

- Selepas sekurang-kurangnya 24 jam, staging Version 56 yang diasingkan perlu lulus 10 health request berurutan dengan `_ts` unik, tiga health request serentak, dan lima current-hostel summary request.
- Sebelum controlled production retry: sifar response HTML/404, sifar timeout, semua hostel-summary di bawah timeout frontend 22 saat, dan privacy public kekal aggregate-only.
- Ini ialah operational validation gate untuk retry ini, bukan SLA kekal. Tiada deployment semula dibenarkan oleh close-out dokumentasi ini.

## 2026-08-22 — Authenticated UI regression fix (v2.4.0)

- Commit production `996d9c0` memulihkan header/logo utama selepas login untuk Student, Warden/HEP, Guard dan Admin, bersama paparan tarikh, hari dan masa authenticated yang kompak serta responsif.
- Banner kuning `#ruleNotice` disembunyikan secara visual hanya pada dashboard Student authenticated; eligibility outing, validation frontend/GAS dan submission behavior tidak berubah.
- Kontras label/helper text pada permukaan editor Admin yang cerah diperbaiki tanpa mengubah tema panel gelap, input atau struktur form.
- Sub-navigation Admin mobile kini menggunakan tab bersaiz kandungan, jarak yang jelas dan label tidak membalut, sambil mengekalkan horizontal scrolling.
- Verifikasi visual browser/mobile berjaya. Behavior ticker Announcement Banner desktop sengaja dikekalkan kerana ticker mobile berfungsi dan perkara desktop itu bukan production blocker.

## 2026-08-22 — Premium Institutional UI Refresh r13–r17 production close-out (v2.4.0)

- UI-1/r13 menyatukan Access/Login kepada tema institusi dark navy yang responsif, mengekalkan dynamic Student group chips dan Admin access, serta membuang label `PORTAL AKSES INSTITUSI` tanpa menggantikannya.
- Student r14 memperbaharui dashboard, status/form/history dan menyatukan profile card kepada tepat satu thumbnail di sebelah identiti dengan timestamp serta tindakan `Kemaskini Foto` sedia ada.
- Warden/HEP r15, Guard r16 dan Admin r17 menerima visual operasi khusus role sambil mengekalkan queue, urgency, Current Hostel Residents, action handlers, Tetapan Pelajar, migration/readiness, Dynamic Login rollback dan No-Guard.
- Production smoke mengesahkan Access/Login, Student, Warden/HEP, Guard dan Admin sepadan dengan implementasi localhost yang diluluskan tanpa visual regression.
- Close-out production ialah display v2.4.0, frontend/cache `2.4.0-r17`, service worker `eouting-cache-v2.4.0-r17`, GAS Version 55 dan full regression **656/656**.
- Release r13–r17 ialah frontend-only: tiada perubahan auth, API, lifecycle, privacy boundary, schema atau business behavior, serta tiada `clasp push`, GAS version baharu atau deployment GAS.

## 2026-08-22 — Student Groups, Dynamic Login dan Current Hostel Residents production close-out (v2.4.0)

- Student Group Fasa A–D menambah foundation `STUDENT_GROUPS`, `LI_INSTITUTIONS` dan `STUDENTS.institution_code`, Admin management dengan optimistic versioning/deactivation guards, readiness + dry-run/apply migration, serta activation dan rollback Dynamic Student Login yang terkawal.
- Production migration memproses 19 Pelajar LI: **19 `institution_code` ditulis, 0 unmatched dan 0 conflicts**. `institution_code` kini authoritative; prefix `LIUMK-`/`LIUPM-` kekal migration-only.
- Dynamic Student Login diaktifkan dengan urutan A2, A3, LI UMK dan LI UPM. Login authentication kekal `student_id` + `no_matrik`, kelas kanonik LI kekal `LI`, dan smoke keempat-empat kumpulan berjaya. Rollback tersedia melalui `Admin -> Tetapan Pelajar -> Kembali ke Login Legacy`.
- Commit `f0fe872` menyembunyikan borang permohonan baharu apabila canonical current request berada dalam `MENUNGGU_KELULUSAN`, `DILULUSKAN_WARDEN` atau `KELUAR`; ini ialah UX sahaja dan backend duplicate protection kekal authoritative.
- Commit `25fefa6` menambah Current Hostel Residents: Pelajar aktif tolak Pelajar yang current lifecycle authoritative ialah `KELUAR`. Presence tidak dipersist dan tiada field/sheet `IN_HOSTEL` diwujudkan.
- Public `getCurrentHostelSummary` membawa aggregate sahaja. Roster nama minimum hanya tersedia melalui authenticated `getCurrentHostelRoster` untuk Admin, Warden/HEP dan Guard, dikelompokkan mengikut konfigurasi dynamic tanpa `student_id`, nombor matrik, contact atau raw `institution_code`.
- Production smoke mengesahkan kiraan public, equation total, kumpulan dynamic, tiada kebocoran nama awam, serta roster authenticated yang mengenal pasti baki Pelajar ujian aktif tanpa merekodkan nama sensitif dalam dokumentasi.
- Production akhir menggunakan GAS **Version 55**, frontend/cache `2.4.0-r12` / `eouting-cache-v2.4.0-r12`, display v2.4.0 dan full regression **587/587**.

## 2026-08-22 — Generic Application Date Window production close-out (v2.4.0)

- Commit `76c6898` menambah `OUTING_TYPES.application_open_date` dan `application_close_date` sebagai medan optional generik `YYYY-MM-DD`; blank mengekalkan behavior lama, open/close ialah inklusif dan close-before-open/tarikh tidak sah ditolak.
- GAS `Asia/Kuala_Lumpur` kekal authoritative sebelum persistence. Date window, `allowed_days` dan application time window adalah additive; frontend hanya memberi panduan dan rejection tidak menambah `OUTING_REQUESTS`.
- Admin date inputs menyokong save/reload, `Kosongkan`, persistent blank tanpa current-date fallback dan range validation. Production smoke mengesahkan set/reload/summary/config-version, kemudian clear/reload kembali kepada `Tiada had tarikh`.
- Migration `setupAdminOutingConfigV200()` berjaya menambah AC/AD secara idempotent; row sedia ada kekal blank, tiada auto-population dan tiada perubahan schema/lifecycle `OUTING_REQUESTS`.
- Student future-open smoke mencapai backend, ditolak dengan mesej tarikh BM yang tepat dan menghasilkan zero request row. Safe Student projection membawa dua tarikh sahaja untuk operational guidance tanpa Admin metadata.
- Production kekal v2.4.0, frontend/cache `2.4.0-r7` / `eouting-cache-v2.4.0-r7`, GAS Version 52 pada deployment sedia ada, dan full regression **501/501**.

## 2026-08-22 — Phase 6 production close-out (v2.4.0)

- Guardian Contact Shortcut untuk Warden/HEP authenticated disahkan production bagi pending/approved `KECEMASAN` dan `KELUAR + CRITICAL/ACTION_REQUIRED`.
- Broad list projection hanya membawa `guardian_contact_available`; telefon/hubungan sebenar kekal di belakang authenticated `getGuardianContact`, authoritative re-read/re-evaluation dan audit `GUARDIAN_CONTACT_ACCESSED` tanpa sensitive values.
- Commit `4c16b0a` memastikan auto-approved `AUTO_CONFIG_V2` emergency dengan lifecycle `DILULUSKAN_WARDEN` muncul di `Telah Diluluskan / Risiko Pulang`, bukan pending queue, tanpa approval kedua atau perubahan Guard/No-Guard.
- Supporting fixes: `0caa4fc` menormalkan availability flag secara ketat, `67d493c` membolehkan Admin mengosongkan `fixed_return_time`, dan `3e21c26` memberi label tarikh Student yang context-aware.
- Production smoke Student dan Warden/HEP berjaya. Display version kekal v2.4.0, frontend/cache ialah `2.4.0-r6` / `eouting-cache-v2.4.0-r6`, backend ialah GAS Version 51 dan regression akhir **490/490**.

## 2026-08-21 — Warden remote checkout Telegram / Version 50 (v2.4.0)

- Commit `1d750ab` (`feat: notify warden remote checkout`) adds one `✅ PENGESAHAN KELUAR OLEH WARDEN` message after `DILULUSKAN_WARDEN -> KELUAR`, successful `WARDEN_REMOTE_CHECKOUT` audit and Spreadsheet flush.
- The message includes Student, display request type, location, authenticated Warden name, authoritative `masa_keluar`, status `KELUAR` and canonical eOuting URL.
- Replay, Guard-first, disabled feature, validation, auth and lock failures do not send. Telegram failure does not roll back row, time or audit and has no automatic retry.
- Version 50 is deployed on the existing production deployment. Automated full regression is **465/465**. Real production visual confirmation of this completion message is not yet recorded.

## 2026-08-21 — No-Guard request alerts and manifest recovery / Versions 47–49 (v2.4.0)

- Commit `0dcafdc` (`feat: add configurable no-guard departure fallback`) implements the generic fallback. Student requests only create `DEPARTURE_CONFIRMATION_REQUESTED`; authenticated Warden performs `WARDEN_REMOTE_CHECKOUT`. Normal Guard flow remains primary, `guard_keluar_by` stays blank, and no lifecycle status or `OUTING_REQUESTS` column was added.
- Admin toggle `NO_GUARD_DEPARTURE_ENABLED` has strict safe default `false`; missing/malformed/non-`"true"` values disable it. Admin controls configuration only. Production is currently enabled.
- Version 47 (`eOuting v2.4.0 No-Guard Departure MVP`) was deployed with an immutable manifest missing the established Web App execution/access block. Valid Admin login failed and dynamically derived LI disappeared. Production immediately rolled back to Version 46. This was manifest configuration failure, not No-Guard business logic or data corruption.
- Commit `ac929e5` (`fix: restore web app deployment manifest`) protects canonical `Asia/Kuala_Lumpur`, `V8`, `USER_DEPLOYING` and `ANYONE_ANONYMOUS`, plus Admin auth independence from the No-Guard toggle and dynamic A2/A3/LI regression fixtures. Version 48 restored normal Web App authority, Admin/Student login, dynamic classes and the Admin toggle; No-Guard was then enabled.
- Commit `64963de` (`feat: add no-guard telegram alerts`) and Version 49 add one `🚪 PENGESAHAN KELUAR TANPA GUARD` alert per newly created request and append canonical eOuting URL to the supported operational Warden/HEP messages. Duplicate pending request does not send again; failed delivery leaves request/queue intact with no automatic retry.
- Version 49 was visually verified live: Student entered `Menunggu Pengesahan Keluar oleh Warden`, and Telegram arrived with Student/type/location/time plus clickable eOuting URL. LI was a regression fixture, never a feature restriction.

## 2026-08-21 — Phase 5 Production Activation — Telegram Operational Notifications (v2.4.0)

- Production audit established the activation path accurately: historical documented baseline Version 44, actual pre-sync production Version 45 with no description, then controlled in-place synchronization of the existing deployment to Version 46 with description `eOuting v2.4.0 Phase 1-5 operational safety sync`. The Version 45 origin was not determined or inferred.
- Existing deployment ID `AKfycbwZ9VjS-pYd5_GVMcWDLKcDYVzLlvOH4hfBpf5OVE0Pal8qDCoim80I_xcZ4RbWkZ1f` and production URL were preserved; no new Web App or API executable deployment was created. Canonical timezone was `Asia/Kuala_Lumpur`, with `ANYONE_ANONYMOUS` and `USER_DEPLOYING` Web App behavior.
- Before synchronization, latest Apps Script HEAD/manual dry-run classified satu rekod QA terkawal as `ACTION_REQUIRED` while the deployed PWA showed `MAKLUMAT WAKTU PULANG PERLU DISEMAK`. After Version 46, Student and Admin agreed on lifecycle `KELUAR`, urgency `ACTION_REQUIRED`, expected return `2026-08-20 22:00` and Admin `Perlu Tindakan -> Tindakan Segera`. The deployed Web App had been serving an older code revision; this was not data corruption.
- Parameterless maintenance wrapper `runReturnOperationalNotificationsDryRun()` remains hard-coded to `dryRun: true`, is absent from frontend/`doGet`/`doPost` and is separate from the scheduled trigger. Production dry-run at `2026-08-20T23:49:09+08:00` produced one PREVIEW `ACTION_REQUIRED` batch with zero sends, failures and audit writes; 52 other records were lifecycle-ineligible and trigger count remained zero at that stage.
- Exactly one controlled real production send targeted satu rekod QA terkawal at about `2026-08-21 07:27:38 +08:00`: lifecycle `KELUAR`, urgency `ACTION_REQUIRED`, `timing_valid=true`, `needs_review=false`, expected return `2026-08-20T22:00:00+08:00`, approximately 9 jam 27 minit late. The user independently confirmed exactly one Telegram message arrived with the following operational content:

Kandungan mesej mengesahkan satu pelajar QA lewat dan arahan menghubungi Warden/HEP; nama/identiti fixture tidak direkodkan semula.

- Successful delivery wrote exactly one `RETURN_ACTION_REQUIRED_SENT` at `2026-08-21 07:27:40 +08:00`; `AUDIT_LOG` increased 1036 -> 1037. Same request/stage verification returned `ALREADY_SENT` and caused no second send.
- Exactly one five-minute time-driven trigger is live for private `scanReturnOperationalNotifications_` . A temporary installer was needed because the trailing-underscore function was not selectable in the trigger UI. It fixed the handler and `everyMinutes(5)`, checked existing project triggers first, refused duplicates, accepted no configurable handler/interval, did not run scanner/Telegram and did not delete triggers. The installer/tests were removed and canonical source restored without removing the trigger. An earlier authorization attempt was cancelled before the installer body executed and created no trigger.
- First natural scheduled execution ran `21 Aug 2026, 08:10:59`, completed in `21.761` seconds and showed `0%` trigger error rate. `AUDIT_LOG` remained 1037, no new notification was observed and the controlled test request retained one matching SENT audit, providing production evidence of audit-backed dedup.
- Post-Version-46 browser verification passed at desktop `1280x720` and mobile `390x844`: Student urgency/expected return, Warden approval controls, Guard movement controls, Admin KPIs/`Perlu Tindakan` and Public Monitoring privacy boundary were preserved; no horizontal overflow or browser console error was observed.
- Practical limitation remains: Telegram delivery and Sheets audit write are not atomic, so Phase 5 offers audit-backed practical idempotency rather than guaranteed transactional exactly-once delivery.
- This Phase 5 close-out used canonical regression baseline **444/444**, with focused Phase 5 **15/15**. Temporary installer verification totals **446/446** full and **17/17** focused were not that committed baseline. Pada checkpoint sejarah 21 Ogos 2026, baseline post–Phase 5 ialah **465/465** dan Phase 6 belum bermula.

## 2026-08-20 — Telegram Return Reminder + Late Escalation / Fasa 5 (v2.4.0)

- Commit `54d526b` (`feat: add telegram return escalation scanner`) menambah backend-only `scanReturnOperationalNotifications_(options)` dalam `gas/Code.gs` serta focused suite `tests/telegram-return-notifications-phase5.test.js`.
- Scanner menggunakan `getOperationalUrgency_()` authoritative dan memetakan `DUE_SOON -> RETURN_REMINDER_SENT`, `CRITICAL -> RETURN_CRITICAL_SENT`, `ACTION_REQUIRED -> RETURN_ACTION_REQUIRED_SENT`; only `KELUAR` dengan timing valid eligible.
- Existing `AUDIT_LOG` dedup memeriksa `request_id + stage` sebelum send. Successful SENT event ditulis per request selepas delivery; earlier-stage event tidak menghalang later escalation.
- Batch maksimum 40 rekod/3,500 aksara; `DUE_SOON` earliest return dahulu, stage lewat greatest minutes dahulu, kemudian request ID/source position. Message tidak membawa waris, selfie, diagnostics, raw action code atau secret Telegram.
- Existing `ScriptLock` merangkumi read/classify/dedup/send/audit. Send gagal tidak menulis SENT event atau mengubah request/lifecycle/urgency dan boleh retry kemudian.
- `dryRun=true` membaca source/audit dan membina structured preview tanpa Telegram send, SENT audit, request mutation atau trigger installation; explicit `now` menyokong deterministic testing.
- Practical exactly-once limitation: Telegram dan Google Sheets tidak atomic. Delivery berjaya diikuti audit failure boleh menghasilkan `SENT_AUDIT_PARTIAL` dan theoretical duplicate retry.
- Browser/local verification pada kira-kira 425px mengesahkan Student, Warden, Guard, Admin dan Public Monitoring masih load tanpa visible regression/overflow; tiada scanner route dalam frontend, `doGet` atau `doPost`.
- Tiada time-driven trigger, live Telegram smoke send, destination/configuration change, frontend/schema/lifecycle/threshold/version/service-worker change atau deployment. Existing lifecycle Telegram dan return-selfie `sendPhoto` kekal.
- Focused Phase 5 baseline bagi milestone implementation tersebut ialah **14/14 lulus**; full Node baseline milestone ialah **443/443 lulus**.

## 2026-08-20 — Admin Operational Intelligence + Perlu Tindakan / Fasa 4 (v2.4.0)

- Commit `d0be685` (`feat: add admin operational intelligence`) menambah tujuh KPI Pemantauan Admin: semua `KELUAR`, exact `DUE_SOON`, `LATE`, `CRITICAL`, `ACTION_REQUIRED`, active `needs_review=true` dan pending `KECEMASAN`.
- Queue `Perlu Tindakan` mengutamakan `ACTION_REQUIRED`, `CRITICAL`, `needs_review`, kemudian pending emergency. Ordinary `LATE`, `DUE_SOON`, `NORMAL`, pending bukan kecemasan dan record terminal tidak dimasukkan.
- Dalam bucket lewat, `minutes_late` lebih besar didahulukan; kemudian oldest valid timestamp, timestamped-before-missing, stable identifier dan source position memastikan ordering frontend deterministic tanpa persistence.
- Backend `operational_urgency` kekal authoritative. Frontend tidak mengelaskan semula threshold atau mereka state apabila metadata malformed/contradictory; review hanya dipaparkan apabila `needs_review=true`.
- Pending emergency ialah intelligence sahaja dan tidak menambah approval Admin, bypass Warden, lifecycle state atau perubahan `require_warden_approval`. Tiada data guardian/waris, shortcut atau phone button baharu.
- Existing Admin authentication, views, filters, refresh, totals/actions serta Student/Warden/Guard/Public dan privacy boundary dikekalkan. Tiada GAS, schema, urgency threshold, lifecycle, version, service-worker atau deployment change.
- Browser repository verification pada desktop `1280×720` dan mobile `390×844` mengesahkan tiada horizontal overflow/clipping, queue satu kolum pada mobile, empat kategori kad muat, tiada raw machine code atau data guardian dan navigation/filter kekal usable. Ini bukan deployment production berasingan.
- Focused Phase 4 baseline ialah **9/9 lulus**; full Node baseline bagi milestone Fasa 4 ialah **429/429 lulus**.

## 2026-08-20 — Warden Approval Prioritisation + Emergency Mode / Fasa 3 (v2.4.0)

- `5443375` (`feat: prioritize warden emergency approvals`) mengubah `assets/app.js`, `assets/style.css`, `gas/Code.gs` dan menambah `tests/warden-approval-priority-phase3.test.js`.
- Pending Warden kini disusun emergency-first, diikuti departure dalam 30 minit/yang telah tiba, kemudian ordinary; setiap bucket menggunakan `masa_mohon` oldest-first dan fallback deterministic bagi timestamp yang tidak boleh digunakan.
- Emergency compatibility `jenis_permohonan === KECEMASAN` dipusatkan untuk Warden ordering, visual emphasis dan contextual guidance. Ia tidak sendiri auto-approve, bypass Warden/Guard atau menukar lifecycle.
- Generic config `require_warden_approval=false` kekal boleh menggunakan `AUTO_CONFIG_V2`; Fasa 3 tidak memperkenalkan atau mengubah business rule sedia ada itu.
- Departure priority menggunakan tarikh request authoritative, `earliest_departure_time` dan zon masa Malaysia; timing hilang/malformed tidak menghasilkan priority rekaan dan Phase 1 return urgency tidak digunakan sebagai approval rank.
- Backend mengutamakan masa request-level dan menggunakan `OUTING_TYPES.earliest_departure_time` semasa hanya sebagai fallback pada cloned Warden-authenticated projection. Tiada write ke `OUTING_REQUESTS`/Sheet dan projection Student, Guard, Admin serta Public tidak diluaskan.
- Known limitation: perubahan config selepas submission boleh mentafsir semula fallback-only record; request dengan snapshot departure sah kekal stabil. Snapshot request-level ialah pertimbangan schema masa hadapan.
- Approve/reject, rejection validation, actor recording, lifecycle/Guard authority, checklist semester/overnight, filter/counter, Student/Guard/Admin UI dan Public Monitoring privacy kekal. Kad priority lulus verifikasi mobile sekitar 390px dan desktop 1280×720.
- Admin intelligence/`Perlu Tindakan`, Telegram timed reminder/escalation dan trigger, guardian shortcut/access scope, `OUTING_TYPES.operational_priority`, request column/snapshot schema, lifecycle state, threshold urgency, version bump dan deployment tidak termasuk.
- Focused Phase 3 baseline ialah **10/10 lulus**; full Node baseline bagi milestone Fasa 3 ialah **420/420 lulus**.

## 2026-08-20 — Student Live Status Clarity / Fasa 2 (v2.4.0)

- `89d6b46` (`feat: improve student live outing status`) melengkapkan presentation Student yang menggunakan `operational_urgency` authoritative daripada backend Fasa 1. Perubahan implementation terhad kepada `assets/app.js`, `assets/style.css`, `tests/student-current-status-layout.test.js` dan `tests/student-live-status-clarity-phase2.test.js`.
- `Status Semasa` mengekalkan lifecycle berasingan daripada urgency dan menyokong `NORMAL`, `DUE_SOON`, `LATE`, `CRITICAL`, `ACTION_REQUIRED` serta `needs_review=true`; frontend tidak memiliki atau mengira threshold classification.
- Paparan menggunakan `expected_return_at`: masa bagi rekod hari sama, tarikh + masa bagi rekod kemudian/bermalam. Wording Student hard-coded 10 malam dibuang dan frontend tidak membaca semula `OUTING_TYPES` untuk mereka target.
- Timer refresh Student 30 saat sedia ada digunakan semula untuk wording tempoh local. Apabila `next_transition_at` dilepasi, transition key dan single-flight mencetuskan satu refresh authoritative tanpa timer tambahan atau overlap.
- Metadata hilang/malformed atau `needs_review=true` menghasilkan panduan review selamat tanpa countdown/late state rekaan. `SELESAI`, cancellation, return-selfie, annual summary/history, profile photo, Announcement Banner/`ruleNotice`, authentication dan privacy boundary dikekalkan.
- Warden prioritisation, emergency mode, Admin urgency KPI/`Perlu Tindakan`, Telegram timed reminder/escalation, GAS time-driven trigger dan guardian/waris shortcut kekal Fasa 3+. Tiada schema change, backend threshold change, version bump atau deployment direkodkan bagi Fasa 2.
- Full Node baseline bagi milestone Fasa 2 ialah **410/410 lulus**.

## 2026-08-20 — Operational Urgency Foundation Fasa 1 (v2.4.0)

- `dde1fc4` (`feat: add operational urgency foundation`) menambah resolver expected-return dan evaluator urgency backend pusat tanpa menambah lifecycle status atau schema.
- State derived ialah `NORMAL`, `DUE_SOON`, `LATE`, `CRITICAL` dan `ACTION_REQUIRED`, masing-masing bagi lebih 30 minit sebelum, 0–30 minit sebelum, selepas due hingga kurang 30 minit lewat, 30–kurang 60 minit lewat dan sekurang-kurangnya 60 minit lewat.
- Resolver mengutamakan snapshot `tarikh_balik + masa_balik_dijangka` bagi semua type termasuk custom/config-driven; fallback tarikh/22:00 hanya digunakan untuk legacy daily record yang wajar. Active malformed timing menghasilkan `needs_review=true`.
- `confirmIn()` kini menggunakan expected-return resolver yang sama di bawah locking sedia ada dan terus menyimpan historical `lewat` sebagai `Ya/Tidak`. Timing yang benar-benar indeterminate disimpan secara konservatif sebagai `Ya` untuk semakan polisi masa hadapan.
- Projection operational authenticated Pelajar, Warden/HEP, Guard dan Admin boleh menerima nested `operational_urgency`. Public Monitoring kekal pada allowlist enam medan dan tidak menerima precise urgency metadata.
- Urgency diterbitkan selepas cache source operasi 20 saat dibaca dan tidak dicache sebagai state. Tiada frontend urgency UI, Warden prioritisation, Admin intelligence dashboard, Telegram timed reminder/escalation, guardian shortcut, schema change atau version bump.
- Full Node baseline bagi milestone Fasa 1 ialah **399/399 lulus**.

## 2026-08-20 — Guard responsive operational-list grid (v2.4.0)

- `d30d8d9` — menjadikan tiga senarai operasi Guard sebagai grid responsif: approved/sedia keluar, sedang keluar/menunggu masuk dan overnight belum pulang.
- Susun atur menggunakan satu kolum di bawah `820px` dan dua kolum sama lebar mulai `820px`, dengan gap `12px`, lebar penuh dan perlindungan overflow.
- Verifikasi browser production pada `window.innerWidth = 1707` mengesahkan computed columns `570px 570px`, posisi kiri kad berselang sekitar `270px` dan `852px`, serta lebar kad sekitar `570px`; kad tidak merentasi kedua-dua kolum.
- Rendering JavaScript Guard, hook `Sah Keluar`/`Sah Masuk`, backend, GAS, schema dan business rules tidak berubah. Baseline bagi milestone grid ini ialah **385/385 lulus**.

## 2026-08-16 — Student current-status hierarchy dan annual history consistency (v2.3.2)

- `967cfd6` — memindahkan `Status Semasa` Pelajar ke atas borang sebagai kawasan authoritative bagi rekod aktif serta tindakan pembatalan/return-selfie yang layak; bahagian bawah dipadatkan kepada Refresh Status, jumlah tahunan dan `Rekod Outing Saya`.
- `f2f55cc` — menyelaraskan jumlah outing tahunan dan sejarah bawah kepada skop authenticated yang sama: hanya rekod `SELESAI` bagi tahun semasa, disusun paling baharu dahulu.
- Response sejarah tahunan hanya membawa `tarikh`, `jenis_permohonan` dan `status`; tujuan, lokasi, kenderaan, approval, Guard, waris dan data selfie tidak dipulangkan. Semakan ownership Pelajar diperkukuh.
- **Production:** aplikasi v2.3.2, cache/asset revision `2.3.2-r1`, service worker `eouting-cache-v2.3.2-r1` dan GAS Version 44 live serta disahkan pada 16 Ogos 2026. Smoke test jumlah/sejarah lulus; full Node baseline **363/363**.

## 2026-08-14 — Approval, status persistence dan time-display production fixes (v2.2.1)

- `868c323` — membezakan paparan dan label Telegram `HEP`/`Warden` daripada prefix authoritative `WARDENS.warden_id`; lifecycle kekal `DILULUSKAN_WARDEN` dan ID tidak dikenali fallback kepada WARDEN.
- `67b494c` — mengesahkan status awal `submitRequest`, memetakan `appendObjectRow_` mengikut susunan header Sheet sebenar dan membaca semula status persisted. Status kosong/tidak dikenali kini dipaparkan sebagai `Status Tidak Diketahui`, bukan pending palsu.
- `7d4ad23` — menormalkan nilai masa sahaja Google Sheets kepada `HH:mm` menggunakan `Asia/Kuala_Lumpur`, menghapus kebocoran tarikh 1899/offset sejarah dan membetulkan paparan, Telegram serta late comparison untuk `22:00`.
- **BM daypart:** helper klasifikasi menggunakan `01:00–11:59` Pagi, `12:00–12:59` Tengah Hari, `13:00–18:59` Petang dan `19:00–00:59` Malam. Formatter locale generik masih boleh memaparkan singkatan seperti `PTG`.
- **Production:** aplikasi kekal v2.2.1; cache/asset revision `2.2.1-r4`, service worker `eouting-cache-v2.2.1-r4` dan GAS Version 43 live pada 14 Ogos 2026; full Node baseline **353/353**.

## 2026-08-14 — Optional application-time clearing hotfix (v2.2.1)

- `39265f1` — `fix: allow clearing outing application times`.
- **Admin UI:** menambah butang `Kosongkan` khusus bagi `Masa Permohonan Dibuka` dan `Masa Permohonan Ditutup`.
- **Persistence:** explicit empty string membersihkan cell Sheet melalui `clearContent()` supaya nilai lama tidak dikekalkan selepas clear.
- **Rules:** blank `application_open_time` bermaksud tiada opening threshold; blank `application_close_time` bermaksud tiada closing threshold. Jika kedua-duanya blank, permohonan tidak dihadkan oleh masa tetapi `allowed_days` kekal dikuatkuasakan.
- **Production fix:** nilai pembukaan `12:00` pada `PULANG_BERMALAM` kini boleh dibuang dan permohonan pagi tidak lagi ditolak semata-mata kerana opening time apabila medan kosong.
- **Production:** v2.2.1, cache/asset revision `2.2.1-r1`, service worker `eouting-cache-v2.2.1-r1` dan GAS Version 40 live pada 14 Ogos 2026; full Node baseline **336/336**.

## 2026-08-12 — Student outing cancellation production close-out (v2.2.0)

- `50da5b6` (`feat: allow students to cancel outing requests`) menambah pembatalan milik Pelajar bagi status `MENUNGGU_KELULUSAN` dan `DILULUSKAN_WARDEN` untuk semua jenis standard/config-driven termasuk `KLINIK`.
- Mewajibkan `Sebab Batal Permohonan` selepas trim pada 5–500 aksara di frontend dan backend; rekod dikekalkan bersama `sebab_batal_pelajar`, `masa_batal_pelajar` dan `dibatalkan_oleh=PELAJAR`.
- Menambah status terminal/non-active `DIBATALKAN_PELAJAR` (`Dibatalkan oleh Pelajar`), sejarah Pelajar, re-request selepas batal, exclusion queue Warden/Guard/Public Monitoring dan classification statistik bukan selesai/berjaya.
- Menggunakan `cancelStudentRequest`, ownership validation, `ScriptLock`, authoritative status re-read dan audit `CANCEL_STUDENT_REQUEST`; approve/reject Warden serta Guard `confirmOut` turut diperkukuh supaya `KELUAR` tidak boleh ditimpa cancellation.
- `59884b4` (`fix: notify Telegram on all student cancellations`) menghantar tepat satu mesej bagi cancellation pending atau approved dengan nama, nombor matrik, jenis, previous status human-readable, sebab dan masa. Failure hanya warning serta tidak rollback atau duplicate.
- Production disahkan pada 12 Ogos 2026 menggunakan frontend/cache `2.2.0-r6`, service worker `eouting-cache-v2.2.0-r6` dan GAS Version 39. Full Node baseline semasa ialah **332/332 lulus**.

## 2026-08-12 — Production UX, config dan session close-out (v2.2.0)

- `6428b11` menghalang duplicate active outing dengan frontend in-flight state serta atomic backend `ScriptLock`; completed/rejected request kekal membenarkan submission baharu.
- `69827a6` menambah loading/in-flight protection pada approve/reject Warden serta confirm-out/confirm-in Guard.
- `fd3128c`, `568d733` dan `4b70c7f` membetulkan dynamic payload, custom field rendering, blank earliest-departure control dan neutral `Maklumat Tambahan`; standard types kekal serasi dan `KLINIK` disahkan melalui config.
- `74063fc` dan `1ec7c61` menyediakan/stabilkan Admin refresh restore dengan sessionStorage tab, mandatory `loginAdmin` revalidation, 12-hour absolute expiry, lazy Admin startup serta shared auth/restore loader semua role.
- `3932b71` menambah action sheet foto profil `Ambil Foto` / `Pilih dari Galeri` / `Batal` menggunakan satu processing pipeline; return-selfie tidak berubah.
- `df77185` menaikkan active asset/cache revision daripada r4 kepada `2.2.0-r5`; mobile/PWA production disahkan memuat UI terkini.
- Baseline pada close-out tersebut ialah **317/317 lulus**; `assets/app.js` dan `service-worker.js` lulus syntax check.

## 2026-08-11 — Announcement Banner V1 production close-out (v2.2.0)

- Mengesahkan `Notis Banner` Admin dan tiga POST action authenticated live pada GAS Version 37.
- Menyimpan satu banner global dalam Script Properties tanpa sheet `ANNOUNCEMENTS` atau setup property manual; simpanan Admin pertama mengisi storage.
- Menyokong Normal `MAKLUMAN` dan Important `PENTING`, current state, timestamp serta identiti updater pada projection Admin.
- Mengehadkan viewer kepada Student, Warden/HEP, Guard dan Admin authenticated; landing dan Public Pemantauan kekal tanpa banner.
- Menutup ticker sebagai gerakan mendatar berterusan yang perlahan, pause hover/focus/touch, static reduced-motion dan tanpa `<marquee>`.
- Mengekalkan teks sebagai plain text bounded serta makluman sahaja; business rules kekal di `Admin > Tetapan Outing`.
- Membuang ayat panduan pendua di bawah “Permohonan Pelajar” sambil mengekalkan Announcement Banner, `ruleNotice` kuning dan borang outing.
- Mengesahkan focused tests **12/12** dan full Node suite **287/287**; displayed version kekal v2.2.0 dan cache revision ialah `2.2.0-r4`.

## 2026-08-11 — Continuous announcement ticker patch (v2.2.0)

- Menjadikan setiap banner aktif bergerak ke kiri secara berterusan walaupun teks muat dalam ruang tersedia.
- Menggunakan dua salinan visual dengan jarak tetap untuk ulangan lancar tanpa `<marquee>` atau restart yang ketara.
- Mengekalkan pause hover/focus, paparan statik reduced-motion, label/timestamp, privacy awam dan data model backend.
- Menaikkan cache/asset frontend kepada `2.2.0-r3`; GAS Version 37 tidak berubah dan tiada deployment GAS diperlukan.

## 2026-08-11 — Admin-managed announcement banner (v2.2.0; implementation history before production close-out)

- Menambah satu `Notis Banner` yang boleh diedit, diaktif/nyahaktif dan ditanda `PENTING` oleh Admin.
- Menyimpan konfigurasi dalam Script Properties tanpa sheet/migration atau setup property manual.
- Menambah POST authenticated `getAnnouncementBanner`, `getAnnouncementBannerAdmin` dan `updateAnnouncementBanner`, dengan audit `UPDATE_ANNOUNCEMENT_BANNER`.
- Mengehadkan paparan kepada Student, Warden/HEP, Guard dan Admin yang telah log masuk; landing dan Public Pemantauan kekal tanpa banner.
- Merender teks sebagai plain text, menganimasi hanya overflow, pause pada hover/focus dan mematikan animasi untuk reduced motion.
- Mengekalkan banner sebagai makluman sahaja; `OUTING_CONFIG_V2_ENABLED`, `OUTING_TYPES` dan semua flow outing tidak berubah.
- Displayed version kekal v2.2.0; cache/asset source meningkat kepada `2.2.0-r2`. Pada tahap implementation ini backend masih memerlukan deployment GAS baharu; deployment tersebut kemudiannya selesai sebagai Version 37 seperti direkod dalam close-out di atas.

## 2026-08-10 — Config-driven production activation (v2.2.0)

- **Departure configuration:** mengaktifkan `departure_allowed_days` dan `earliest_departure_time` sambil memisahkan application rules daripada physical departure rules.
- **Pulang Bermalam:** membenarkan permohonan pada mana-mana hari; tarikh departure production semasa mesti Jumaat dan masa paling awal ialah `17:00`, boleh diubah Admin mengikut arahan HEP.
- **Readiness:** mengukuhkan validation schema/config aktif, kod pendua, version, boolean, hari, masa dan consistency consumer sebelum activation.
- **Config semantics:** menjadikan `require_selfie` authoritative (`TIDAK_DIPERLUKAN` apabila false) dan `require_warden_approval=false` sebagai auto-approval `AUTO_CONFIG_V2` dengan audit eksplisit.
- **Dynamic consumers:** mengalirkan label/jenis config kepada Student, Telegram, Statistik, filter Admin, Warden checklist/filter, label kontekstual dan return-selfie eligibility.
- **Controlled activation:** mengaktifkan `OUTING_CONFIG_V2_ENABLED=true` selepas readiness hijau dan smoke test submission/Warden/Guard; rollback flag-false kekal tanpa redeployment.
- **Overnight payload fix:** membaiki tarikh keluar `PULANG_BERMALAM` yang kelihatan pada UI tetapi tidak sampai sebagai `payload.tarikh` semasa activation test pertama.
- **Guard feedback:** menambah rejection tarikh/hari/masa yang jelas dan selamat; request 14 Ogos 2026 ditolak apabila `confirmOut` dicuba pada 10 Ogos 2026.
- **Admin UX:** mengganti panel readiness besar dengan chip accessible `Config Active`, `Legacy` atau `Config Issue`.
- **Production:** GAS Version 36 live pada endpoint sedia ada; frontend kekal v2.2.0 dengan cache/asset revision `2.2.0-r1`.

## v2.2.0 — 2026-08-09

- **Admin operations:** menyatukan Pemantauan operasi, Statistik selamat, Rekod Master, pengurusan Warden/HEP/Guard, Tetapan Pelajar dan Tetapan Outing sebagai enam panel inline dalam shell Admin authenticated.
- **Statistik:** mengekalkan aggregate KPI, filter bulan/tahun/kelas, statistik individu Admin, ringkasan kelas/status dan jumlah outing tahunan Pelajar yang self-only; Public Statistik UI dan statistik individu awam kekal tiada.
- **Master dan pengurusan:** menambah carian/filter/pagination Rekod Master serta create/edit/aktif/nyahaktif untuk staff dan pelajar tanpa mendedahkan PIN atau mengubah schema role sedia ada.
- **Landing dan monitoring:** menggunakan grid empat kad kompak 2×2, akses Admin berasingan dan Public Pemantauan inline yang kekal photo-free.
- **Foto profil:** menambah upload/ganti sendiri, crop pusat 3:4, compression maksimum kira-kira 600×800, metadata private STUDENTS, Admin removal dan initials fallback.
- **Private photo delivery:** menggunakan `photo_variant = "thumbnail"` untuk batch list dan `photo_variant = "full"` untuk satu pelajar apabila preview dibuka. Drive `thumbnailLink`, file ID, URL dan OAuth token kekal server-side/private.
- **Operational identification:** thumbnail authenticated tersedia pada Warden/HEP, Guard, Admin Pemantauan dan Admin Tetapan Pelajar; preview penuh dicache sepanjang sesi dan mempunyai loading/error/retry selamat.
- **Selfie separation:** bukti selfie pulang kekal pada folder, schema, submission dan Telegram `sendPhoto` yang berasingan; foto profil tidak dihantar ke Telegram.
- **UX:** membezakan butang Guard keluar berwarna oren dan masuk berwarna hijau, menambah Enter submit yang scoped/selamat serta animasi KPI kira-kira 450 ms dengan reduced-motion.
- **PWA:** membersihkan revision preview dan menyelaraskan `APP_VERSION`, footer, `version.json`, asset query serta cache service worker kepada `2.2.0`.
- **Documentation:** menyatukan current production architecture, deployment runbook, security boundary, project status dan TODO tanpa menulis semula sejarah release lama.
- **Production:** GAS Version 32 dideploy dan disahkan pada 9 Ogos 2026 menggunakan Spreadsheet dan endpoint production sedia ada.

## v2.1.0 — 2026-08-09

- **Admin operations:** menambah Pemantauan Semasa baca sahaja, Rekod Master dengan carian/filter/pagination dan Pengurusan Warden & Guard.
- **Staff:** menggunakan tab `WARDENS`/`GUARDS` sedia ada tanpa migration, menyokong create/edit/aktif/nyahaktif/reset PIN dan audit tanpa plaintext PIN.
- **Security:** semua dataset dan write baharu ialah POST-only serta memanggil `validateAdminCredentials_()`; senarai staff hanya mendedahkan `pin_configured`.
- **Guard:** membezakan aliran keluar/masuk, memperkemas hierarchy operasi dan menjadikan kad Sahkan Masuk lebih kompak.
- **Pelajar:** menambah jumlah outing tahunan berdasarkan rekod raw-status `SELESAI` milik pelajar sendiri.
- **Admin:** menambah statistik individu berautentikasi mengikut bulan, tahun dan kelas serta membaiki rendering workspace Statistik Admin.
- **Tempoh outing:** menjumlahkan tempoh sebenar yang sah daripada `masa_keluar` hingga `masa_masuk`; timestamp tidak lengkap kekal menyumbang sifar tempoh tanpa mengurangkan kiraan outing.
- **GAS hygiene:** menetapkan `gas/Code.gs` sebagai source executable kanonik dan mengehadkan skop clasp melalui `.claspignore`.
- **Production:** frontend v2.1.0 menggunakan GAS Version 27, Spreadsheet production sedia ada dan endpoint GAS production yang tidak berubah.
- **Release commit:** `chore: bump eOuting version to 2.1.0` (commit yang membawa entri ini).

## v2.0.0 — 2026-08-04

### Production frontend release

- **Release:** menyelaraskan runtime, footer, `version.json`, asset query strings dan cache PWA kepada `2.0.0`.
- **PWA:** menggunakan namespace cache baharu `eouting-cache-v2.0.0`; activation terus membuang cache eOuting lama sahaja.
- **Routing sejarah (telah ditamatkan):** release ini pernah mengekalkan `/eouting/` pada endpoint GAS production dan `/eoutingV2/` pada endpoint beta tetap. Sokongan frontend `eoutingV2` kini retired; hanya `https://itumelaka.github.io/eouting/` aktif.
- **Safety:** GAS/API kekal network-only, imej selfie dan response sensitif tidak dicache, serta `OUTING_CONFIG_V2_ENABLED` kekal `false`.
- **Backend:** GAS production Version 24 dan login Admin telah melalui smoke test sebelum release frontend ini.
- **Production rollout:** frontend berjaya diterbitkan di `https://itumelaka.github.io/eouting/` melalui merge commit `4eedcbe` (`release: deploy eOuting v2.0.0`). Footer memaparkan `v2.0.0`, tiada badge `BETA API` dan data production digunakan.
- **Production verification:** login Admin serta flow Pelajar, Warden dan Guard berjaya dimuatkan; Public Monitoring berfungsi pada klik pertama, Statistik berjaya dimuatkan dan intentional auto-scroll mobile berjalan lancar.
- **Runtime controls:** backend kekal GAS Version 24, `OUTING_CONFIG_V2_ENABLED=false` dan validator submission legacy kekal aktif. `TELEGRAM_ENABLED=true` kekal aktif.
- **Quality gate:** suite automatik penuh lulus **177/177** sebelum deployment.

### Admin Student Management beta

- Menambah sub-tab Admin `Tetapan Outing` dan `Pengurusan Pelajar` sambil mengekalkan CRUD outing config sedia ada.
- Menambah POST Admin `getAdminStudents`, `createStudent`, `updateStudent` dan `toggleStudentStatus` dengan authentication, lock, duplicate protection dan audit.
- Mengurus schema STUDENTS sedia ada tanpa migration atau version column; `student_id` immutable dan nilai no. matrik/telefon kekal teks.
- Menambah kelas `LI` untuk Pelajar Latihan Industri (LI). LI muncul dalam pilihan login Pelajar hanya apabila rekod LI aktif wujud dan tidak menjadi role landing baharu.
- Nyahaktif pelajar mengeluarkan rekod daripada public `getStudents` tanpa memadam sejarah `OUTING_REQUESTS`.

- **Schema staging:** menambah `OUTING_TYPES` dan `ADMIN_USERS` tanpa menyambungkannya kepada router API atau frontend.
- **Migration:** menambah `setupAdminOutingConfigV200()` yang idempotent, mencipta header dan seed lima jenis outing v1.7.1 sekali sahaja.
- **Audit:** menambah `entity_type` dan `entity_id` selepas enam kolum legacy `AUDIT_LOG` tanpa menyusun semula data lama.
- **Feature flag:** menambah Script Property `OUTING_CONFIG_V2_ENABLED` dengan default `false`; migration tidak mengaktifkannya.
- **Compatibility:** `OUTING_REQUESTS`, `submitRequest`, login sedia ada dan keseluruhan production flow kekal hard-coded.
- **Security:** tiada akaun Admin/PIN diseed dan belum ada `loginAdmin`, config API, CRUD atau Admin Dashboard.

### Fasa 3 — Backend Config API dan Admin Authentication

- **Authentication:** menambah `loginAdmin`, `validateAdminCredentials_` dan lookup `ADMIN_USERS` aktif tanpa memulangkan atau mengaudit PIN.
- **Public API:** menambah GET `getOutingTypes` dengan safe projection, active-only sorting apabila flag aktif dan fallback lima jenis legacy apabila flag `false`.
- **Admin API:** menambah POST `getAdminOutingTypes`, `createOutingType`, `updateOutingType` dan `toggleOutingType`.
- **Concurrency:** create/update/toggle menggunakan `LockService`; update/toggle memerlukan optimistic `expected_config_version` dan menaikkan version selepas berjaya.
- **Validation:** backend menguatkuasakan uppercase/unique/immutable `type_code`, nama, boolean, masa `HH:mm`, hari BM, `sort_order` dan metadata read-only.
- **Audit:** menambah `CREATE_OUTING_TYPE`, `UPDATE_OUTING_TYPE`, `ACTIVATE_OUTING_TYPE` dan `DEACTIVATE_OUTING_TYPE` dengan entity `OUTING_TYPE` tanpa PIN.
- **Boundary:** tiada delete API, Admin frontend, config-driven submission, dynamic statistics atau feature-flag activation.

### Fasa 4 — Admin Dashboard Frontend

- **Akses:** menambah role Admin, panel login ID/nama + PIN, loading dan safe error state.
- **Session:** credential Admin disimpan dalam memory runtime sahaja; PIN tidak disimpan dalam localStorage/sessionStorage atau console dan dibersihkan semasa logout.
- **Dashboard:** memaparkan active/inactive config mengikut `sort_order` bersama kod, nama, hari, masa dan `config_version`.
- **Editor:** controlled create/edit form menyokong semua medan konfigurasi; `type_code` read-only dan active dikecualikan semasa edit.
- **Toggle:** confirmation aktif/nyahaktif dengan `expected_config_version`; tiada delete control.
- **Conflict:** `CONFIG_VERSION_CONFLICT` mencetuskan refresh data dan mesej supaya Admin membuka semula editor.
- **UX:** menambah loading, empty, error, retry, disabled, aria-live, focus-visible dan responsive mobile layout.
- **Boundary:** student form, statistik dan feature flag production kekal tidak berubah.

### Fasa 4.5 — Local/Mock QA Admin Dashboard

- **Mock isolation:** lima action Admin dipintas hanya apabila query tepat `mock=1` digunakan; live mode terus menggunakan GAS.
- **Credential QA:** menambah satu akaun development `ADMIN-MOCK` tanpa response/log PIN dan tanpa seeding `ADMIN_USERS`.
- **Data:** menyediakan lima jenis outing dalam memory dengan satu inactive row untuk QA list dan toggle.
- **Writes:** create, edit dan toggle mock tidak menyentuh GAS, Sheets, localStorage atau sessionStorage.
- **Resilience QA:** `mockAdminError=1` menyediakan read error sekali sahaja dan retry; `mockAdminConflict=1` menyediakan optimistic conflict sekali sahaja.
- **Boundary:** tiada perubahan GAS production, student form, feature flag, migration atau deployment.

### Fasa 4.6 — Canonical Frontend POST Router

- **Dead-code cleanup:** membuang declaration `apiPost` pertama yang ditimpa oleh declaration kedua semasa JavaScript load.
- **Canonical behaviour:** mengekalkan mock guard, POST payload, `cache: no-store` dan `parseApiResponse` daripada implementation efektif sedia ada.
- **Regression coverage:** mengunci satu declaration, mock/live routing, larangan direct GAS POST serta safe handling untuk HTML, invalid JSON, HTTP dan backend errors.
- **Boundary:** semua 17 call site, GAS backend, student form dan feature flag kekal tidak berubah.

### Fasa 5A — Config-driven Student Form Rendering

- **Loader:** memanggil public GET `getOutingTypes` hanya apabila sesi Pelajar membuka form, dengan loading, safe error dan retry.
- **Dropdown:** merender active config mengikut `sort_order`; lima option legacy kekal dalam HTML dan digunakan apabila response gagal/kosong.
- **Fields:** visibility, required dan disabled state mengikuti sebelas peraturan config; hidden values dibersihkan semasa type change.
- **Return rules:** `same_day_only` menyelaras tarikh dan `fixed_return_time` mengisi serta mengunci input masa.
- **Mock QA:** active/inactive, optional fields, empty fallback dan one-shot error/retry tersedia tanpa GAS.
- **Compatibility:** mock student A2/A3 diselaraskan; Weekend legacy kekal Sabtu/Ahad dengan masa `22:00`.
- **Boundary:** GAS `submitRequest`, feature flag, Warden, Guard, Telegram, selfie, statistik dan Admin Dashboard tidak berubah.

### Fasa 5B — Backend Config-driven Submission Validation

- **Resolver:** `submitRequest` menggunakan validator legacy apabila flag bukan `"true"`, atau membaca `OUTING_TYPES` secara case-insensitive apabila flag aktif.
- **Fail closed:** type hilang/inactive, tab hilang, boolean/config version tidak sah dan schema malformed ditolak dengan mesej selamat.
- **Rules:** backend menguatkuasakan `allowed_days`, application window, tarikh/masa, `fixed_return_time`, `same_day_only`, required fields dan pilihan kelulusan Warden daripada config Sheet.
- **Compatibility:** whitelist serta validator legacy Outing Biasa, Weekend, Kecemasan, Pulang Bermalam dan Cuti Semester kekal dalam cabang flag-false; duplicate protection dan schema `OUTING_REQUESTS` tidak berubah.
- **Audit:** submission config-driven menambah hanya `config_version` kepada audit sedia ada, tanpa menyimpan config penuh.
- **Boundary:** feature flag kekal `false`; tiada live migration, activation, deployment, dynamic statistics atau perubahan frontend/Admin/Warden/Guard.

### Fasa 6 — Beta Readiness dan Rollout Safety

- **Verdict:** code bersedia secara bersyarat untuk beta terkawal lima seed, tetapi belum production-ready untuk jenis custom umum.
- **Versioning:** mencadangkan `v2.0.0-beta.1`; runtime/PWA metadata sengaja kekal `v1.7.1` sehingga publish beta diluluskan.
- **Runbook:** menambah `RELEASE_CHECKLIST.md` dengan gate backup, migration idempotent, Admin manual, GAS beta, regression semua role, activation manual dan Go/No-Go.
- **Rollback:** menetapkan feature flag `false` sebagai kill switch pertama, diikuti rollback frontend/GAS jika perlu; tab config dan audit additive tidak dipadam.
- **Security audit:** mengesahkan Admin writes POST-only, live POST `no-store`, PIN tidak disimpan browser, audit tanpa PIN/config penuh dan submission config malformed gagal tertutup.
- **Known limits:** `require_selfie`, statistik dan label Telegram belum dinamik sepenuhnya untuk jenis custom; `require_warden_approval=false` ialah setting high-impact.
- **Boundary:** tiada version bump runtime, migration live, feature-flag activation, deployment, commit atau push.

## v1.7.1 — 2026-08-02

- **Jenis permohonan:** menambah `OUTING_HUJUNG_MINGGU` sebagai jenis outing kelima dengan label “Outing Sabtu / Ahad”.
- **Peraturan:** tarikh keluar wajib Sabtu atau Ahad, tarikh balik mesti hari yang sama dan masa balik dijangka ditetapkan pada `22:00`.
- **Flow operasi:** mengekalkan kelulusan Warden & HEP, pengesahan keluar/masuk Guard, semakan lewat, bukti selfie pulang dan notifikasi Telegram.
- **PWA:** menyelaraskan `APP_VERSION`, footer, asset query strings, cache service worker dan `version.json` kepada v1.7.1.
- **Git:** Pull Request #2 digabungkan ke `main` melalui merge commit `fa7227e` daripada feature commit `1e6303c`.
- **Testing:** baseline repo v1.7.1 ialah **60/60 lulus** selepas regression expectations diselaraskan dengan metadata release semasa.

## v1.7.0 — 2026-07-26

- **Frontend:** menambah flow `Ambil Selfie & Lapor Pulang` untuk `OUTING_BIASA`, `KECEMASAN`, `PULANG_BERMALAM` dan `CUTI_SEMESTER`, termasuk kamera depan, preview, ambil semula, loading state, resize kira-kira 1280px dan pemampatan JPEG.
- **Backend:** menambah POST `submitReturnSelfie` dengan validation pemilikan `student_id` + `no_matrik`, syarat `SELESAI` + `masa_masuk`, semakan MIME/base64/saiz dan duplicate protection menggunakan `LockService`.
- **Google Drive dan Telegram:** menyimpan imej secara private dalam `eOuting - Bukti Selfie Pulang` dan menghantar imej sebenar melalui Telegram `sendPhoto`.
- **Database:** menambah `selfie_status`, `selfie_file_id`, `selfie_url`, `masa_selfie` dan `selfie_telegram_message_id`; `selfie_whatsapp` dikekalkan sebagai legacy.
- **Reliability:** menambah cleanup fail Drive dan mesej Telegram bagi transaksi separa gagal. Kegagalan audit selepas transaksi utama lengkap tidak menggagalkan atau rollback submission.
- **Security dan privasi:** Public Monitoring tidak menerima metadata selfie, input client tidak boleh menghantar URL Drive sebagai bukti, dan service worker tidak cache API/external request atau imej selfie sensitif.
- **Mock mode:** mensimulasikan submission berjaya tanpa menyentuh Drive atau Telegram.
- **PWA:** menyelaraskan footer, asset version, cache name, `version.json` dan release popup kepada v1.7.0.
- **Testing:** keseluruhan suite lulus **59/59**.
- **Deployment:** Pull Request #1 digabungkan ke `main` (`beec1e0`, daripada `21996a2`), frontend live di GitHub Pages dan GAS production dideploy sebagai **Version 21** pada 26 Jul 2026.
- **Production validation:** request satu rekod QA terkawal selesai dengan `selfie_status = SUDAH_HANTAR`, metadata Drive terisi, `masa_selfie = 2026-07-26 12:18:00`, Telegram message ID `98`, serta imej berjaya disimpan dan dihantar.

## v1.6.25

- Fixed the Public Monitoring lifecycle with one-click workspace activation and scroll-to-workspace.
- Added a dedicated public GET `getTodayRecords` loader with a single-flight guard and one render per response.
- Updated timestamps only after successful refresh and retained old data after refresh failure.
- Displayed real student names using the six-field minimum public response.
- Compact Public Monitoring now keeps only summary cards and `Senarai Status Semasa`.
- Removed the duplicate `Rekod Hari Ini`, monitoring quick filter and `Belum Pulang Ke Asrama` section.
- Bumped frontend, cache, asset and release metadata to v1.6.25.

## v1.6.24

- Limited Guard quick filters to data available in `Sedia Untuk Keluar` and `Sedang Keluar`.
- Added the dedicated `Kecemasan` filter and kept it separate from Outing Harian.
- Added contextual empty-state messages per Guard section and active filter.
- Bumped frontend, cache, asset and release metadata to v1.6.24.

## v1.6.23

- Restored runtime staff credentials after fresh Warden/Guard login responses that do not return PIN.
- Kept the existing remember-device session architecture working.
- Added the central contextual status display helper without changing backend status values.
- Replaced Warden checklist colour boxes with status emoji.
- Bumped frontend, cache, asset and release metadata to v1.6.23.

## v1.6.22

- Fixed authenticated operational record loading for Pelajar, Warden and Guard.
- Required valid role credentials for operational POST `getTodayRecords`.
- Removed silent authenticated fallback to public monitoring records.
- Bumped frontend, cache, asset and release metadata to v1.6.22.

## v1.6.21

- Anonymised the initial Public Monitoring response.
- Separated anonymous GET monitoring from authenticated operational POST records.
- Removed sensitive individual statistics and retained aggregated counts only.
- Bumped frontend, cache, asset and release metadata to v1.6.21.

## v1.6.20

- Hardened the public student directory to `student_id`, `nama` and `kelas` only.
- Removed matric numbers and other student PII from public `getStudents`.
- Made API/GAS requests network-only in the service worker.
- Added automatic cleanup of old eOuting caches.
- Bumped frontend, cache, asset and release metadata to v1.6.20.

## v1.6.16

- Fixed stale Warden/Guard login error toast after successful staff login.
- Hid empty yellow notice/banner when there is no message.
- Bumped PWA cache, asset query strings, footer version, and `version.json`.

## v1.6.15

- Refined Warden utility actions so `Refresh Permohonan` remains the primary action.
- Renamed `Muat Semula Sistem` to `Muat Semula Aplikasi`.
- Moved app reload into a smaller/subtle action area.
- Reduced Warden auto-refresh cadence from 30 seconds to 60 seconds.
- Bumped PWA cache, asset query strings, footer version, and `version.json`.

## v1.6.14

- Added Warden Dashboard auto-refresh.
- Added `Refresh Permohonan`, Warden loading state, and Warden updated timestamp.
- Moved Warden utility buttons closer to the Warden Dashboard.
- Kept footer focused on version text after utility buttons are moved.
- Bumped PWA cache, asset query strings, footer version, and `version.json`.

## v1.6.13

- Added `Senarai Nama Semasa` to Pemantauan Semasa.
- Displayed the WhatsApp-style status icon list inside the monitoring page.
- Added subtle animated status icons for the live name list.
- Bumped PWA cache, asset query strings, footer version, and `version.json`.

## v1.6.12

- Added loading state to Pemantauan Semasa while monitoring records are being fetched.
- Added friendly monitoring error handling that keeps old data visible when refresh fails.
- Made `Sedang Keluar` summary card more prominent when active records exist.
- Added subtle live status animations with `prefers-reduced-motion` support.
- Bumped PWA cache, asset query strings, and `version.json`.

## v1.6.11

- Added status icons to copied Warden name lists:
  - `MENUNGGU_KELULUSAN` = 🟡
  - `DILULUSKAN_WARDEN` = 🟢
  - `KELUAR` = 🚶
  - `SELESAI` = ✅
- Added legend under copied name lists.
- Included `SELESAI` records in copied lists while excluding `DITOLAK_WARDEN`.
- Bumped PWA cache, asset query strings, and `version.json`.

## v1.6.10

- Added `Copy Senarai Nama` button to Warden Checklist Permohonan.
- Added checklist type filters:
  - Semua
  - Outing
  - Bermalam
  - Cuti Semester
  - Kecemasan
- Clipboard output copies names only, with numbering and request-type heading.
- Added clipboard fallback using temporary textarea and `document.execCommand("copy")`.
- Bumped PWA cache, asset query strings, and `version.json`.

## v1.6.9

- Expanded Warden Checklist from Cuti Semester only to all request types.
- Added request type badges and status badges to checklist rows.
- Added request type and status summaries to the checklist.
- Kept pending-row focus behavior for existing approve/reject cards.
- Bumped PWA cache, asset query strings, and `version.json`.

## v1.6.8

- Improved Guard `Refresh Status` visibility before `Sedia Untuk Keluar`.
- Improved Warden Cuti Semester checklist status coverage before it was expanded to all request types.
- Bumped PWA cache, asset query strings, and `version.json`.

## v1.6.7

- Added Guard dashboard `Refresh Status` control.
- Added Guard auto-refresh while Guard session is active.
- Bumped PWA cache and asset query strings to force clients toward the latest frontend.
- Added `version.json` for release visibility.
- Hardened backend validation for staff PIN and active request prevention.

## v1.6.6

- Footer utility/report buttons are now visible only on the Warden screen.
- Landing page, Pelajar, Guard, Pemantauan Semasa, and Statistik no longer show bottom utility/report buttons.
- Utility/report functions remain available when shown to Warden.

## v1.6.5

- Fixed Cuti Semester return time display on record cards.
- `masa_balik_dijangka` values returned as time-only Date/ISO values now display as clean `HH:mm`.
- `tarikh_balik` remains displayed as `dd/MM/yyyy`.

## v1.6.4

- Added central request type form handling for:
  - Outing Biasa
  - Kecemasan
  - Pulang Bermalam
  - Cuti Semester
- Legacy field update functions now route through the central handler.

## v1.6.3

- Fixed Cuti Semester field visibility on the Pelajar form.
- Required Cuti Semester fields are shown and fillable:
  - Tarikh Keluar / Tarikh Mula Cuti
  - Tarikh Pulang Ke Asrama
  - Masa Dijangka Pulang Ke Asrama
  - Telefon Waris
  - Hubungan Waris

## v1.6.0 - v1.6.2

- Added Cuti Semester request type.
- Cuti Semester uses existing `OUTING_REQUESTS` columns without spreadsheet header changes.
- Improved student refresh and active page refresh behavior.
- Warden can see future-dated active Cuti Semester records after backend filtering update.
