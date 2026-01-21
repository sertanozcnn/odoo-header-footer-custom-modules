# 🎨 Odoo Header Footer Custom Modules

<div align="center">

![Odoo Version](https://img.shields.io/badge/Odoo-18.0-blueviolet?style=for-the-badge&logo=odoo)
![License](https://img.shields.io/badge/License-LGPL--3-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge)

**Modern, Responsive ve Tamamen Özelleştirilebilir Header & Footer Modülleri**

*Odoo 18 için profesyonel tasarlanmış, native uyumlu website template'leri*

[Özellikler](#-özellikler) • [Kurulum](#-kurulum) • [Kullanım](#-kullanım) • [Ekran Görüntüleri](#-ekran-görüntüleri) • [Destek](#-destek)

</div>

---

## 📸 Ekran Görüntüleri

<div align="center">

### 🖥️ Desktop Görünüm

<!-- Header Screenshot -->
![Header Desktop View](screenshots/header_desktop.png)
*Modern header tasarımı - Mega menu ve sticky header özellikli*

<!-- Footer Screenshot -->
![Footer Desktop View](screenshots/footer_desktop.png)
*Şık footer tasarımı - Sosyal medya ve iletişim bilgileri*

---

### 📱 Mobil Görünüm

<table>
<tr>
<td width="50%">

![Mobile Header](screenshots/header_mobile.png)
*Responsive header - Hamburger menu*

</td>
<td width="50%">

![Mobile Footer](screenshots/footer_mobile.png)
*Responsive footer tasarımı*

</td>
</tr>
</table>

---

### 🎬 Animasyonlar

![Mega Menu Animation](screenshots/mega_menu.gif)
*Smooth mega menu animasyonları*

</div>

---

## ✨ Özellikler

<table>
<tr>
<td width="50%">

### 🎯 Header Özellikleri

- ✅ **Sticky Header** - Scroll'da sabitlenme
- ✅ **Mega Menu** - 4 kolonlu dropdown
- ✅ **Normal Dropdown** - Klasik menü desteği
- ✅ **Top Bar** - Duyuru ve iletişim bilgileri
- ✅ **Marquee** - Kayan yazı desteği
- ✅ **Arama Çubuğu** - Entegre site araması
- ✅ **Sepet Widget** - Native e-ticaret uyumlu
- ✅ **Wishlist Widget** - İstek listesi desteği
- ✅ **Kullanıcı Menüsü** - Portal entegrasyonu

</td>
<td width="50%">

### 🦶 Footer Özellikleri

- ✅ **Multi-Column Layout** - Çok kolonlu yapı
- ✅ **Sosyal Medya İkonları** - Tüm platformlar
- ✅ **Newsletter Formu** - Email abonelik
- ✅ **İletişim Bilgileri** - Adres, telefon, email
- ✅ **Hızlı Linkler** - Kolay navigasyon
- ✅ **Copyright Alanı** - Dinamik yıl desteği
- ✅ **Ödeme Metodları** - Kart ikonları
- ✅ **Back to Top** - Yukarı çık butonu

</td>
</tr>
</table>

### 🚀 Teknik Özellikler

| Özellik | Açıklama |
|---------|----------|
| 📱 **Responsive** | Tüm cihazlarda mükemmel görünüm |
| ⚡ **Performans** | Optimize edilmiş CSS/JS |
| ♿ **Erişilebilirlik** | WCAG standartlarına uygun |
| 🔧 **Özelleştirme** | Website Builder ile düzenlenebilir |
| 🔗 **Native Uyumlu** | Odoo e-ticaret entegrasyonu |
| 🎨 **Modern Tasarım** | 2024 web trendlerine uygun |

---

## 📦 Kurulum

### Gereksinimler

- Odoo 18.0
- `website` modülü
- `website_sale` modülü
- `website_sale_wishlist` modülü

### Adım Adım Kurulum

```bash
# 1. Repository'yi klonlayın
git clone https://github.com/sertanozcnn/odoo-header-footer-custom-modules.git

# 2. Modülü Odoo addons klasörüne kopyalayın
cp -r website_custom_templates /path/to/odoo/addons/

# 3. Odoo'yu yeniden başlatın
sudo systemctl restart odoo

# 4. Apps menüsünden modülü yükleyin
# Website Custom Header Footer
```

### Docker ile Kurulum

```yaml
# docker-compose.yml
volumes:
  - ./custom_addons/website_custom_templates:/mnt/extra-addons/website_custom_templates
```

---

## 🎮 Kullanım

### Header Aktivasyonu

1. **Website** > **Customize** menüsüne gidin
2. **Header** bölümünden **"Custom Header"** seçin
3. Değişiklikler otomatik kaydedilir

### Footer Aktivasyonu

1. **Website** > **Customize** menüsüne gidin
2. **Footer** bölümünden **"Custom Footer"** seçin
3. Değişiklikler otomatik kaydedilir

### Özelleştirme

Header ve Footer içerikleri website builder ile düzenlenebilir:

```
📝 Düzenlenebilir Alanlar:
├── Logo
├── Menü yapısı
├── Top bar metinleri
├── Sosyal medya linkleri
├── İletişim bilgileri
└── Footer metinleri
```

---

## 📁 Dosya Yapısı

```
website_custom_templates/
├── 📄 __init__.py
├── 📄 __manifest__.py
├── 📁 controllers/
│   └── main.py
├── 📁 static/
│   ├── 📁 description/
│   │   └── index.html
│   └── 📁 src/
│       ├── 📁 css/
│       │   ├── custom_header.scss
│       │   └── custom_footer.scss
│       └── 📁 js/
│           └── sticky_header.js
└── 📁 views/
    ├── header.xml
    ├── header_simple.xml
    └── footer.xml
```

---

## 🛠️ Geliştirme

### Yerel Geliştirme

```bash
# SCSS değişikliklerini derlemek için
odoo-bin -c odoo.conf -u website_custom_templates

# Debug modunda çalıştırma
odoo-bin -c odoo.conf --dev=all
```

### Test

```bash
# Modülü test edin
odoo-bin -c odoo.conf -i website_custom_templates --test-enable
```

---

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen şu adımları izleyin:

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'ı push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

---

## 📄 Lisans

Bu proje **LGPL-3** lisansı altında dağıtılmaktadır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

---

## 👨‍💻 Geliştirici

<div align="center">

**Sertan Özcan**

[![GitHub](https://img.shields.io/badge/GitHub-sertanozcnn-181717?style=for-the-badge&logo=github)](https://github.com/sertanozcnn)

</div>

---

## 🙏 Destek

Bu proje faydalı olduysa ⭐ vermeyi unutmayın!

Sorularınız için [Issues](https://github.com/sertanozcnn/odoo-header-footer-custom-modules/issues) bölümünü kullanabilirsiniz.

---

<div align="center">

**Made with ❤️ for Odoo Community**

</div>
