# The Cannon - Arsenal Blog

Magazine-style blog za Arsenal, sa dodatim modularnim `/turnir` microsite delom za lokalni fudbalski turnir. Next.js 15, TypeScript, file-based content i Vercel deploy.

Pored srpskog glavnog sajta, projekat sada ima i portfolio layer za blog na engleskom i nemackom:
- `/en`
- `/en/blog/[slug]`
- `/en/categories/[category]`
- `/de`
- `/de/blog/[slug]`
- `/de/categories/[category]`

---

## Pokretanje lokalno

```bash
npm install
npm run dev
```

Otvori `http://localhost:3000`

Napomena za Windows/PowerShell:

```bash
npm.cmd run dev
npm.cmd run build
```

---

## Sta je trenutno aktivno

- Arsenal blog sa markdown postovima
- `Turnir Cerovac` kao zaseban modul unutar istog projekta
- branded fallback cover sistem kada post nema sliku
- urednicki potpis na postovima: `_Autor: B._`
- Vercel Analytics za pracenje osnovne posecenosti
- engleski i nemacki portfolio layer za blog deo sajta
- language switch u navbaru za blog rute: `SR / EN / DE`

---

## Kako dodati novi post

1. Napravi novi `.md` fajl u `content/posts/`
2. Kopiraj ovaj template na vrh fajla:

```markdown
---
title: "Naslov posta"
excerpt: "Kratak opis koji se prikazuje na kartici (1-2 recenice)"
titleEn: "Optional English title"
excerptEn: "Optional English excerpt"
titleDe: "Optional German title"
excerptDe: "Optional German excerpt"
date: "2025-03-20"
category: utakmice
featured: false
coverImage: "https://url-do-slike.jpg"
---

Tekst posta ide ovde...

## Naslov sekcije

Paragraf teksta.

> Citat nekoga vaznog

**Podebljano** i *kurziv* rade normalno.

_Autor: B._
```

3. Obavezno dodaj pun prevod: `content/posts/en/<isti-slug>.md` i `content/posts/de/<isti-slug>.md` (u frontmatteru je dovoljan `title`). Bez njih EN i DE stranica prikazuju srpski tekst.

### Kategorije
- `utakmice` - izvestaji sa utakmica
- `treninzi` - sa treninga, povrede, forma
- `takmicenja` - tabele, runde, CL
- `vesti` - transferi, najave, ostalo

### Featured post
Homepage sada po difoltu uzima najsveziji post kao glavni hero. `featured` polje je zadrzano u frontmatter-u, ali glavni ritam naslovne vise ne zavisi od njega.

### Cover slika
URL slike sa interneta u `coverImage`. Preporuceno: 1200x675px (16:9 format).

Dozvoljeno je samo ono sto smemo da objavimo: nasa slika, ili slobodna fotografija (npr. Wikimedia Commons) sa imenom autora, licencom i datumom u tekstu. Agencijske, klupske i slike sa Instagrama ne idu, ni vestacki napravljene.

Kad fotografije nema, `coverImage` ostaje `""`, a naslovna se crta iz podataka (sajt i slika za deljenje):

```yaml
score: "3:2"                   # golovi Arsenala prvi; u najavi se izostavlja
match:
  opponent: junajted           # kljuc iz src/lib/cover.ts (ime i boje kluba)
  competition: premijer-liga   # premijer-liga, liga-sampiona, fa-kup...
  date: "2026-12-20"
  goals: "Tzolis, Inkapije, Haverc"
  goalsIntl: "Tzolis, Hincapié, Havertz"   # za EN i DE
  against: "Bruno Fernandeš 2"
  againstIntl: "Bruno Fernandes 2"
```

Za vesti: `coverText` sa `big` i `small` (sr/en/de), primer je `arsenal-januar-prelazni-rok-krilo-ne-spic.md`. Novi protivnik se prvo doda u `src/lib/cover.ts`, inace build pada.

### Slika pri deljenju linka

Kad se link podeli (Viber, WhatsApp, Facebook, X), vidi se `coverImage`. Ako ga nema, tokom build-a se pravi ista naslovna u formatu 1200x630, posebno za SR, EN i DE.

