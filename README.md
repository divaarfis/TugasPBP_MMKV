# Mobile Firebase

Aplikasi mobile berbasis Expo dengan integrasi Firebase untuk autentikasi, database, dan storage.

## 📋 Deskripsi

Mobile Firebase adalah aplikasi mobile yang dibangun menggunakan Expo dengan fitur-fitur berikut:
- Autentikasi pengguna menggunakan Firebase Authentication
- Database menggunakan Cloud Firestore
- File storage menggunakan Firebase Storage
- Navigasi berbasis file-based routing dengan Expo Router
- Dukungan tema dark/light mode
- TypeScript support

## 🚀 Teknologi yang Digunakan

- **React Native** - Framework untuk pengembangan aplikasi mobile
- **Expo** - Platform dan toolchain untuk React Native
- **TypeScript** - Type-safe JavaScript
- **Firebase** - Backend service untuk autentikasi, database, dan storage
  - Firebase Authentication
  - Cloud Firestore
  - Firebase Storage
- **Expo Router** - File-based routing untuk navigasi
- **React Navigation** - Library navigasi untuk React Native

## 📦 Prasyarat

Sebelum memulai, pastikan Anda telah menginstall:

- [Node.js](https://nodejs.org/) (versi 18 atau lebih baru)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Git](https://git-scm.com/)

Untuk pengembangan mobile:
- **Android**: [Android Studio](https://developer.android.com/studio) dengan Android SDK
- **iOS**: [Xcode](https://developer.apple.com/xcode/) (hanya untuk macOS)

## 🔧 Instalasi

1. Clone repository atau download project

2. Install dependencies:
```bash
npm install
```

3. Konfigurasi Firebase:
   - Pastikan file `firebaseconfig.js` sudah dikonfigurasi dengan kredensial Firebase Anda
   - Atau buat project Firebase baru di [Firebase Console](https://console.firebase.google.com/)
   - Salin konfigurasi Firebase ke file `firebaseconfig.js`

## 🏃 Menjalankan Aplikasi

### Development Server

Jalankan development server:

```bash
npm start
```

atau

```bash
npx expo start
```

Setelah server berjalan, Anda akan melihat beberapa opsi:

- Tekan `a` untuk membuka di Android emulator
- Tekan `i` untuk membuka di iOS simulator
- Scan QR code dengan Expo Go app di perangkat fisik
- Tekan `w` untuk membuka di web browser

### Platform Spesifik

Jalankan aplikasi di platform tertentu:

```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

## 📱 Struktur Project

```
mobile-firebase/
├── app/                    # Direktori utama aplikasi (file-based routing)
│   ├── _layout.tsx        # Root layout
│   ├── index.js           # Home/landing page
│   ├── login.js           # Login screen
│   ├── home.js            # Home screen (setelah login)
│   └── modal.tsx          # Modal screen
├── components/            # Reusable components
├── constants/             # Constants dan theme
├── hooks/                 # Custom hooks
├── firebaseconfig.js      # Konfigurasi Firebase
├── storage.js             # Utility untuk AsyncStorage
├── package.json           # Dependencies
└── app.json              # Konfigurasi Expo
```

## 🔐 Autentikasi

Aplikasi menggunakan Firebase Authentication untuk autentikasi pengguna. Fitur yang tersedia:

- Login dengan email dan password
- Session persistence menggunakan AsyncStorage
- Protected routes dengan Expo Router
- Auto-redirect berdasarkan status login

### Kredensial Login

Untuk testing, Anda dapat menggunakan kredensial berikut:

- **Email**: `abah@gmail.com`
- **Password**: `12345678`

## 🗄️ Firebase Services

### Authentication
- Email/password authentication
- Session management

### Firestore
- Real-time database
- Collection dan document management

### Storage
- File upload dan download
- Image storage

## 🎨 Tema

Aplikasi mendukung dark mode dan light mode yang dapat disesuaikan otomatis berdasarkan pengaturan sistem.

## 🛠️ Development

### Menambahkan Screen Baru

Tambahkan file baru di direktori `app/` untuk membuat route baru. Expo Router akan otomatis membuat route berdasarkan struktur file.

Contoh:
- `app/profile.js` → Route: `/profile`
- `app/settings/index.js` → Route: `/settings`

### Menggunakan Firebase

Import fungsi Firebase dari `firebaseconfig.js`:

```javascript
import { auth, db, storage } from '../firebaseconfig';
```

### Menggunakan Expo Router

```javascript
import { useRouter } from 'expo-router';

const router = useRouter();

// Navigate
router.push('/home');
router.replace('/login');
```

## 📝 Scripts

- `npm start` - Menjalankan development server
- `npm run android` - Menjalankan di Android
- `npm run ios` - Menjalankan di iOS
- `npm run web` - Menjalankan di web browser
- `npm run lint` - Menjalankan ESLint
- `npm run reset-project` - Reset project ke template awal

## 📚 Dokumentasi

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 🤝 Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

Project ini untuk keperluan tugas mata kuliah Mobile Programming.

## 👤 Author

Dibuat untuk tugas Mobile Programming.

---

**Note**: Pastikan untuk mengkonfigurasi Firebase dengan benar sebelum menjalankan aplikasi. File `firebaseconfig.js` berisi konfigurasi yang perlu disesuaikan dengan project Firebase Anda.
