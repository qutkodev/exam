<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Online Sınav Demo

Bu proje, React ve Next.js kullanılarak geliştirilmiş bir online sınav uygulamasıdır.

## Yerel Geliştirme

**Gereksinimler:** Node.js 18+ ve npm

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. `.env.local` dosyası oluşturun ve `GEMINI_API_KEY` değerini ayarlayın:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Development server'ı başlatın:
   ```bash
   npm run dev
   ```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## Production Build

Production build oluşturmak için:

```bash
npm run build
npm start
```

## Coolify ile Deployment

Bu proje Coolify üzerinden deploy edilmeye hazırdır.

### Gereksinimler

- Coolify kurulumu
- GitHub repository'ye push edilmiş kod

### Deployment Adımları

1. **GitHub Repository'ye Push Edin**
   ```bash
   git add .
   git commit -m "Next.js projesi Coolify deployment için hazırlandı"
   git push origin main
   ```

2. **Coolify'da Yeni Uygulama Oluşturun**
   - Coolify dashboard'a giriş yapın
   - "New Resource" > "Application" seçin
   - GitHub repository'nizi seçin
   - Branch'i seçin (genellikle `main` veya `master`)

3. **Environment Variables Ayarlayın**
   Coolify'da environment variables bölümüne şunu ekleyin:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Build Ayarları**
   - **Build Pack:** Docker (otomatik algılanacak)
   - **Dockerfile:** Proje root'unda mevcut
   - **Port:** 3000 (Next.js default port)

5. **Deploy**
   - "Deploy" butonuna tıklayın
   - Build işlemi tamamlandıktan sonra uygulama hazır olacak

### Docker Yapısı

Proje multi-stage Docker build kullanır:
- **Build Stage:** Node.js ile Next.js uygulaması build edilir (standalone output)
- **Production Stage:** Minimal Node.js runtime ile uygulama çalıştırılır

### Dosya Yapısı

- `Dockerfile` - Docker build konfigürasyonu
- `.dockerignore` - Docker build'de ignore edilecek dosyalar
- `next.config.js` - Next.js konfigürasyonu (standalone output aktif)
- `app/` - Next.js App Router yapısı
- `components/` - React componentleri
- `types.ts` - TypeScript type tanımları
- `services/` - Mock data ve servisler

### Notlar

- Build işlemi sırasında `GEMINI_API_KEY` environment variable'ı kullanılır
- Production'da environment variable'ları Coolify üzerinden ayarlayın
- Uygulama port 3000'de çalışır (Next.js default)
- Next.js standalone output kullanıldığı için minimal Docker image boyutu

### Teknolojiler

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Chart library