- Post bez `match` i `coverText` dobija karticu sa naslovom teksta.
- Izgled je u `src/app/share/[locale]/[slug]/route.tsx`, a metapodaci u `src/lib/shareImage.ts`.
- `@fontsource` paketi moraju da ostanu na v5, jer v6 nema `.woff` koji `next/og` trazi.
- Ako `npm` ili build padne sa `X509_STORE_add_cert`, za tu komandu iskljuciti promenljivu `NODE_USE_SYSTEM_CA`.

### Potpis autora
Na kraju svakog teksta standardno dodaj:

```markdown
_Autor: B._
```

To ostaje kao diskretan i dosledan urednicki potpis kroz ceo blog.

### Portfolio prevodi
Ako hoces da se isti post smisleno prikaze i na `/en` i `/de`, dodaj:

```markdown
titleEn: "English title"
excerptEn: "English excerpt"
titleDe: "German title"
excerptDe: "German excerpt"
```

Za sada je to dovoljno da homepage, listing, kategorije i hero deluju portfolio-friendly, bez pune duplirane verzije clanka.
Srpski tekst ostaje glavni izvor istine, dok `/en` i `/de` jasno prikazuju da je originalni clanak na srpskom dok ne uvedemo kompletne prevode tela teksta.

Navbar ima `SR / EN / DE` switch na blog delu sajta. Switch prevodi:
- homepage rute
- blog post rute preko istog `slug`
- kategorije preko centralne mape segmenata

Turnir Cerovac za sada ne prikazuje language switch jer nije preveden i ne treba posetioca voditi na lazno lokalizovane turnirske rute.

### Puni prevod tela clanka
Za nove postove od 2026-04 nadalje, ako hoces pun tekst na nemackom, dodaj fajl:

```text
content/posts/de/isti-slug-kao-srpski-post.md
```

Primer:

```text
content/posts/arsenal-pritisak-bournemouth-sporting.md
content/posts/de/arsenal-pritisak-bournemouth-sporting.md
```

Ako prevod postoji, `/de/blog/slug` prikazuje prevedeno telo i ne prikazuje fallback napomenu. Ako prevod ne postoji, stranica prikazuje preveden naslov/excerpt i srpski original uz jasnu napomenu.

Isti princip mozemo prosiriti i na engleski:

```text
content/posts/en/isti-slug-kao-srpski-post.md
```

---

## Turnir modul

Nova sekcija je dostupna na:

- `/turnir`
- `/turnir/rezultati`
- `/turnir/tabela`
- `/turnir/timovi`
- `/turnir/sponzori`
- `/turnir/vesti`
- `/turnir/istorijat`

### Gde se menjaju podaci za turnir

Podaci su trenutno lokalni i nalaze se ovde:

- `src/data/turnir/matches.json`
- `src/data/turnir/standings.json`
- `src/data/turnir/teams.json`
- `src/data/turnir/sponsors.json`
- `src/data/turnir/news.json`
- `src/data/turnir/history.json`

To znaci da za svaku promenu:
- izmenis JSON
- uradis push
- Vercel odradi redeploy

### Plan za kasnije

Ako hocemo unos sa telefona bez ulaska u kod, sledeca faza je:
- Supabase
- mali admin panel
- unos rezultata i vesti preko forme

---

## Analytics

Web analytics je uveden preko `@vercel/analytics`.

Trenutno stanje:
- osnovni visitors/page views rade kroz Vercel dashboard
- dovoljno za rani pregled sta ljudi citaju
- sledeci korak kasnije moze biti subscribe/newsletter sloj

---

## Deploy na Vercel

1. Push projekat na GitHub
2. Vercel automatski rebuilda sajt na svaki `git push`
3. Ako se lokalna promena ne vidi na sajtu, proveri:
   - da li je commit otisao na GitHub
   - da li je Vercel deployment `Ready`
   - da li gledas pravu rutu

---

## Bezbednost i odrzavanje

**Poslednje azuriranje:** 2026-10-04 (isti standard kao petkovicsolutions.com / noorbeauty.rs)

