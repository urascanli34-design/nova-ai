NOVA AI - KOLAY KURULUM (Windows)

GEREKENLER
- Node.js LTS: https://nodejs.org/
- OpenAI API anahtarı: https://platform.openai.com/api-keys

KURULUM
1. ZIP dosyasını bir klasöre çıkar.
2. Klasörün içinde boş bir yere Shift + sağ tık yapıp "Terminalde aç" seç.
3. Şu komutu çalıştır:
   npm install
4. .env.example dosyasının adını .env yap.
5. .env dosyasını Not Defteri ile aç. OPENAI_API_KEY= satırına kendi API anahtarını yaz ve kaydet.
6. Terminalde çalıştır:
   npm start
7. Tarayıcıda şu adresi aç:
   http://localhost:3000

ÖNEMLİ
- API anahtarını kimseyle paylaşma ve HTML dosyasına yazma. Anahtar yalnızca sunucudaki .env dosyasında kalmalı.
- OpenAI API kullanımı ücretlendirmeye tabi olabilir. ChatGPT aboneliği API kredisi anlamına gelmez.
- Model erişimi hesabına göre değişebilir. Model hatası alırsan .env içindeki OPENAI_MODEL değerini API hesabında erişimin olan bir modelle değiştir.
- Site şu anda bilgisayarında yerel çalışır. Herkesin internette kullanabilmesi için ayrıca bir sunucuya dağıtman gerekir.
