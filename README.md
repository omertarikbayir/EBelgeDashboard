# E-Belge Dashboard | E-Document Dashboard

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-yellow.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-cyan.svg)](https://tailwindcss.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.x-black.svg)](https://socket.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> 🇹🇷 Türkçe | 🇬🇧 English | React 18 | TypeScript | Vite | Chart.js | Socket.io

---

## 🇹🇷 Türkçe

### Proje Özeti

**E-Belge Dashboard**, modern e-belge izleme ihtiyaçları için geliştirilmiş responsive bir dashboard uygulamasıdır. Gerçek zamanlı WebSocket güncellemeleri, etkileşimli Chart.js grafikleri, filtreleme/sıralama özellikli tablolar, PDF önizleme ve GİB entegrasyon durum göstergeleri içerir.

### Kullanım Senaryoları

- e-Fatura ve e-İrsaliye belgelerinin anlık takibi
- GİB entegrasyon durum izleme
- Belge istatistikleri ve grafiksel raporlama
- PDF belge önizleme
- Çoklu belge filtreleme ve sıralama

### Kullanılan Teknolojiler

| Teknoloji | Sürüm | Amaç |
|-----------|-------|------|
| React | 18.x | UI kütüphanesi |
| TypeScript | 5.x | Tip güvenliği |
| Vite | 5.x | Hızlı geliştirme ve build |
| Chart.js | 4.x | İnteraktif grafikler |
| Socket.io-client | 4.x | Gerçek zamanlı veri akışı |
| Axios | 1.x | REST API iletişimi |
| Tailwind CSS | 3.x | Responsive ve modern UI |
| Framer Motion | 11.x | Akıcı animasyonlar |

### Proje Yapısı

```
EBelgeDashboard/
│   .gitignore
│   eslint.config.js
│   index.html
│   LICENSE
│   package-lock.json
│   package.json
│   postcss.config.js
│   README.md
│   tailwind.config.js
│   tsconfig.app.json
│   tsconfig.json
│   tsconfig.node.json
│   vite.config.ts
│
├───public/
│       favicon.svg
│       icons.svg
│
└───src/
    │   App.css
    │   App.tsx
    │   index.css
    │   main.tsx
    │
    ├───assets/
    │       hero.png
    │       react.svg
    │       vite.svg
    │
    └───components/              # Yeniden kullanılabilir bileşenler
```

### Özellikler

| Özellik | Açıklama |
|---------|----------|
| ✅ **Gerçek Zamanlı Güncellemeler** | Socket.io ile anlık belge durum değişiklikleri |
| ✅ **İnteraktif Grafikler** | Chart.js ile belge istatistikleri |
| ✅ **Gelişmiş Tablo** | Filtreleme, sıralama ve arama özellikli belge listesi |
| ✅ **GİB Durum Göstergeleri** | Renk kodlu badge'ler ve heartbeat simülasyonu |
| ✅ **PDF Önizleme** | Modal içinde iframe ile basit önizleme |
| ✅ **Responsive Tasarım** | Tailwind CSS ile mobil uyumlu |
| ✅ **Akıcı Animasyonlar** | Framer Motion ile geçiş efektleri |
| ✅ **Tip Güvenliği** | TypeScript ile tam tip desteği |

### Hızlı Başlangıç

#### 1. Projeyi Klonla

```bash
git clone https://github.com/omertarikbayir/EBelgeDashboard.git
cd EBelgeDashboard
```

#### 2. Bağımlılıkları Yükle

```bash
npm install
```

#### 3. Geliştirme Sunucusunu Başlat

```bash
npm run dev
```

#### 4. Production Build

```bash
npm run build
```

### WebSocket Bağlantısı

Uygulama, gerçek zamanlı güncellemeler için Socket.io kullanır:

```typescript
// WebSocket bağlantısı örneği
import io from 'socket.io-client';

const socket = io('http://localhost:3001');

socket.on('documentUpdate', (data) => {
  console.log('Belge güncellendi:', data);
});

// Belge durumu değişikliklerini dinle
socket.on('statusChange', ({ documentId, status }) => {
  updateDocumentStatus(documentId, status);
});
```

### API Kullanımı (Axios)

```typescript
// Axios ile API çağrısı örneği
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
});

// Belgeleri getir
const fetchDocuments = async () => {
  const response = await api.get('/documents');
  return response.data;
};

// Belge detayını getir
const fetchDocumentDetail = async (id: string) => {
  const response = await api.get(`/documents/${id}`);
  return response.data;
};
```

### Tablo Özellikleri

- **Filtreleme:** Belge tipi, tarih aralığı, durum
- **Sıralama:** Tarih, tutar, durum
- **Arama:** Belge numarası, gönderici/alıcı adı

### Gelecek Geliştirmeler

- [ ] react-pdf ile daha gelişmiş PDF önizleme
- [ ] TanStack Table ile profesyonel tablo yönetimi
- [ ] E-imza entegrasyonu
- [ ] Arşiv yönetimi
- [ ] Detaylı raporlama sayfaları
- [ ] Dark mode desteği

---

## 🇬🇧 English

### Project Summary

**E-Belge Dashboard** is a responsive dashboard application developed for modern e-document monitoring needs. It features real-time WebSocket updates, interactive Chart.js visualizations, advanced tables with filtering/sorting, PDF preview, and GİB integration status indicators.

### Use Cases

- Real-time tracking of e-Invoice and e-Dispatch documents
- GİB integration status monitoring
- Document statistics and graphical reporting
- PDF document preview
- Multi-document filtering and sorting

### Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI library |
| TypeScript | 5.x | Type safety |
| Vite | 5.x | Fast development & build |
| Chart.js | 4.x | Interactive charts |
| Socket.io-client | 4.x | Real-time data streaming |
| Axios | 1.x | REST API communication |
| Tailwind CSS | 3.x | Responsive modern UI |
| Framer Motion | 11.x | Smooth animations |

### Project Structure

```
EBelgeDashboard/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── assets/
    └── components/
```

### Features

| Feature | Description |
|---------|-------------|
| ✅ **Real-time Updates** | Live document status changes via Socket.io |
| ✅ **Interactive Charts** | Document statistics with Chart.js |
| ✅ **Advanced Table** | Filtering, sorting and search |
| ✅ **GİB Status Indicators** | Color-coded badges with heartbeat simulation |
| ✅ **PDF Preview** | Simple iframe-based modal preview |
| ✅ **Responsive Design** | Mobile-friendly with Tailwind CSS |
| ✅ **Smooth Animations** | Transition effects with Framer Motion |
| ✅ **Type Safety** | Full type support with TypeScript |

### Quick Start

```bash
# Clone repository
git clone https://github.com/omertarikbayir/EBelgeDashboard.git
cd EBelgeDashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
```

### WebSocket Connection

```typescript
import io from 'socket.io-client';

const socket = io('http://localhost:3001');

socket.on('documentUpdate', (data) => {
  console.log('Document updated:', data);
});
```

### API Usage (Axios)

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

const fetchDocuments = async () => {
  const response = await api.get('/documents');
  return response.data;
};
```

---

## 📝 Notlar | Notes

- Bu proje **modern frontend** yetkinliklerini göstermek için geliştirilmiştir | This project is developed to demonstrate **modern frontend** skills
- WebSocket mock için ayrı bir server başlatılması gereklidir | A separate server is required for WebSocket mock
- Production'da TanStack Table ve react-pdf önerilir | TanStack Table and react-pdf recommended for production

---

## 📄 Lisans | License

MIT License - detaylar için [LICENSE](LICENSE) dosyasına bakın | See [LICENSE](LICENSE) file for details.

---

**Modern, responsive, and production-ready e-document dashboard.**  
**Modern, responsive ve production-ready e-belge dashboard.**