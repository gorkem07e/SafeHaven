// All user-facing text of the app. English is the reference: `tr` must have
// exactly the same keys, which TypeScript checks through the Translations type.
// Values in {curly braces} are filled in by t(key, params).

const en = {
  'common.error': 'Error',
  'common.success': 'Success',
  'common.cancel': 'Cancel',
  'common.delete': 'Delete',
  'common.loading': 'Loading...',

  'language.title': 'Language',

  'field.name': 'Name',
  'field.surname': 'Surname',
  'field.email': 'Email',
  'field.password': 'Password',
  'field.emergencyContact': 'Emergency Contact',
  'field.healthIssues': 'Health Issues',
  'field.beaconId': 'Beacon ID',
  'field.wristbandId': 'Wristband ID',

  'login.submit': 'Log In',
  'login.signUp': 'Sign Up',
  'login.contactUs': 'Contact Us',
  'login.failed': 'Login Failed',

  'signUp.submit': 'Create Account',
  'signUp.failed': 'Sign Up Failed',

  'auth.invalidCredential': 'The email or password is incorrect.',
  'auth.invalidEmail': 'Enter a valid email address.',
  'auth.missingPassword': 'Enter your password.',
  'auth.emailInUse': 'There is already an account with this email.',
  'auth.weakPassword': 'The password must be at least 6 characters.',
  'auth.tooManyRequests': 'Too many attempts. Try again later.',
  'auth.network': 'Could not connect. Check your internet connection.',
  'auth.unknown': 'Something went wrong. Try again.',

  'tabs.profile': 'Profile',
  'tabs.map': 'Map',
  'tabs.devices': 'Devices',

  'profile.edit': 'Edit Profile',
  'profile.personalInfo': 'Personal Information',
  'profile.healthInfo': 'Health Information',
  'profile.deviceInfo': 'Device Info',
  'profile.logOut': 'Log Out',
  'profile.logOutFailed': 'Could not log out.',
  'profile.noData': 'No user data found.',
  'profile.permissionTitle': 'Permission Required',
  'profile.galleryPermission': 'Allow access to your photo gallery.',
  'profile.photoUpdated': 'Profile photo updated.',
  'profile.photoFailed': 'Could not upload the photo.',
  'profile.save': 'Save Changes',
  'profile.saved': 'Profile information updated.',
  'profile.saveFailed': 'Could not update the profile information.',

  'devices.cardTitle': 'Wristband {number}',
  'devices.add': 'Add Wristband',
  'devices.deleteTitle': 'Delete Wristband',
  'devices.deleteConfirm': 'Delete the wristband named {name}?',
  'devices.deleteFailed': 'Something went wrong while deleting the wristband.',

  'addDevice.title': 'Add New Wristband',
  'addDevice.name': 'Wristband Name',
  'addDevice.fillAll': 'Fill in all fields.',
  'addDevice.noUser': 'No signed-in user was found.',
  'addDevice.added': 'Wristband added.',
  'addDevice.failed': 'Something went wrong while adding the wristband.',

  'map.permissionTitle': 'Permission Denied',
  'map.permissionMessage': 'Enable location permission in the settings.',
  'map.locationFailed': 'Could not get your location.',
  'map.youAreHere': 'You are here',
  'map.building': 'Building {name}',
  'map.beacon': 'Beacon - {owner}',
  'map.owner': 'Owner',
  'map.phone': 'Phone',
  'map.emergencyCall': 'Emergency Call',
  'map.emergencyConfirm': 'Do you want to call emergency services (112)?',
  'map.call': 'Call',
  'map.reportIssue': 'Report an Issue',
  'map.issueReported': 'Issue reported successfully.',
};

export type TranslationKey = keyof typeof en;
type Translations = Record<TranslationKey, string>;

