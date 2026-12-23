# Project Status eOuting ITU

Checkpoint dokumentasi: **4 Oktober 2026**. Production kekal GitHub Pages + GAS/Google Sheets; **tiada cutover D1**. Bukti runtime di bawah datang daripada semakan sesi bertarikh, bukan remote check yang dijalankan semula ketika audit dokumentasi. Source pada permulaan audit: main/HEAD dan origin/main `1e46eb3`.

## v3.0.2 — 23 Disember 2026

| Item | Status |
|---|---|
| Frontend v3.0.2 / cache r44 (GAS kekal Version 30) | Dalam `main` |
| Full suite `node --test tests/*.test.js` | PASS |
| Kad pelajar Admin, data contoh (ujian tempatan) | PASS |
| v3.0.1: pulih sesi pelajar di Chrome, live, akaun ujian | PASS |
| Fon sebenar | NOT VERIFIED |

## v3.0.1 — 23 Disember 2026

| Item | Status |
|---|---|
| Frontend v3.0.1 / cache r43 (GAS kekal Version 30) | Dalam `main` |
| Full suite `node --test tests/*.test.js` | PASS |
| Ujian mock: sesi pelajar 4.4 → 2.4 saat; Warden/Guard/log masuk tidak berubah | PASS |
| Fon sebenar dengan data Google sebenar | NOT VERIFIED |

## v3.0.0 — 23 Disember 2026

Production semasa ialah **eOuting V3** (GAS Version 30, cache r42). Seksyen di bawah yang menyebut "V3 Worker/D1", staging atau mirror ialah **sejarah**; eksperimen itu dihentikan dan projek GAS staging ditutup.

## v2.5.6 — 23 Disember 2026 (milestone)

| Item | Status |
|---|---|
| GAS production Version 29 (deployment sedia ada, URL kekal) | PASS — kod live sepadan dengan `gas/Code.gs` |
| Frontend v2.5.6 / cache r41 di GitHub Pages | PASS |
| Full suite `node --test tests/*.test.js` | **1024 PASS / 0 FAIL** |
| Tolak: sebab wajib, disimpan, kad *Permohonan Ditolak* pada pelajar (live) | PASS |
| Grab: mohon tanpa plat → lulus → keluar → **isi plat selepas keluar** → masuk (live) | PASS |
| Guard: "GRAB – plat belum diisi", plat muncul melalui auto refresh, carian no. plat (live) | PASS |
| Guard: *Batal* catatan masuk tidak mengesahkan masuk; loading Sahkan Masuk (live) | PASS |
| Warden: popup pengesahan Luluskan, termasuk *Batal* (live) | PASS |
| Guard: Kenderaan Dibenarkan Masuk Hari Ini dengan data sebenar (live) | PASS |
| Makluman di tengah skrin pada PC (live) | PASS |
| Tukar Plat Grab (plat kedua); *Batal* pada popup sebab tolak | NOT VERIFIED live — ujian kod sahaja |
| Telegram "Sebab Ditolak" dan "NO. PLAT GRAB DIISI" | NOT VERIFIED — menunggu semakan pengguna |
| Cuti Krismas keluar/masuk selepas 5:00 petang; Telegram Krismas format baharu | NOT VERIFIED |
| Selfie pulang; fon sebenar; Grab sebenar | NOT VERIFIED |

- Dua known failures lama telah ditutup: kedua-dua ujian mengimbas terlalu luas dalam `Code.gs`, lalu terkena modul LI Luar, Sekatan dan Hukuman SLOT. Skop ujian dibetulkan; kod aplikasi tidak berubah.
- Rekod operasi disimpan dalam cache GAS sehingga 20 saat, jadi status pada skrin lain boleh lewat seketika selepas tindakan.
- Rekod permohonan akaun ujian telah dikosongkan. `AUDIT_LOG` dikekalkan, dan kedua-dua akaun ujian tidak aktif.

## v2.5.2 — 23 Disember 2026