- **5 bezbednosnih HTTP headera** u `next.config.js` — HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy. Ne menjaju izgled ni rad. (Pre ovoga securityheaders.com je davao ocenu **D**.)
- **`/api/subscribe` ocvrsnut** — validacija emaila, limit duzine, **rate-limit** (5/10min po IP), **honeypot** (skriveno `company` polje u formi), i sklonjeni debug logovi koji su curili PII (pun Brevo odgovor). Ranije je endpoint bio otvoren za spam/zloupotrebu Brevo kvote.
- **`next` 15.5.14 → 15.5.27** (preko `npm audit fix`) — gasi **KRITICNU** ranjivost + postcss/sharp/ostalo. Patch unutar 15.x, bez breaking promena.
- **Rezultat: ranjivosti 13 → 7.**

Preostalih 7 su **svesno ostavljene** — build-alati (`braces`/tailwind + `postcss`/next); jedini „fix" je breaking **Tailwind 4 / Next 16**, sto se radi namerno kasnije, ne kao hitna zakrpa.

Tajne: `BREVO_API_KEY` + `BREVO_LIST_ID` su u `.env.local` (lokalno) i na Vercelu; `.env*` je u `.gitignore`. **Posle deploya:** proveriti `cannonculture.com` na securityheaders.com (cilj A).

### Brevo kljuc i keep-alive cron

Brevo API kljuc **istice posle 90 dana bez koriscenja** (i na datum isteka, za `vercel-prod-2` to je 2027-12-02). Stari `vercel-prod` kljuc je tako tiho umro krajem jula 2026 i subscribe forma je mesecima vracala gresku.

- `vercel.json` registruje Vercel cron koji svakog ponedeljka u 08:00 UTC zove `/api/cron/brevo-keepalive`.
- Ruta samo **cita** listu `BREVO_LIST_ID` (ne upisuje, ne salje) i time drzi kljuc aktivnim.
- Zasticena je sa `CRON_SECRET` env varijablom na Vercelu (Vercel sam salje `Authorization: Bearer <CRON_SECRET>`).
- Kljuc je **Restricted** sa dozvolom **Contacts: All** (Brevo za Contacts nudi samo None/Read/All; sa `Read` subscribe vraca 403). Sve ostalo `None`.
- U Brevo → Security → Authorized IPs blokiranje je **deaktivirano za API kljuceve**. Vercel nema fiksnu IP adresu, pa bi sa blokadom svaki poziv dobio 401 ("unrecognised IP address").
- Kad nesto pukne, `[subscribe]` i `[brevo-keepalive]` logovi upisuju status i Brevo `code`: 401 = kljuc istekao ili IP blokiran, 403 = fali dozvola, 429 = nas rate-limit.
- Ako kljuc ipak prestane da radi, u Vercel → Logs se pojavi `BREVO KEY NOT WORKING`, a u Vercel → Settings → Cron Jobs se vidi neuspesan poziv.
- `next.config.js` redirect apex → www izuzima `/api/cron/*`, jer Vercel cron ne prati redirect-e.

> Napomena (nije bezbednost, za kasnije): `images.remotePatterns` dozvoljava `hostname: '**'` (sve hostove) — moze da se suzi na stvarne izvore slika; i `arsenal-blog-final.zip` stoji trackovan u gitu kao visak.

---

## Projektna dokumentacija

Za nastavak rada obavezno gledati i ove fajlove:

- `MASTER_PLAN.md`
- `docs/ARCHITECTURE.md`
- `docs/CHANGELOG.md`
- `docs/BUGLOG.md`

---

## Kako mi saljes materijal za novi post

Okaci mi u chat:
- screenshots ili slike
- tekst, beleske, detalji
- kategoriju i ton

Ja vracam gotov `.md` fajl spreman za projekat, sa naslovom, excerptom i po potrebi i engleskim `titleEn/excerptEn` slojem za portfolio prikaz.
Po potrebi mogu odmah dodati i nemacki `titleDe/excerptDe` sloj.

---

## SEO i canonical domen

Produkcioni canonical domen za blog je:

- https://www.cannonculture.com`r

To znaci:
- www je glavna verzija domena
- cannonculture.com treba da preusmerava na www.cannonculture.com`r
- metadataBase i canonical URL-ovi u Next metadata sloju moraju da prate istu odluku
- sitemap mora da generise www URL-ove

Ako se domen nekad menja, obavezno zajedno promeniti:
- src/app/layout.tsx`r
- src/app/sitemap.ts`r
- page metadata (lternates.canonical)
- 
ext.config.js redirect sloj
