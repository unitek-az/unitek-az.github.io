# UNITEK qiymət siyahısı

- Sayt: https://unitek-az.github.io/
- Admin: https://unitek-az.github.io/admin.html (saytda düymə yoxdur, ünvanı birbaşa yazmaq lazımdır)

## Necə işləyir
Sayt tam statikdir, ayrıca server yoxdur. Məhsullar `data/products.json` faylında, şəkillər `data/img/` qovluğunda,
WhatsApp nömrəsi və mesaj şablonu `data/settings.json` faylındadır.

Admin paneli bu faylları GitHub API ilə birbaşa yazır (hər «Yadda saxla» bir commit). Commit-dən sonra
GitHub Actions saytı 1-2 dəqiqəyə yeniləyir.

Panelin açarı (GitHub token) admin şifrəsi ilə şifrələnib `extra/admin-key.json` faylında saxlanılır.

## Admin paneldə
- Məhsul əlavə et / redaktə et / sil, şəkil yüklə (avtomatik kiçildilir)
- Siyahıda qiyməti birbaşa yaz
- Kateqoriyalar (ad, sıra, silmə)
- WhatsApp nömrəsi və mesaj şablonu: `{firma}`, `{mehsullar}`, `{cemi}`

## Müştəri tərəfi
Səbətə at, sayını dəyiş, firma adını yaz, «WhatsApp ilə sifariş et». Səbət brauzerdə saxlanılır.

## Diqqət
Köhnə «UNITEK Manager» proqramı `index.html` faylının üstündən yazır. Onun «Production Update» düyməsini artıq istifadə etməyin.
