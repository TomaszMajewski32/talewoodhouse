# Talewood House

Strona wydawnictwa pod adresem talewoodhouse.com. GitHub Pages buduje ją Jekyllem. Pliki HTML bez nagłówka Jekylla (Regulamin, Polityka prywatności i starsze teksty w działach) są kopiowane bez zmian.

Na stronie publicznej zostają: marka Talewood House, pseudonimy Emi Wood i Tom Lockhart oraz adres kontakt@talewoodhouse.com. Danych firmy nie dopisuje się poza Regulaminem i Polityką prywatności.

## Jak dodać artykuł

1. Utwórz plik `_posts/RRRR-MM-DD-krotki-adres.md`. Data w nazwie jest datą tekstu. Adres powstaje z reszty nazwy, na przykład `_posts/2026-12-09-seria-lato.md` daje stronę `/blog/seria-lato/`.
2. Na górze wstaw front matter:

```yaml
---
layout: post
title: "Tytuł po polsku"
title_en: "Title in English"
description: "Jedno zdanie po polsku, bez recenzji i bez liczb, których nie ma w źródle."
description_en: "One sentence in English."
image: /images/dzialy/romans.jpg
og_type: article
section: romans
---
```

`section` jest opcjonalne. Gdy ustawisz `poradniki`, `romans`, `fantasy`, `powiesci` albo `ekonomia`, tekst pojawi się też na stronie tego działu.

3. Treść pisz w dwóch blokach, po polsku i po angielsku:

```html
<div class="t-pl" lang="pl">
<p>Akapit.</p>
</div>
<div class="t-en" lang="en">
<p>Paragraph.</p>
</div>
```

4. Używaj tylko faktów, które już są na stronie albo w materiałach wydawnictwa. Nie dopisuj recenzji, cytatów, których nie ma w książce na stronie, ani liczb.

5. Wypchnij plik na gałąź, z której GitHub Pages buduje stronę. Jekyll sam doda artykuł do `/blog/` i do `sitemap.xml`.

6. Nie wstawiaj imion i nazwisk, firmy, adresu ani numerów podatkowych.

## Jak dopisać książkę

Katalog jest w `_data/books.yml`.

- Przy książce polskiej ustaw sklepy w tej kolejności: Legimi, potem Virtualo, potem Books2Read. Empik tylko przy „Tam, gdzie cichnie wiatr” i tylko z prawdziwym adresem.
- Nie wymyślaj URL. Puste `stores` i `status: soon` zostawiają tytuł w Zapowiedziach, bez ceny i bez przycisku.
- `price` podawaj jako `29,90 zł` i tylko przy wydaniu polskim, które jest w sprzedaży.
- `cover` to ścieżka do pliku już będącego w `images/okladki/`. Bez pliku zostaw pole puste: strona pokaże kafelek z tytułem.
- `featured: true` i `feature: 13` dokładają książkę do banera na górze strony. `nowosc: true` i `home_order` dokładają ją do Nowości.
- Tytułów wstrzymanych z promocji nie dodawaj, dopóki nie ma na to zgody.

Sekcja Shorty jest wyłączona, dopóki w `_data/social.yml` nie ustawisz `shorts_enabled: true`. Pusty adres (TikTok, YouTube, X) nie tworzy kafelka. Po wpisaniu prawdziwego URL włącz flagę.