| Item | Status |
|---|---|
| GAS production Version 27 (deployment sedia ada, URL kekal) | PASS — deployed, endpoint menjawab |
| Frontend v2.5.2 / cache r37 | Dalam `main` |
| Full suite `node --test tests/*.test.js` | 1006 PASS / 2 known FAIL (1008 jumlah) |
| Cuti Semester: mohon → lulus + kenderaan → keluar → masuk (akaun ujian, live) | PASS |
| Cuti Krismas: mohon → lulus tanpa kenderaan; keluar sebelum 5:00 petang ditolak (live) | PASS |
| Batal oleh pelajar; masa 5:00 pagi ditolak; telefon waris kekal 0 (live) | PASS |
| Telegram mohon, batal dan masuk | PASS — disahkan pengguna |
| *Batal* catatan masuk, loading Guard, popup pengesahan Warden selepas pembetulan | NOT VERIFIED live — ujian kod sahaja |
| Cuti Krismas keluar/masuk selepas 5:00 petang; Telegram Krismas format baharu | NOT VERIFIED |
| Selfie pulang; fon sebenar | NOT VERIFIED |

Tetapan Cuti Krismas ketika semakan: keluar hari Rabu sahaja, mulai 17:00, *Tarikh balik* wajib. Cuti Semester tiada had hari/masa keluar. HEP/Admin menentukan tetapan ini dalam Tetapan Outing. Butiran: [Changelog](CHANGELOG.md).

## Frontend LI Luar r31 — 18 Disember 2026

