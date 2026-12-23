# eSlot — Hukuman Slot (eOuting ITU)

PWA berasingan untuk memantau **hukuman slot** pelatih SKM OLP: pelatih membuat tugas yang ditentukan HEP (reban atau tugas lain) pada Sabtu/Ahad (pagi hingga tengah hari) dan tidak boleh outing pada hujung minggu tersebut.

| Komponen | Lokasi / versi |
|---|---|
| Frontend eSlot | repo [itumelaka/eslotitu](https://github.com/itumelaka/eslotitu) → https://itumelaka.github.io/eslotitu/ |
| Backend | `gas/Code.gs` repo ini, blok `eSLOT — HUKUMAN SLOT`; tab Sheets `HUKUMAN_SLOT` (dicipta automatik) |
| Deployment GAS | deployment production sedia ada, **Version 30** (23 Dis 2026) |
| Integrasi eOuting | `assets/hukuman-slot.js?v=5` (cache shell `eouting-cache-v2.4.0-r42`) |

## Peranan
- **HEP** (warden_id bermula `HEP-`) dan **Admin**: tetapkan slot dan tugas, Tukar Tugas / Selesai / Tidak Hadir / Slot Ganti / Batal.
- **Warden**: pantau dashboard sahaja (view-only). Ditetapkan pemilik projek 19 Dis.
- **Pelatih**: log masuk (student_id + no_matrik) dan lapor diri.

## Flow pelatih
1. **Lapor diri** di Unit Biosekuriti (2°23'08.0"N 102°05'12.6"E): selfie + GPS, radius 150 m, 06:00–12:00.
2. **Gambar bertugas** dalam reban (pilih reban 1–10).
3. **Gambar habis kerja** sebelum 14:00.

Tugas **selain reban**: lapor diri di tempat tugas (dalam 1 km dari Unit Biosekuriti) dan tiada nombor reban. Tugas disimpan dalam kolum `tugas`; kosong = reban.

Tiada pengesahan staf diperlukan. Setiap tahap dihantar ke Telegram (bot & group eOuting yang sama).

## Automatik
- Tidak lapor sebelum 12:00 → `TIDAK_HADIR` + **slot ganti** hujung minggu kosong berikutnya.
- Tiada gambar habis sebelum 14:00 → `TIDAK_LENGKAP`.
- Diproses setiap kali data dibaca; trigger jam `installHukumanSlotTrigger` belum dipasang.
- Batal slot asal **tidak** membatalkan slot gantinya; batalkan slot ganti secara berasingan.

## Integrasi eOuting
- `submitRequest` → `assertNotHukumanSlot_`: permohonan yang bertindih hujung minggu slot ditolak (kecuali `KECEMASAN`, `CUTI_SEMESTER`). Slot `DIBATALKAN` tidak dikira.
- Pelajar: tag "⚠️ HUKUMAN SLOT" pada nama, banner merah, jenis outing lain dimatikan.
- Pengumuman bergerak **"SLOT MINGGU INI"** di page depan eSlot dan eOuting (sebelum & selepas log masuk), data awam `GET ?action=getHukumanTicker` (nama, kelas, tarikh hujung minggu ini sahaja).
- Ticker dipaksa bergerak walaupun OS set *reduce motion* (glass.css mematikan animasi dalam `#accessScreen`).

## API
| Action | Siapa |
|---|---|
| `getHukumanSlotStatus`, `hukumanStudentAction` | pelatih |
| `getHukumanDashboard`, `getHukumanPengumuman` | staf (Warden/HEP/Admin) |
| `createHukumanSlot`, `updateHukumanSlot` | HEP/Admin |
| `getHukumanTicker` (doGet) | awam |

## Status 19 Dis 2026
- PASS: live ticker eSlot & eOuting dengan slot sebenar; dashboard Warden live; header eSlot hijau + oren; ikon PWA "eS".
- NOT VERIFIED: flow lapor diri pelatih dengan fon sebenar, Telegram gambar, trigger jam.
