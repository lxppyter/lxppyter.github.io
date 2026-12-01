# lxppyter Portfolio

React, Vite ve GSAP ile hazırlanmış kişisel portföy sitesi.

## Öne çıkanlar

- Küçük bir merceğin gizli bir cümleyi ortaya çıkardığı, ince bir çizginin kırmızı bir noktaya toplanıp siteye açıldığı sade yükleme ekranı, özel imleç ve üç sabit konumu olan uyarı kutusu
- Playfair Display ve Inter yazı tipleri siteyle birlikte sunulur
- Başlığın arkasında hafif bir kırmızı ışık ve altında gizli bir katman: mercek açılışta yazının üzerinden geçer, sonra imleci izler; basılı tutunca katmanın tamamı açılır
- Sayfayı iki yandan çerçeveleyen ince çizgiler; sağdaki çizgi okudukça dolar
- Kaydırdıkça kelime kelime aydınlanan manifesto
- Projelerde imleci biraz arkadan takip eden ve bağlantıların üstünü kapatmayan GSAP önizlemesi: hıza göre esner, görseller gidilen yönde kırmızı bir perdenin ardından açılır ve 8 dilimlik bir glitch ile yerine oturur
- Proje satırları farenin girdiği taraftan dolar, başlık harfleri sırayla kırmızıya döner
- Dokunmatik ekranda proje görselleri ekrana girince açılır
- İçerik derleme sırasında HTML'e yazılır; JavaScript olmadan da okunur. React yalnızca geliştirme ve derlemede kullanılır, yayınlanan siteye eklenmez
- Azaltılmış hareket ya da veri tasarrufu açıksa yükleme ekranı gösterilmez ve animasyon dosyası indirilmez

## Proje yapısı

- `src/components/sections/` - Hero, About, Work, Contact, Footer
- `src/components/ui/` - Preloader, FloatingNotice
- `src/motion.js` - tüm hareketler
- `src/fonts.css` - yazı tipleri (yalnızca Latin alfabesi, Türkçe dahil)
- `src/entry-server.jsx`, `scripts/prerender.js` - içeriği `dist/index.html` dosyasına yazar

## Kullanılan teknolojiler

- React
- Vite
- Tailwind CSS
- GSAP
- Lenis
- ESLint

## Başlarken

Projeyi yerel olarak çalıştırmak için:

```bash
npm install
npm run dev
```

Üretim için hazırlanmış yapıyı oluşturmak için:

```bash
npm run build
```

Önizlemek için:

```bash
npm run preview
```

## Yardımcı komutlar

- `npm run lint` — proje genelinde ESLint kontrolü

## Katkıda bulunmak

Bu proje kişisel bir portföy olduğu için yeni özellik önerileri veya düzenleme istekleri için önce proje sahibine danışmak en doğrusu olacaktır.