Release source: [adfa0ceff5efa70db6c813e4f196ea8d34323d00](https://github.com/itumelaka/eouting/commit/adfa0ceff5efa70db6c813e4f196ea8d34323d00), base `110a7b0`; frontend sahaja.

| Item | Status |
|---|---|
| Patch 19 fail, git am, syntax kedua-dua JS | PASS |
| Full suite `node --test tests/*.test.js` | 986 PASS / 2 known FAIL (988 jumlah) |
| Live index: `dialog.js?v=3`, `li-luar.js?v=7` | PASS |
| Live service worker: `eouting-cache-v2.4.0-r31` | PASS |
| Hash kedua-dua JS live vs local yang diuji | PASS |
| Popup/loading pada telefon pelajar sebenar; selfie dan GPS E2E; Telegram | NOT VERIFIED |
| QR infografik dengan kamera sebenar | NOT VERIFIED |

Dua ujian gagal yang pemilik nyatakan telah gagal pada base:
- `trusted read enforces batch limit, full-image size and safe failures`
- `dry-run builds inspectable batches without Telegram, audit writes, row mutation or trigger installation`

Tiada kegagalan tambahan dalam run r31. Tiada independent baseline rerun dalam sesi patch. Tiada perubahan GAS, Google Sheet atau deployment GAS. Infografik pelajar A1 landscape telah disediakan, dengan panduan teks di [LI Luar](LI_LUAR.md).

## v2.5.0 — 15 Disember 2026

| Item | Status |
|---|---|
| Tema Navy #152E40 + Lime #CEFF52 untuk semua page | PASS — imbasan kontras mock 0 isu, screenshot disemak |
| Tests | PASS — 985/988 (3 kegagalan sedia ada) |
| Rupa di fon/iPad sebenar dengan data live | NOT VERIFIED |

## v2.4.9 — 14 Disember 2026

| Item | Status |
|---|---|
| GAS production Version 20 (masa keluar, Tutup Rekod, pin peta) | PASS — deployed, endpoint menjawab |
| Frontend `main` v2.4.9 / cache r26 di GitHub Pages | PASS |
| Carian peta, pin dan GPS di Chrome PC | PASS — diuji bersama pengguna |
| Permohonan sebenar dengan pin / masa keluar; kad Warden & Telegram dengan data sebenar | NOT VERIFIED |
| Admin Tutup Rekod pada rekod sebenar | NOT VERIFIED |
| Popup 3D di flow Guard Keluar/Masuk & LI Luar di fon | NOT VERIFIED |
| Scroll di atas peta menggerakkan peta, bukan page | Isu diketahui, belum dibaiki |

Butiran: [Changelog 2026-12-14](CHANGELOG.md).

## Modul LI Luar — 11 Disember 2026

| Item | Status |
|---|---|
| GAS production Version 13 (LI Luar + GPS 100 m) | PASS — deployed, endpoint menjawab |
| Frontend `li-luar.js?v=5` di GitHub Pages | PASS |
| Admin tick pelajar, kad pelajar dipaparkan | PASS — disahkan pengguna |
| Selfie/Drive, Telegram, `LI_LUAR_LOG`, GPS di fon sebenar, trigger 12 malam | NOT VERIFIED |

Butiran: [LI Luar](LI_LUAR.md).

## Production live dan mirror staging — 4 Oktober 2026

| Comparison sekitar 12:40 MYT | Jumlah |
|---|---:|
| Production request | 424 |
| D1 snapshot request | 412 |
| ID bersama | 397 |
| Production sahaja | 27 |
| D1 sahaja | 15 |
| Row bersama exact pada comparison live | 395 |
| Row bersama berbeza | 2 |

Dua perbezaan terdiri daripada satu perubahan lifecycle dan satu isu serialization `catatan`: nilai numerik mentah sepadan, tetapi paparan sel Sheets bertipe TIME berbeza daripada string numerik D1. Ia belum dianggap exact-row PASS atau pembetulan database. Daripada **14 production KELUAR**, **13 tiada dalam D1** dan **1 masih MENUNGGU_KELULUSAN dalam D1**. Counts ini terikat pada waktu semakan; snapshot tidak dijamin kekal current.

- GAS operational mirror deployed **Version 6** disahkan menunjuk spreadsheet production. `mirrorOutingRequestFromD1` mengemas kini snapshot penuh ID sedia ada tanpa freshness/version guard. **Tiada bukti stale overwrite telah berlaku.** Version ini berasingan daripada nombor version projek trusted photo adapter QA.
- `MIRROR_RETRY_QUEUE` mempunyai **0 row sebelum deploy gate**; ini bukan bukti queue semasa masih kosong.
- `OPERATIONAL_MIRROR_ENABLED=false` deployed pada **Worker staging sahaja**, Version ID `8e835591-1d6d-4c48-bf0f-a6cb90d193b1`. Cron **13:05:26 MYT** menghasilkan `OUTING_REQUEST_MIRROR_RECONCILIATION_SKIPPED`; processed/succeeded/failed semuanya **0**.
- Direct mirror gate **local-tested**, belum live mutation-tested. Mutation utama D1 masih berjalan; ID mutation baharu atau gagal dikekalkan/enqueued dalam retry queue. Reconciliation disabled tidak membaca/memadam queue atau menandakan mirror berjaya. Kegagalan write queue kekal risiko operasi yang perlu dipantau.
- Jangan enable semula sebelum **sasaran mirror dan queue direconcile**, termasuk freshness state production. Rollback Worker kepada kod lama tanpa gate boleh mengaktifkan penghantaran semula.
- Implementation gate: **focused 164/164 PASS**, syntax dan diff-check PASS; ini bukan full suite semasa. Production GAS/Sheets tidak dimutasi dalam sesi ini; tiada sync/import/cutover dibuat.
- Diagnostic GAS sementara telah dibackup dan dikeluarkan daripada source local, termasuk route/wrapper QA sementara; private `runProfilePhotoMetadataDiagnostic_()` sedia ada kekal. **Tiada GAS deploy dibuat** untuk repair/cleanup diagnostic ini.

## Reconciliation rehearsal — 4 Oktober 2026

PASS terhad kepada CSV sumber rehearsal dan snapshot staging tempatan, **bukan parity production terkini atau kelulusan cutover**. JSON staging disahkan valid dan `success=true` sebelum comparison. Matching ID ordinal case-sensitive; tiada trim, case/Unicode conversion atau timestamp reformat di luar mapping.

| Dataset | Bukti sepadan | Tambahan staging / had bukti |
|---|---|---|
| Profil STUDENTS | 34/34 pada snapshot terdahulu | Profil penuh belum diambil semula 4 Oktober |
| Metadata foto 4 Oktober | 34/34 pelajar; 32/32 rujukan sumber | 3 pelajar + 1 rujukan foto tambahan; bukan verification akses/binari Drive |
| OUTING_REQUESTS 4 Oktober | 397/397 pada semua 39 medan mapping | 15 tambahan; jumlah staging 412; missing/mismatch/duplicate ID 0 |
| AUDIT_LOG 4 Oktober | 3097/3097 occurrences, semua 8 medan, ordinal multiset | 117 tambahan; jumlah staging 3214; missing/duplicate keys/schema violations 0 |

Metadata foto tiada duplicate ID, placeholder `GAS_MANAGED` atau pasangan metadata tidak lengkap. Audit menormalkan NULL kepada empty string **untuk kolum nullable sahaja**, mengekalkan duplicate multiplicity; `staging_rowid` dikecualikan daripada key. Count 3214 sahaja bukan bukti parity.

Lima mismatch `tujuan` eksport pertama berpunca daripada encoding output PowerShell. Eksport semula dengan `Console.OutputEncoding` UTF-8 membuktikan **U+00B2** dan **5/5 sepadan**; tiada pembetulan database dibuat dalam sesi ini.

Sumber local: CSV `proxy/students_production_snapshot.csv`, `proxy/outing_requests_production_snapshot.csv`, `proxy/audit_log_production_snapshot.csv` dan mapping `proxy/generate_outing_requests_rehearsal.ps1`. Snapshot TEMP luar repo: `eouting_photo_staging_20261004.json`, `eouting_requests_staging_utf8_20261004.json`, `eouting_audit_staging_20261004.json`. Profil penuh memakai snapshot terdahulu `proxy/students_staging_snapshot_full.json`. Artefak rehearsal local ini tidak menjadi source executable/deploy dan tidak semestinya tersedia dalam clone baharu. Kewujudan SQL sahaja bukan bukti import.

**371 request ialah checkpoint 25 September**; **397 ialah sumber rehearsal Oktober**; **424 ialah production live pada waktu comparison 4 Oktober**. Tambahan staging belum diklasifikasikan sebagai data cutover atau QA melalui counts sahaja.

## Kod tersedia, deployed dan E2E

Source Worker/frontend kini memetakan login Admin, roster Admin/Warden/Guard, staff create/update/toggle, config, Guardian Contact, return-selfie dan trusted photo actions kepada route D1 staging. Ini membatalkan dakwaan lama bahawa route Admin/Guardian/return-selfie tiada; **route tersedia tidak membuktikan seluruh deployment, E2E parity atau kesediaan cutover**. Flow yang belum dipetakan masih boleh menggunakan GAS/hybrid.

- September: lifecycle Student/Warden/Guard, async mirror/retry dan No-Guard mempunyai QA staging manual yang direkod dalam [Changelog](CHANGELOG.md). QA mirror lama tidak membenarkan penghantaran semasa gate disabled.
- Canonical LI UNISZA: `kelas=LI`, `institution_code=UNISZA`, directory `GROUP:LI:UNISZA`; hanya LI institution-aware dan non-LI memerlukan institution kosong. Prefix ID migration-only. Legacy `kelas=UNISZA` perlu verification row sebelum transform; bukan conversion pukal.
- Production V2 photo upload/thumbnail/full/removal telah mempunyai smoke QA terdahulu; trusted D1 photo QA di bawah ialah boundary berasingan dan tidak membuktikan metadata production terkini.

## Phase 6C / trusted photo migration — kemas kini 28 September 2026

**Sempadan status:** production masih menggunakan GAS/Google Sheets; tiada production cutover; rehearsal staging bukan pemindahan authority production. Staging D1 bukan replika production (snapshot 25 September: production `STUDENTS` 34 dan `OUTING_REQUESTS` 371; staging mengandungi rekod QA tambahan). Google Sheets ialah authority sumber migrasi production; selepas cutover yang belum dilaksanakan, D1 disasarkan menjadi satu-satunya authority metadata operasi/foto dan Sheets menjadi downstream mirror/reporting/audit. Binari foto kekal di folder Google Drive private, bukan di D1/Sheets.

**Bukti yang boleh disemak dalam repo:** kod trusted READ/UPLOAD/REMOVE dan HMAC adapter (checkpoint `16ea4f0 feat: add trusted profile photo removal`), migration `proxy/d1/007_photo_operations.sql` dan regression tests berkaitan. Keputusan ujian terdahulu Worker proxy **104/104 PASS** dan trusted photo adapter **7/7 PASS** ialah bukti contract setempat pada checkpoint READ/UPLOAD; ia bukan ukuran baharu untuk REMOVE dan tidak dengan sendirinya membuktikan E2E atau production readiness.

**Bukti staging yang disahkan dalam sesi QA (manual CLI/browser; tidak semuanya repo artifact):** trusted upload berjaya melalui staging Worker → trusted GAS adapter → Drive. D1 `STUDENTS.photo_file_id` menerima **real Google Drive file ID**, `photo_updated_at` dikemas kini, dan jurnal `PHOTO_OPERATIONS` mencapai `COMPLETED`. Trusted READ melalui Worker staging `c3378a8c-43dd-46bd-ad20-672d63e636c8` ke `eOuting ITU Staging Photo Adapter QA` Version 5 menerima HMAC; thumbnail dan foto penuh `QA-A4-001` dipaparkan tanpa `photo_file_id` dalam respons Worker. Satu trusted REMOVE melalui UI Admin staging untuk `QA-A4-001` berjaya: selepas tindakan, kedua-dua medan foto `STUDENTS` kosong; journal `REMOVE` mempunyai ID deterministik `phr_` + 40 hex, `attempts=1`, `COMPLETED`, `last_error` kosong, dan ID/timestamp lama sepadan dengan pra-REMOVE. `AUDIT_LOG` merekod `REMOVE_STUDENT_PROFILE_PHOTO`, `entity_type=STUDENT`, `entity_id=QA-A4-001`, dengan details/request_id kosong; hanya satu REMOVE untuk pelajar QA itu dalam tetingkap tindakan. HTTP 200 mentah bagi REMOVE tidak ditangkap—kejayaan disahkan oleh UI + D1 + journal + audit. Ini ialah E2E **staging sahaja**, bukan pembuktian production atau parity data production. Jangan menyalin metadata/foto production ke fixture QA.

**Kod Phase 6C setempat:** `proxy/staging-worker-base.js` menggunakan D1 `STUDENTS.photo_file_id` / `photo_updated_at` untuk trusted READ dan membentuk request HMAC ke `PHOTO_ADAPTER_UPSTREAM_URL`; browser menerima imej yang di-allowlist, bukan Drive ID/secret. Trusted UPLOAD mempunyai `operation_id` deterministik, `PHOTO_OPERATIONS` (`PENDING` → `CREATED` → `COMPLETED`, atau `RECONCILE_REQUIRED` pada konflik), respons upstream divalidasi, lalu `STUDENTS` dikemas kini melalui CAS terhadap ID/timestamp lama. Trusted REMOVE juga menggunakan HMAC, semakan respons upstream, operasi Drive terikat pada fail lama, CAS untuk mengosongkan metadata, dan journal/audit. GAS trusted handler menyimpan binari di Drive private dan memulangkan real Drive ID kepada Worker bagi UPLOAD; ID itu disimpan dalam D1, bukan placeholder `GAS_MANAGED:PROFILE_PHOTO`. Skema jurnal berada dalam `proxy/d1/007_photo_operations.sql`. Ini menerangkan kod setempat, bukan jaminan skema telah digunakan pada production.

**Manual recovery Phase 6C — implemented, local-tested, staging-verified secara terhad:** Repo kini mempunyai Admin `inspectPhotoOperation` / `recoverPhotoOperation`, signed read-only `probeTrustedPhotoOperation`, keputusan recovery fail-closed dan audit berkorelasi `request_id=operation_id`; tiada mutation Drive diulang semasa recovery. Sebelum staging, ujian recovery 10/10, recovery + trusted adapter 25/25, Worker proxy 108/108 dan full Node 951/951 PASS; syntax Worker/GAS serta `git diff --check` PASS. Staging menggunakan GAS QA adapter Version 6 dan Worker staging `cfe5f7e4-7384-43d6-9d78-3ff2b9de6b42`. Inspection mengesahkan invalid operation ID → 400, unauthenticated → 401, browser-supplied `photo_file_id` → 400, dan respons sah tersanitasi tanpa Drive ID/secret/PIN. Inspection real REMOVE `QA-A4-001` menunjukkan `COMPLETED`, attempts 1, `last_error=null`, `EXPECTED_NEW`, `audit_recorded=false`; audit legacy itu mendahului correlation baharu dan bukan recovery failure.

**Staging fault case sintetik:** Operasi REMOVE `phr_ffffffffffffffffffffffffffffffffffffffff` bagi `QA-A4-001` bermula `CREATED`, attempts 1, `EXPECTED_NEW`, audit belum berkorelasi. Satu manual `recoverPhotoOperation` menukarnya ke `COMPLETED`, `audit_recorded=true`, `last_error=null`, tanpa mengubah metadata foto `STUDENTS` yang sudah kosong; tepat satu audit `REMOVE_STUDENT_PROFILE_PHOTO` mempunyai `request_id=operation_id`, `entity_type=STUDENT`, `entity_id=QA-A4-001`. Retry recovery pada operasi `COMPLETED` berjaya tanpa menambah audit atau attempts (masing-masing kekal 1). Ini ialah bukti sesi staging bagi kes sintetik itu, bukan fault injection crash/timeout sebenar atau pembuktian semua recovery path.

**Staging synthetic UPLOAD fail-closed:** Operasi `phu_eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee` bagi `QA-A4-001` bermula `PENDING`, attempts 1, `last_error=null`, expected old photo metadata kosong. Inspection authenticated menunjukkan `EXPECTED_OLD`, `audit_recorded=false`. Manual `recoverPhotoOperation` membuat trusted probe tetapi tidak menemui fail Drive deterministik, lalu memulangkan konflik selamat `PHOTO_RECOVERY_DRIVE_UNVERIFIED`. Journal bertukar ke `RECONCILE_REQUIRED`, `last_error=DRIVE_FILE_NOT_FOUND`, attempts kekal 1. D1 `STUDENTS.photo_file_id` dan `photo_updated_at` kekal kosong; tiada CAS pelajar berjaya, audit count kekal 0 dan recovery tidak memutasi Drive. Ini bukti staging untuk kes sintetik fail-closed sahaja: recovery tidak meneka hasil Drive yang tidak terbukti.

**Staging real UPLOAD recovery success:** Trusted upload sebenar untuk `QA-A4-001` menghasilkan operasi `phu_8957ea977bd48911580169de50cefd5d639c6dda` yang asalnya `COMPLETED`, attempts 1, metadata fail baharu/timestamp `2026-09-28 15:58:52` dalam journal dan `STUDENTS`, serta satu audit berkorelasi. Fault injection terkawal hanya menukar journal `COMPLETED` → `CREATED` dan membuang audit berkorelasi; D1 pelajar, Drive, new file ID/timestamp dan attempts tidak diubah. Inspection menunjukkan UPLOAD `CREATED`, `EXPECTED_NEW`, `audit_recorded=false`, `last_error=null`. Manual recovery dengan signed probe `FOUND_UNIQUE` mengembalikan journal ke `COMPLETED`, `audit_recorded=true`, attempts 1, `last_error=null`, tanpa CAS pelajar kedua atau mutation Drive baharu. Akhirnya journal mempunyai `has_new_file=1` dan timestamp tadi, `STUDENTS.has_photo=1` dengan timestamp sama, serta audit berkorelasi count tepat 1. Ini bukti staging menggunakan operasi sebenar tetapi fault injection terkawal, bukan crash/timeout sebenar.

**Staging real UPLOAD recovery dengan CAS:** Trusted upload sebenar berikutnya untuk `QA-A4-001`, operasi `phu_5a96b4cedd28bc89ef965e0f1eca4dd688d6d9b2`, asalnya `COMPLETED` dengan attempts 1, old timestamp `2026-09-28 15:58:52`, new timestamp `2026-09-28 16:16:18`, dan kedua-dua old/new file metadata tersedia. Fault injection manual terkawal mengembalikan `STUDENTS` ke exact expected-old metadata daripada journal, menukar journal `COMPLETED` → `CREATED` serta membuang audit berkorelasi; Drive dan new file metadata tidak diubah. Inspection authenticated menunjukkan UPLOAD `CREATED`, attempts 1, `last_error=null`, `EXPECTED_OLD`, `audit_recorded=false`. Signed probe `FOUND_UNIQUE` membolehkan manual recovery melakukan CAS sebenar old → new metadata, kemudian `COMPLETED` dan `audit_recorded=true` tanpa mutation Drive baharu. Verification akhir: journal `COMPLETED`, attempts 1, `last_error=null`, new timestamp `2026-09-28 16:16:18`; `STUDENTS.photo_updated_at` sama dan audit berkorelasi count tepat 1. Ini bukti operasi sebenar dengan fault injection manual, bukan crash/timeout sebenar.

**Staging real UPLOAD recovery daripada RECONCILE_REQUIRED:** Operasi `phu_5a96b4cedd28bc89ef965e0f1eca4dd688d6d9b2` yang sudah `COMPLETED` digunakan semula untuk fault injection journal-only: status ditukar ke `RECONCILE_REQUIRED` dan `last_error=D1_CAS_CONFLICT`; `STUDENTS`, Drive dan satu audit berkorelasi tidak diubah. Inspection authenticated menunjukkan attempts 1, `EXPECTED_NEW`, `audit_recorded=true`. Manual `recoverPhotoOperation` berjaya mengembalikan journal ke `COMPLETED`, `last_error=null`, dengan signed probe dan tanpa CAS pelajar kedua, mutation Drive baharu atau audit pendua. Timestamp foto pelajar/journal kekal `2026-09-28 16:16:18`; audit count kekal tepat 1. Ini membuktikan sambungan manual daripada kuarantin apabila postcondition sudah boleh dibuktikan, melalui fault injection terkawal—bukan real timeout/crash atau cron.

**Real staging timeout recovery — verified:** UPLOAD `phu_068647d1172759ae0153d33f4d24cf3351c772dc` bagi `QA-A4-001` diuji dengan fault injection timeout selepas Drive create. Worker merekod `PENDING`, attempts 1 dan `last_error=UPSTREAM_OUTCOME_UNKNOWN`; inspection authenticated menunjukkan `EXPECTED_OLD` dan `audit_recorded=false`. Manual `recoverPhotoOperation` kemudian memulihkan operasi ke `COMPLETED`, attempts kekal 1, `last_error=null`, `new_photo_updated_at=2026-09-28 19:28:50` dan audit berkorelasi count tepat 1. QA-only timeout hook dibuang semula selepas verification.

**Belum siap / gate sebelum production:** automatic/cron recovery belum implemented/diaktifkan; real perubahan state Drive selepas kuarantin masih belum diuji. Status Drive `isTrashed=true` selepas real E2E REMOVE belum disahkan secara bebas, dan duplicate trusted REMOVE adapter E2E belum diuji. Cleanup manual old-photo telah disahkan E2E pada staging, tetapi rollout production dan cleanup automatik belum dibuat. Production belum cutover ke D1; import rehearsal staging tidak memindahkan authority production. Production GAS/deployment tidak disentuh dalam QA ini. Masih perlu fresh pre-flight production, invariant lifecycle/roster dan rollback rehearsal; 34 pelajar/371 permohonan ialah snapshot September, bukan sasaran parity production terkini. E2E staging tidak menggantikan reconciliation production.

**Cleanup foto lama — implemented dan staging E2E verified:** Endpoint Admin manual `cleanupPreviousProfilePhoto` dan GAS trusted `cleanupTrustedPreviousProfilePhoto` berjalan selepas UPLOAD `COMPLETED`. Browser menghantar admin auth dan operation ID sahaja; Worker mengambil ID Drive daripada journal, mensyaratkan foto baharu masih authoritative dalam D1, dan GAS mengesahkan HMAC, folder terus serta MIME sebelum trash old file. Ujian setempat sebelum deployment: focused 141/141, full regression 959/959, syntax dan `git diff --check` PASS. QA GAS project `eOuting ITU Staging Photo Adapter QA` (Version 7) dan Worker staging `2d87c662-f04c-4217-979c-96a7bd88de52` digunakan untuk E2E sebenar pada UPLOAD `phu_5a96b4cedd28bc89ef965e0f1eca4dd688d6d9b2`, pelajar `QA-A4-001`. Sebelum cleanup, journal `COMPLETED`, attempts 1, `last_error=null`, old/new file wujud, timestamp baharu journal dan `STUDENTS` `2026-09-28 16:16:18`, serta audit cleanup count 0. Panggilan pertama memulangkan `TRASHED`/`audit_recorded=true`; retry memulangkan `ALREADY_TRASHED`/`audit_recorded=true`. Journal kekal `COMPLETED`, attempts 1, `last_error=null`; timestamp D1 tidak berubah dan audit cleanup kekal tepat satu. Ini membuktikan retry selepas cleanup berjaya, bukan fault injection audit failure E2E. `.clasp.qa.json` sementara menghala ke projek QA berasingan; `.clasp.json` utama tidak diubah. Tiada cleanup automatik/cron atau rollout production.

**Insiden LI UNISZA production dan klasifikasi:** dua permohonan `PULANG_BERMALAM` pelajar LI yang belum pulang fizikal pernah dilaporkan memaparkan `Sudah Pulang` pada dashboard dan Sheet; punca lifecycle tidak dibuktikan oleh kerja Phase 6C ini dan perlu diaudit berasingan. Jangan mengaitkannya secara automatik dengan kategori LI. Di samping itu, rekod legacy boleh menggunakan `kelas=UNISZA` sebagai kumpulan teratas; itu tidak selaras dengan model kanonik. Ketika transform migration, hanya row yang disahkan memang pelajar LI UNISZA boleh dipetakan kepada `kelas=LI`, `institution_code=UNISZA`; jangan ubah secara pukal tanpa semakan row. `LI` ialah satu-satunya kumpulan institution-aware; non-LI perlu `institution_code` kosong. Pembetulan staging yang terdahulu bukan production migration.

## Baki wajib sebelum cutover

1. Fresh pre-flight sumber production yang konsisten dan bertarikh, termasuk profil/config/request/audit/foto; tetapkan window perubahan serta authority semasa reconciliation.
2. Selesaikan perbezaan lifecycle, missing production requests dan serialization catatan berdasarkan jenis sel/mapping; classify 3 pelajar, 15 request, 117 audit dan 1 photo reference tambahan staging.
3. Verify invariant lifecycle/roster termasuk 14 KELUAR dan canonical LI UNISZA; audit insiden lifecycle LI terdahulu tanpa menganggap kategori sebagai punca.
4. Reconcile sasaran mirror dan setiap ID queue sebelum keputusan enable; tentukan freshness/version protection atau sasaran terasing. Direct gate live mutation QA masih belum dibuat.
5. Lengkapkan gate foto/flow yang terbuka di atas dan bukti parity setiap route/role; route/code/tests sahaja tidak menutup E2E gate.
6. Jalankan rollback rehearsal dan verify hasil restore, privacy, permissions, logs dan production freeze/cutover plan sebelum Go/No-Go.

Langkah seterusnya: sediakan fresh pre-flight read-only yang konsisten sambil mirror staging kekal disabled; jangan reimport atau membetulkan state melalui mirror lama.

## Sejarah dan enhancements

Close-out production **27 Ogos 2026**: v2.4.0, frontend/cache r21, GAS Version 57 dan full regression **744/744** pada tarikh itu. Angka/version itu bukan verification runtime 4 Oktober. Fasa 1–6 V2, date window, dynamic login, Current Hostel Residents dan PERF-01 telah production-verified pada milestone masing-masing. Sejarah deployment, rollback dan hasil suite terdahulu disimpan dalam [Changelog](CHANGELOG.md); backlog future dipisahkan dalam [TODO](TODO.md).

Runbook: [Deployment](DEPLOYMENT.md), [Release Checklist](../RELEASE_CHECKLIST.md), [Local QA](LOCAL_DEV.md), [Security](SECURITY.md). Dokumen ini tidak memberi kebenaran deployment atau mutation.
