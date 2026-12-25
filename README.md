# Rumah Tropis 8×16m — Dreamhouse 3D

Visualisasi arsitektur rumah 2 lantai tropis minimalis interaktif dibangun dengan **React + TypeScript + Vite + Tailwind CSS + React Three Fiber (Three.js)**.

## Fitur Utama

- **Denah 2 Lantai Lengkap (8m × 16m, ±165 m²)**:
  - **Lantai 1**: Carport & EV Charger, Foyer & Pintu Utama berengsel, Ruang Tamu formal (tanpa TV), Kamar Utama menghadap taman tengah, Taman Tengah (void 2 lantai dengan opsi `Tropis`, `Kolam Koi`, & `Zen`), Dapur Letter-L & Ruang Makan, Wastafel luar cermin LED, Kamar Mandi Lt. 1, serta Tangga 17 trap dengan 6 modul lemari bawah tangga penuh.
  - **Lantai 2**: Ruang TV & Keluarga (Smart TV 65" landscape & jendela panorama tanpa balkon), Reading Nook, Ruang Office (2 meja kerja), Kamar Tidur 2, Kamar Mandi Lt. 2, dan Ruang Cuci & Jemur semi-outdoor menghadap persawahan belakang.
- **Lingkungan Sekitar (`Neighborhood`)**:
  - Jalan lingkungan beraspal dengan trotoar, kanstin, marka jalan, pohon peneduh, dan lampu PJU malam.
  - Rumah tetangga sekitar dengan jendela hangat menyala saat malam *(tetangga barat otomatis tersembunyi pada mode `Potongan 3D` agar pandangan potongan tetap terbuka lega)*.
  - Persawahan Indonesia lengkap dengan parit irigasi, jembatan kayu, petak sawah bertingkat (padi muda/dewasa/menguning/berair), saung sawah, pohon kelapa, dan perbukitan latar.
- **3 Mode Kamera**:
  - **Mode Orbit**: Eksplorasi bebas (`Potongan 3D`, `Fasad Utuh`, `Hanya Lantai 1`, `Hanya Lantai 2`), denah interaktif 2D, kustomisasi warna cat/kayu, gaya taman, skylight, bukaan pintu geser, dan simulasi pencahayaan pagi–malam.
  - **Mode Game**: Jalan-jalan orang pertama (`WASD`/Panah, drag mouse 360°, `Q/E`, `Shift` lari, teleport ruangan).
  - **Video Tour 90 Detik + Ekspor MP4 HD**: Dimulai dari **Kerangka CAD Blueprint** (`EdgesGeometry`), sapuan vertikal halus (**GPU clipping plane** + cincin pindai cyan) ke rumah solid, keliling 360° rumah & persawahan, masuk/keluar tiap ruangan melewati **8 pintu beranimasi**, hingga transisi **Siang → Senja → Malam Berbintang**. Mendukung Play/Pause, scrub timeline, kecepatan `0.25x–2x`, serta ekspor H.264 `.mp4` (`mp4-muxer` + WebCodecs dengan fallback `MediaRecorder`).

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```

## Tech Stack

- React 18 & TypeScript
- Vite & Tailwind CSS
- Three.js, `@react-three/fiber`, `@react-three/drei`
- `lucide-react` & `mp4-muxer`
