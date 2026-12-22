# lxppyter.github.io

**TR** | [EN](README.en.md)

Kişisel sitemin kaynak kodu: kim olduğumu ve yazdığım rehberleri anlatan tek sayfalık bir portfolyo. `main` dalına yapılan her push'ta GitHub Actions siteyi derleyip GitHub Pages'te yayınlar.

**Site:** https://lxppyter.github.io/

![Ana sayfa](docs/screenshots/ana-sayfa.png)

![Learning](docs/screenshots/learning.png)

## Çalıştırma

```bash
npm ci          # paketleri kur
npm run dev     # geliştirme sunucusu: http://localhost:5173
npm run build   # dist/ klasörüne derle
npm run lint    # kod denetimi
```

Kaynak `src/` altında: bölümler `src/components/sections/`, stiller `src/index.css`, hareketler `src/motion.js` içinde.
