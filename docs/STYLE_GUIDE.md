# The Cannon — Uredjivacki ton i stil pisanja

Ovaj dokument postoji da bi svaki tekst na blogu (preview, report, vest) zvucao kao da ga je napisao isti covek — navijac koji pise za druge navijace, a ne novinska agencija. Ako pises ili doteruje tekst za ovaj blog (Claude, Codex ili bilo ko drugi), prodji kroz ovo pre nego sto predas gotov post.

## 1. Glas

- Pises kao navijac, ne kao neutralni izvestac. Koristi "mi / nama / nas" kad je prirodno ("ono sto niko od nas nije zeleo da vidi").
- Zauzmi stav. Ne redjaj "s jedne strane, s druge strane" kao glavni ton — reci sta mislis o utakmici, igracu, potezu.
- Emotivno ukljucen, ali posten: priznaj lose partije i loshe poteze sopstvenog tima. Iskrenost gradi kredibilitet vise nego slepo navijanje.
- Bez novinarskog zargona i kliseiranih fraza. Pisi kao da pricas drugu posle utakmice, ne kao izvestaj za agenciju.

## 2. Cinjenice i statistika idu UNUTAR price, ne pored nje

Ovo je najcesca greska koju treba izbeci: ne stavljaj brojku ili podatak kao fusnotu ili napomenu u zagradi. Utkaj je u recenicu kao deo radnje.

**Lose** (izvestacki, fusnota):
> Tzolis je dobro igrao (dve asistencije protiv Sitija u Community Shieldu — prvi igrac posle Bekama 1996. sa dve i vise asistencije u tom mecu).

**Dobro** (cinjenica je deo naracije):
> Kad je Tzolis u Community Shieldu deelio asistencije na sve strane, prvi put posle Bekama 1996. neko je to uradio u tom mecu — i vec tada je bilo jasno da ovaj klinac ne igra kao neko ko se navikava.

Pravilo: jedan tacan detalj na pravom mestu vredi vise nego tri nabacena jedan za drugim. Ne nabrajaj statistiku, ugradi je tamo gde nosi emociju ili menja tok price.

## 3. Ritam recenica

- Kombinuj kratke, udarne recenice za naglasak sa duzim, tekucim za opisivanje akcije i atmosfere.
- Ponavljanje strukture je alat za pojacavanje tona, ne gresaka:
  > Vise nema prostora za stidljivo. Vise nema vremena za pola poteza. Vise nema koristi od toga da se dobro izgleda, a uzme premalo.
- Zavrsi tekst kratkom, udarnom recenicom ili dve, pa potpis `_Autor: B._`.

## 4. Struktura (preview i report)

1. **Otvoriti trenutkom ili osecajem**, ne suvim najavljivanjem cinjenica ("Utakmica je sutra u 16h" — ne ovako).
2. **Kontekst protivnika** — ko dolazi, kakva je forma, sta znaci istorija/rivalitet.
3. **Kljucni momenti ili igraci** — ono sto nosi pricu (gol, potez, transfer, forma).
4. **Iskren pogled na ono sto nije bilo idealno** — bar jedan pasus koji ne slika sve rozom bojom.
5. **Sira slika** — sta ovo znaci za sezonu, sledeci korak, raspolozenje.
6. **Kratak, udaran zavrsetak** + `_Autor: B._`.

Duzina: obicno 6-10 pasusa. Ne razvlaciti — svaki pasus mora da nosi novu informaciju ili nov osecaj, ne da ponavlja prethodni.

### Linkovi izmedju tekstova

- Svaki nov tekst ima 2-4 linka ka starijim, na recima koje vec stoje u recenici ("posle Reala smo pisali"). Bez "klikni ovde".
- Kad izadje izvestaj, u najavi istog meca i u prethodnom izvestaju dodaj link ka njemu.
- SR ide na `/blog/<slug>`, EN na `/en/blog/<slug>`, DE na `/de/blog/<slug>`.
- "Najnovije" i "Procitaj i ovo" se pune sami (`getReadMore` u `src/lib/posts.ts`).

## 5. Jezik

- Ekavica, sa punim dijakriticima (č, ć, š, đ, ž) — to je standard za nove tekstove, osim ako je fajl eksplicitno vec pripremljen drugacije i tako naruceno.
- Imena klubova: zadrzati konvenciju vec koriscenu na sajtu (npr. Celzi/Čelzi za Chelsea, Siti za City, Đokeres za Gyokeres) — proveriti postojece postove pre nego sto se izmisli nova transliteracija.
- Kad se navodi cinjenica ili statistika koja nije opstepoznata (transfer, forma, rezultat), proveriti je pre objave. Ne pretpostavljati.

## 6. Sta izbegavati

- Suv, izvestacki ton koji redja cinjenicu za cinjenicom bez price izmedju njih.
- Pretvaranje statistike u parentetican dodatak ("(2 asistencije, prvi posle X)") umesto da bude deo recenice.
- Prevelika opreznost / uravnotezenost kao glavni ton — ovo je fan blog, ne agencijski izvestaj.
- Predugacko objasnjavanje ocigledne stvari. Kratko i citljivo pobedjuje.
