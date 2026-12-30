<p align="center">
  <img src="docs/images/logo.png" alt="SafeHaven logosu" width="160">
</p>

<h1 align="center">SafeHaven</h1>

<p align="center">Deprem gibi acil durumlar için BLE tabanlı konum takip ve müdahale sistemi: mobil uygulama</p>

<p align="center">
  <a href="README.md">English</a> · <b>Türkçe</b>
</p>

SafeHaven, afet anında ailelerin yakınlarını takip etmesine ve kurtarma ekiplerinin önceliklendirme yapmasına yardımcı olmak için tasarlanmış bir ekip projesidir. Fikir, kişilerin taktığı Bluetooth Low Energy (BLE) bilekliklerin yaydığı sinyallerin toplanıp bir şehir haritasında gösterilmesine dayanır.

Bu depo projenin **mobil uygulamasını** içerir (Expo / React Native). Uygulama bir prototiptir; neyin çalıştığı [Durum](#durum) bölümünde açıkça yazıyor.

## Ekran görüntüleri

Görüntüler, dil seçeneği eklenmeden önce alındı.

| Giriş | Kayıt | Yoğunluk haritası | Bina bilgisi | Kişi bilgisi |
|---|---|---|---|---|
| <img src="docs/images/giris.jpg" width="160" alt="Giriş ekranı"> | <img src="docs/images/kayit.jpg" width="160" alt="Kayıt ekranı"> | <img src="docs/images/harita.jpg" width="160" alt="Binaların çevresinde yoğunluğa göre renklenen harita"> | <img src="docs/images/harita-bina.jpg" width="160" alt="Haritada bina etiketi"> | <img src="docs/images/harita-kisi.jpg" width="160" alt="Haritada bileklik sahibinin bilgisi"> |

Aşağıdaki görüntüler örnek verili önceki sürümden. Güncel kodda yerleşim benzer; alanlar ve bazı yazılar farklıdır, veriler Firebase'den gelir.

| Profil | Profil düzenleme | Cihazlar | Cihaz ekleme | Acil arama |
|---|---|---|---|---|
| <img src="docs/images/profil.jpg" width="160" alt="Profil ekranı"> | <img src="docs/images/profil-duzenle.jpg" width="160" alt="Profil düzenleme ekranı"> | <img src="docs/images/cihazlar.jpg" width="160" alt="Kayıtlı cihazlar listesi"> | <img src="docs/images/cihaz-ekle.jpg" width="160" alt="Cihaz ekleme formu"> | <img src="docs/images/acil-arama.jpg" width="160" alt="112 arama onayı"> |

## Özellikler

- **Hesap:** e-posta ve şifreyle kayıt ve giriş (Firebase Authentication)
- **Profil:** ad, acil durum kişisi, sağlık sorunları, beacon ve bileklik numarası; galeriden profil fotoğrafı yükleme
- **Bileklikler:** bileklik ekleme, listeleme ve silme; her kullanıcı kendi kayıtlarını görür
- **Harita:** binalar, bileklikler ve kullanıcının konumu
- **Yoğunluk renkleri:** her binanın 200 metre çevresindeki sinyal sayısına göre alan boyanır

  | Sinyal sayısı | Renk |
  |---|---|
  | 15 ve üzeri | Kırmızı |
  | 10–14 | Turuncu |
  | 1–9 | Sarı |
  | 0 | Yeşil |

- **Acil arama:** haritadaki zil menüsünden onaylı 112 araması
- **Dil:** Türkçe ve İngilizce. Uygulama telefonun diliyle açılır; dil, giriş ve profil ekranlarından değiştirilebilir ve seçim hatırlanır

## Sistem nasıl tasarlandı

1. BLE bileklikler benzersiz sinyaller yayar.
2. Mobil uygulama sinyalleri yakalar ve cihazda saklar.
3. İnternet varsa veriler buluta aktarılır.
4. Web paneli, algılanan kişileri canlı şehir haritasında yetkililere gösterir.

Bu, projenin bütün tasarımıdır. Tamamı bu depoda uygulanmış değildir.

## Durum

| Bölüm | Durum |
|---|---|
| Kayıt, giriş, profil, bileklik kayıtları | Firebase'e bağlı |
| Harita ve yoğunluk hesabı | Çalışıyor, bina ve sinyaller koddaki **örnek veriler** |
| BLE sinyallerini tarama | Bu depoda yok |
| Çevrimdışı saklama ve eşitleme | Bu depoda yok |
| Kurtarma ekipleri için web paneli | Bu depoda yok |

Bilinen eksik:

- **Report an Issue** yalnızca bir onay mesajı gösterir, bildirim göndermez.

## Kurulum

Gerekenler: Node.js 20 veya üzeri ve npm.

```bash
git clone https://github.com/gorkem07e/SafeHaven.git
cd SafeHaven
npm ci
npx expo start
```

Terminaldeki QR kodu telefonda açın ya da Android için `a`, iOS için `i` tuşuna basın.

- Proje **Expo SDK 53** kullanır. Telefondaki Expo Go bu sürümü desteklemiyorsa SDK 53 uyumlu Expo Go veya bir geliştirme derlemesi (`npx expo run:android` / `npx expo run:ios`) gerekir.
- Android için ayrı bir derleme alınırsa harita, `app.json` içine eklenecek bir Google Maps anahtarı ister.

### Firebase

Bağlantı ayarları [`firebaseConfig.js`](firebaseConfig.js) dosyasındadır. Kendi projenizi kullanmak için bu dosyadaki `firebaseConfig` değerlerini değiştirin; Email/Password girişini, Firestore'u ve Storage'ı açın.

| Yer | İçerik |
|---|---|
| Firestore `Users/{uid}` | `email`, `createdAt`, `fullName`, `emergencyContact`, `healthIssues`, `beaconID`, `wristbandID`, `photoURL` |
| Firestore `Wristbands/{id}` | `name`, `userID` (bileklik numarası), `ownerID` (kaydı ekleyen kullanıcı) |
| Storage `profilePictures/{uid}.jpg` | Profil fotoğrafı |

> **Önemli:** Bu kayıtlar sağlık ve iletişim bilgisi içerir. Firestore ve Storage kuralları, herkesin yalnızca kendi kaydına erişebileceği şekilde ayarlanmalıdır. Uygulamadaki filtre tek başına koruma sağlamaz.

## Proje yapısı

```text
app/                    Ekranlar (Expo Router)
  login.tsx             Giriş
  SignUp.tsx            Kayıt
  profileSettings.tsx   Profil düzenleme
  add-device.tsx        Bileklik ekleme
  (tabs)/               Profil, harita ve cihazlar sekmeleri
Components/             Alt menü çubuğu ve dil düğmesi
i18n/                   Türkçe ve İngilizce metinler, dil seçimi
constants/              Menü simgeleri
assets/                 Logo, uygulama simgeleri ve yazı tipi
docs/images/            README görselleri
app.json                Uygulama adı, simge ve açılış ekranı ayarları
firebaseConfig.js       Firebase bağlantısı
```

## Teknolojiler

Expo SDK 53, React Native 0.79, React 19, TypeScript, Expo Router, Firebase (Authentication, Firestore, Storage), react-native-maps, React Native Paper, Reanimated.

## Ekip

Ferid Beraa Çoruh, Oğuz Emin Uçarcıoğlu, Görkem Ergen, Alper Dipci, Azat Özer

Danışman: Prof. Dr. Hilal Kazan
