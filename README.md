# UNITEK — Qiymət Siyahısı

UNITEK məhsullarının premium qiymət siyahısı. Sayt GitHub Pages ilə avtomatik yayımlanır.

**Sayt:** https://kunalbehbud.github.io/unitek-qiymet-siyahisi/

**Admin panel:** https://kunalbehbud.github.io/unitek-qiymet-siyahisi/admin.html

## Necə yenilənir?

1. **UNITEK Manager** proqramında qiymətləri və məhsulları dəyişin.
2. **Production Update** düyməsini basın.
3. Proqram yeni `index.html` faylını bu repoya göndərir.
4. Sayt 1–2 dəqiqə ərzində avtomatik yenilənir.

## Vacib qeydlər

- Bu repo **açıqdır (public)**. Buraya yalnız `index.html` göndərilməlidir — verilənlər bazası, backup və ya şəxsi fayllar heç vaxt göndərilməməlidir.
- GitHub token-i yalnız bu repoya icazəli olmalıdır (Fine-grained token, `Contents: Read and write`). Token-i heç kimlə və heç bir AI söhbətində paylaşmayın.

## Müştəri düymələri və admin panel

- Hər məhsulun altında **WhatsApp** və **Kopyala** düymələri var. Bunlar `extra/` qovluğundadır və sayt yayımlananda `index.html`-ə avtomatik əlavə olunur, ona görə proqram `index.html`-i yeniləyəndə düymələr itmir.
- Məhsulların rəsmi Unitek linkləri: `extra/product-links.json` (açar məhsulun adıdır).
- WhatsApp nömrəsi və mesaj admin paneldən dəyişdirilir və `extra/settings.json`-a yazılır.
- Admin panel GitHub token-i admin şifrəsi ilə şifrələnmiş halda `extra/admin-key.json`-da saxlayır. Token-in vaxtı bitəndə admin paneldə "Yenilə" ilə yenisi daxil edilir.