const tr: Translations = {
  'common.error': 'Hata',
  'common.success': 'Başarılı',
  'common.cancel': 'İptal',
  'common.delete': 'Sil',
  'common.loading': 'Yükleniyor...',

  'language.title': 'Dil',

  'field.name': 'Ad',
  'field.surname': 'Soyad',
  'field.email': 'E-posta',
  'field.password': 'Şifre',
  'field.emergencyContact': 'Acil Durum Kişisi',
  'field.healthIssues': 'Sağlık Sorunları',
  'field.beaconId': 'Beacon Numarası',
  'field.wristbandId': 'Bileklik Numarası',

  'login.submit': 'Giriş Yap',
  'login.signUp': 'Kayıt Ol',
  'login.contactUs': 'Bize Ulaşın',
  'login.failed': 'Giriş Yapılamadı',

  'signUp.submit': 'Hesap Oluştur',
  'signUp.failed': 'Kayıt Yapılamadı',

  'auth.invalidCredential': 'E-posta ya da şifre yanlış.',
  'auth.invalidEmail': 'Geçerli bir e-posta adresi girin.',
  'auth.missingPassword': 'Şifrenizi girin.',
  'auth.emailInUse': 'Bu e-posta ile açılmış bir hesap zaten var.',
  'auth.weakPassword': 'Şifre en az 6 karakter olmalı.',
  'auth.tooManyRequests': 'Çok fazla deneme yapıldı. Daha sonra tekrar deneyin.',
  'auth.network': 'Bağlantı kurulamadı. İnternet bağlantınızı kontrol edin.',
  'auth.unknown': 'Bir sorun oluştu. Tekrar deneyin.',

  'tabs.profile': 'Profil',
  'tabs.map': 'Harita',
  'tabs.devices': 'Cihazlar',

  'profile.edit': 'Profili Düzenle',
  'profile.personalInfo': 'Kişisel Bilgiler',
  'profile.healthInfo': 'Sağlık Bilgileri',
  'profile.deviceInfo': 'Cihaz Bilgileri',
  'profile.logOut': 'Çıkış Yap',
  'profile.logOutFailed': 'Çıkış yapılamadı.',
  'profile.noData': 'Kullanıcı bilgisi bulunamadı.',
  'profile.permissionTitle': 'İzin Gerekli',
  'profile.galleryPermission': 'Galeriye erişim izni vermelisiniz.',
  'profile.photoUpdated': 'Profil fotoğrafı güncellendi.',
  'profile.photoFailed': 'Fotoğraf yüklenemedi.',
  'profile.save': 'Değişiklikleri Kaydet',
  'profile.saved': 'Profil bilgileri güncellendi.',
  'profile.saveFailed': 'Profil bilgileri güncellenemedi.',

  'devices.cardTitle': 'Bileklik {number}',
  'devices.add': 'Bileklik Ekle',
  'devices.deleteTitle': 'Bilekliği Sil',
  'devices.deleteConfirm': '{name} isimli bileklik silinsin mi?',
  'devices.deleteFailed': 'Bileklik silinirken bir sorun oluştu.',

  'addDevice.title': 'Yeni Bileklik Ekle',
  'addDevice.name': 'Bileklik İsmi',
  'addDevice.fillAll': 'Lütfen tüm alanları doldurun.',
  'addDevice.noUser': 'Giriş yapmış bir kullanıcı bulunamadı.',
  'addDevice.added': 'Bileklik eklendi.',
  'addDevice.failed': 'Bileklik eklenirken bir sorun oluştu.',

  'map.permissionTitle': 'İzin Verilmedi',
  'map.permissionMessage': 'Ayarlardan konum iznini açın.',
  'map.locationFailed': 'Konumunuz alınamadı.',
  'map.youAreHere': 'Buradasınız',
  'map.building': '{name} Binası',
  'map.beacon': 'Beacon - {owner}',
  'map.owner': 'Sahibi',
  'map.phone': 'Telefon',
  'map.emergencyCall': 'Acil Arama',
  'map.emergencyConfirm': 'Acil servisi (112) aramak istiyor musunuz?',
  'map.call': 'Ara',
  'map.reportIssue': 'Sorun Bildir',
  'map.issueReported': 'Sorun başarıyla bildirildi.',
};

export const translations = { en, tr };
export type Language = keyof typeof translations;
