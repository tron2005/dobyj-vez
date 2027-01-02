# Dobyj věž

Obrácená tower defense hra ve vesmíru, v retro stylu starých vektorových automatů. Věž se nebrání před vámi, vy ji dobýváte: posíláte na ni flotilu a patro po patru ji bouráte.

Hra běží v prohlížeči a dá se přidat na plochu telefonu jako aplikace (PWA). Funguje na Androidu i na iPhonu a po prvním spuštění i bez internetu.

Hra je česky a anglicky. Jazyk se přepíná v Nastavení nebo v návodu.

Postup se dá uložit do účtu Google (v hlavní nabídce, nebo Nastavení → Účet). Pak je stejný na telefonu i na počítači, když se na obou přihlásíte stejným účtem. Bez přihlášení zůstává jen v zařízení.

**English:** *Dobyj věž* (“Conquer the Tower”) is a reverse tower defense in space with a retro vector look: instead of defending the tower, you send your fleet to take it floor by floor. Play it at https://tron2005.github.io/dobyj-vez/ – it switches to English automatically when your phone is not set to Czech.

### Jak přidat další jazyk

Všechny texty jsou ve slovnících `TXT` na začátku `index.html` (blok nad kódem hry). Stačí zkopírovat celý slovník `en`, dát mu zkratku jazyka (třeba `de`) a přeložit hodnoty vpravo. Klíče vlevo a značky `{0}`, `{1}` (místa pro čísla) zůstávají. Co v novém slovníku chybí, hra vezme z angličtiny. Nový jazyk se sám objeví v přepínači.

## Jak hrát

- Hra se otevře v **hlavní nabídce**. Odtud jde do útoku a do všech ostatních částí. V boji je vidět jen to, co k němu patří, a zpátky do nabídky se jde přes pauzu nebo tlačítkem Zpět v telefonu. Rozehraný útok mezitím počká.
- Flotila letí k věži sama, krouží kolem ní a střílí. Věž se brání.
- **Hra se otevírá postupně.** V prvním útoku jsou jen dva nákupy v Dílně a jedna superzbraň. Po něm se otevře výzva týdne a Základna s loděmi a vylepšeními, po druhém útoku zbytek Dílny a další superzbraně, po třetím Přehled s postupem, trofejemi a statistikami. Co je nové, hra po útoku napíše a v nabídce označí slovem „nové“.
- Každý zásah věže přinese **kredity**. V **Dílně** (Útok, Odolnost, Hospodaření) za ně posílíte flotilu, ale jen do konce útoku.
- Každé dobyté patro přinese **krystaly**. Na **Základně** za ně koupíte nové lodě (drony, fregaty, bombardéry, raketové křižníky, mateřské lodě), vylepšíte sílu a pancíř každého druhu lodi zvlášť a koupíte trvalá vylepšení a superzbraně. U každé lodi vidíte její čísla: útok, odolnost, rychlost, dosah a nabíjení. Drony a fregaty létají navíc, těžší lodě se střídají se stíhačkami.
- Ztracené lodě berou **morálku**. Když jedno patro trvá déle než minutu (se strážní lodí déle než dvě), posádky se unaví a morálka klesá taky. Na nule flotila ustoupí a útok začne znovu od 1. patra. Krystaly a vše ze základny zůstávají.
- Po útoku hra napíše, co flotilu zastavilo, a doporučí, co koupit. Předčasně útok ukončíte v pauze (tlačítko nahoře).
- **Superzbraně** (Orbitální úder, EMP, Turbo, Opravná vlna) se nabíjejí a samy vystřelí. Jde je spustit i klepnutím.
- **Generální útok** (od 4. sektoru): nabíjí se za dobytá patra, ne časem, a spouští ho vždycky jen hráč tlačítkem vlevo dole. Průlom na 8 sekund několikrát zesílí palbu, Druhá vlna přivolá další lodě a vrátí morálku, Obchvat srazí celé patro (strážní loď obejít nejde). Odemykají se na Základně mezi Superzbraněmi a vybraný je vždycky jeden.
- Každé 10. patro hlídá **strážní loď**, od 70. patra dvě. Dokud létá, věž dostává jen slabší zásahy.
- Po dobytí 25. patra se otevře další **sektor**: věž v něm sílí rychleji, ale dává víc kreditů a krystalů. Od druhého sektoru umí každá věž něco navíc, například se kryje otočným štítem nebo vysílá vlastní stíhačky. Vybírají se v hlavní nabídce šipkami u věže. Co věž umí a co na ni platí, ukáže otazník u jejího jména, v hlavní nabídce i v pauze.
- Po dobytí 25. patra v 10. sektoru se otevře **Velká věž**. Má 250 pater v deseti částech a na rozdíl od ostatních věží jde dobýt celá. Na každou část stačí jeden vyhraný útok a zůstane dobytá. Každá umí dvě věci naráz a dá trvalou odměnu: sílu nebo odolnost lodí, nebo místo pro další prototyp. Za celou věž je vzhled Zlatý.
- **Hra nemá konec.** Za Velkou věží začíná další **galaxie** s deseti novými sektory a vlastní Velkou věží, a tak pořád dál. Při dvou útocích denně vydrží jedna galaxie asi tři až čtyři týdny. Ve druhé galaxii umí každá věž dvě věci naráz, od druhé Velké věže tři. V každé další galaxii jde za jádra postavit **novou generaci lodí**: je hned dvakrát silnější i odolnější a má o 25 úrovní víc. Tři hlavní výzkumy mají v každé galaxii o 10 úrovní víc a trofeje dávají dvojnásobek.
- Na začátku útoku **kamera sjede podél věže** z výšky dolů, v novém sektoru je průlet delší a věž představí. Přeskočíte ho klepnutím, vypnout jde v Nastavení.
- **Přehled** ukazuje mapu cesty: dobyté věže, kde hráč právě je, a další dvě galaxie. Klepnutím na věž se ukáže, co umí a co na ni platí, a jde na ni rovnou zaútočit. Pod Velkou věží jsou její části a odměny. Dál jsou tu nejvyšší úrovně výbavy, co každá věž umí od kterého patra, milníky, trofeje a statistiky. Věže v sektorech poslední patro nemají.
- **Základna** se v nabídce zvýrazní, když máte krystaly na něco nového. Od deseti nákupů výš tam jde **nakoupit naráz**: hra ukáže seznam a cenu a po potvrzení koupí všechno od nejlevnějšího.
- **Laboratoř** se otevře s druhým sektorem. Výzkumy platíte krystaly a běží ve skutečném čase, i když je hra zavřená. Na začátku běží jeden naráz a tři můžou čekat ve frontě, další dvě pracoviště se dají koupit.
- **Prototypy** (Laboratoř → Prototypy) jsou vzácné kusy výbavy, které změní boj. Sestavíte je z **jader**. Ta dávají zničené strážní lodě a úkoly na den a jdou za ně vyměnit i krystaly, každá další výměna ten den zdraží. Zapnuté můžou být dva, od šestého sektoru tři a další tři místa dá Velká věž.
- **Samonákup:** tlačítko nahoře v Dílně, po kterém hra 10 minut nakupuje za hráče ze všech tří částí, vždycky to nejlevnější. Stojí krystaly, poprvé je zdarma a jde spustit, kolikrát hráč chce. Čas ubývá jen během útoku. Otevře ho stejnojmenný výzkum v Laboratoři, jeho další úrovně čas prodlouží a poslední začne i další útok.
- **Milníky** (10., 25., 50. patro a dál) dají jednou hodně krystalů.
- **Trofeje:** v každém sektoru šest, za strážní lodě a milníky. Každá dává trvalý bonus. Sbírka i milníky jsou v Přehledu v části Trofeje.
- **Zrychlení hry** (až 5×) si odemknete za krystaly na Základně v části Vylepšení. Rychlost se přepíná tlačítkem vpravo nahoře.
- **Výzva týdne** (v hlavní nabídce nahoře, otevře se po prvním útoku): pětiminutový útok s půjčenou flotilou, která je pro všechny stejná. Každé pondělí platí jiné pravidlo. Za dobytá patra jsou krystaly, každá odměna jednou za týden. Přihlášení hráči s přezdívkou se porovnají v **žebříčku**.
- **Úkoly na den** (v hlavní nabídce, otevřou se s Laboratoří): každý den tři krátké úkoly za jádra, za třetí je odměna dvojnásobná. Stačí na ně jeden až dva útoky a odměna se připíše sama. Když má hráč dobývat bez jedné superzbraně, samočinná střelba ji v tom sektoru nechá stranou.
- **Úkoly na týden** (ve stejném okně, od 3. sektoru): tři větší za jádra i krystaly, nové každé pondělí. Chtějí asi tolik, co hráč zvládne za šest průměrných útoků, takže na ně nemusí hrát každý den.
- **Pochlubit se** (tlačítko u rekordu po útoku a ve výzvě týdne) pošle výsledek s odkazem na hru. Kdo otevře odkaz z výzvy, uvidí výsledek, který má překonat. Pozvat do hry bez výsledku jde z Nastavení.
- **Denní zásoby:** každý den, kdy hru otevřete, dostanete krystaly. Sedmý den nejvíc. Vynechaný den nevadí.
- V **Dílně** jde kupovat po jedné úrovni, po deseti nebo kolik stačí kredity (tlačítko „kupovat“ vedle částí dílny).
- Verzi hry, novinky a jazyk najdete v Nastavení.
- V **Dílně** jsou od začátku jen základní vylepšení, ostatní se odemykají natrvalo za krystaly na Základně v části Vylepšení. Každé vylepšení má strop. Nad ním jde kupovat dál, ale mnohem dráž. Strop zvedne Pokročilá dílna, na Základně nebo přímo v boji. Od 4. sektoru jde přikoupit ještě Soustředěná palba, Trhliny, Záchranné čluny a Deflektory. Co je hotové, řadí se na konec seznamu.
- Když dáte hru na pozadí, zamknete telefon nebo ji zavřete, útok se **pozastaví** a po návratu počká na klepnutí.
- Když hru zavřete, flotila dál sbírá kredity a krystaly, jen pomaleji než při hraní a nejvýš za 8 hodin (výzkum Dlouhé hlídky to prodlouží až na 16).
- V **Nastavení** si vyberete vzhled (bílý vektor, zelený monitor, jantarový monitor, osmibitové barvy a zlatý, ten je za celou Velkou věž) a zapnete nebo vypnete zvuk, vibrace, efekt starého monitoru a volbu Nechat displej zapnutý (displej pak během útoku sám nezhasne).

## Instalace na telefon

Otevřete adresu hry v telefonu (po zveřejnění na GitHub Pages: `https://tron2005.github.io/dobyj-vez/`).

**Android (Chrome):** ve hře v **Nastavení** klepněte na **Přidat**, nebo v nabídce Chromu ⋮ zvolte **Přidat na plochu** / **Nainstalovat aplikaci**.

**iPhone (Safari):** otevřete nabídku **Sdílet** (čtvereček se šipkou, v novějším Safari pod tlačítkem •••), zvolte **Přidat na plochu** a potvrďte **Přidat**.

Když se hra otevře uvnitř jiné aplikace, třeba Messengeru, zvolte nejdřív v její nabídce **Otevřít v prohlížeči**. Uvnitř aplikace se nejde přihlásit přes Google ani přidat hru na plochu.

Bez přihlášení se postup ukládá jen v tom zařízení a prohlížeči, kde hrajete. Na iPhonu má hra přidaná na plochu vlastní úložiště, oddělené od Safari. S účtem Google (Nastavení → Účet) se postup přenáší mezi zařízeními. Na iPhonu je přihlášení vyzkoušené v Chromu, ve hře přidané na plochu zatím ne.

## Soubory

| Soubor | K čemu je |
|---|---|
| `index.html` | celá hra: vzhled, pravidla i kreslení |
| `manifest.webmanifest` | název, barvy a ikony aplikace na ploše |
| `sw.js` | offline režim: hra se načítá z mezipaměti a novou verzi si stáhne na pozadí |
| `icons/icon.svg` | zdroj ikony |
| `icons/nahled.png` | obrázek, který se ukáže u odkazu na hru ve zprávě |
| `icons/make-icons.sh` | z `icon.svg` vyrobí PNG ikony (potřebuje Chrome a Python s Pillow) |
| `CHANGELOG.md`, `CHANGELOG.en.md` | co je nového v každé verzi (česky, anglicky) |
| `privacy.html` | zásady ochrany osobních údajů (česky a anglicky), odkazuje na ně Google i hra |

## Účet a ukládání postupu

- **Server:** projekt `dobyj-vez` v Supabase (Frankfurt, zdarma), adresa `https://lbjvnwjknpgwywdhwfjx.supabase.co`. Ve hře je jen veřejný klíč (`SBK`), který sám nic neodemkne.
- **Tabulky:** `saves` (jeden řádek na hráče: postup, rekord, krystaly, verze, čas) a `save_backups` (nejvýš 5 starších verzí). Každý hráč smí číst a měnit jen svůj řádek, nepřihlášený nic. Zálohy zapisuje jen databáze sama: nejvýš jednou za 6 hodin, vždy když by se snížil rekord a vždy když hráč při rozporu přepíše postup v účtu.
- **Zálohy ve hře:** Nastavení → Uložený postup → Zálohy postupu (okno `#baks`). Ukáže zálohu v zařízení (`localStorage` klíč `dobyj-vez-bak`, vzniká při převzetí postupu z účtu a při vrácení zálohy) a zálohy v účtu (`save_backups`, hra je jen čte). Vrácenou zálohu hra u přihlášeného zapíše do účtu jako přepsání, takže databáze uloží nahrazený postup. Nastavení (vzhled, zvuk, vibrace, ovládání, jazyk), denní zásoby a přečtené novinky zůstávají ze současného postupu.
- **Žebříček výzvy:** tabulky `players` (přezdívka) a `challenge_results` (nejlepší výsledek hráče v každém týdnu). Přímo se k nim přes API nikdo nedostane, hra volá čtyři funkce: `challenge_board(p_week)` vrátí prvních deset a volajícího, `challenge_submit(p_week, p_score, p_version)` zapíše lepší výsledek (jen běžící týden, první den i minulý), `set_nick(p_nick)` nastaví přezdívku a `leave_board()` smaže přezdívku i výsledky. Ven jde jen přezdívka a výsledek, nikdy e-mail ani id.
- **Víc otevřených oken:** okna jednoho prohlížeče sdílejí `localStorage`, ale každé drží postup i přihlášení v paměti. Ukládat proto smí jen to, které právě hraje (`wOk`). Značku má v klíči `dobyj-vez-okno` a drží k ní zámek (Web Locks, `wTake`). Schované okno nic nezapisuje. Po návratu se ověří zámek (`wBack`): když ho okno pořád má, pokračuje, jinak počká, až se úložiště přestane měnit, a načte se znovu (`wGo`). Čekání je nutné, protože karta, kterou telefon úplně zastavil, vidí po probuzení chvíli stará data. Hraje-li se zároveň v jiném okně, ukáže se okno `#jinde` (`wStop`).
- **Smazání účtu:** funkce `delete_my_account()` smaže účet volajícího i s postupem, zálohami, přezdívkou a výsledky.
- **Přihlášení:** Google, klíč je v Google Cloud v projektu „Dobyj vez“. Návratová adresa po přihlášení musí být v Supabase povolená (`https://tron2005.github.io/dobyj-vez/**`).
- **V kódu:** blok „účet Google a ukládání postupu“ v `index.html`. Každé uložení má značku a seznam předchozích značek. Podle nich zařízení pozná, jestli postup v účtu navazuje na jeho vlastní (pak ho převezme), nebo jestli se hrálo zvlášť (pak se hráče zeptá). Uložení, které může být ještě na cestě (`AC.tr`), si pamatuje, dokud účet nepostoupí, aby se po novém načtení stránky neptala na vlastní postup. Při návratu (znovu zobrazená hra, nebo první klepnutí po 20 s klidu v otevřeném okně) porovnává postup z okamžiku návratu, ne z chvíle, kdy účet odpoví a útok už zase běží.
- **Dvě zařízení najednou:** uložení nese i čas posledního dotyku hráče (`ia`, v čase serveru). Když se dvě otevřené hry rozejdou, platí ta, na kterou hráč sáhl později. Na opuštěném zařízení se hra pozastaví (okno `#jinde`, tlačítko Hrát tady načte postup z účtu). Zeptá se, jen když by se zahodilo víc než 150 s běžící hry nebo něco, co tam hráč sám udělal, když druhé zařízení hraje verzi starší než 3.1, nebo když se zařízení o postup přetahují. Otevření hry je dotyk, návrat k ní až po pěti sekundách, načtení po aktualizaci ne.
- **Účet bez postupu:** Google se při přihlášení vždy zeptá na účet (`prompt=select_account`). Když je zvolený účet prázdný, hra to řekne v návodu, v okně po přihlášení nebo v nabídce a nabídne jiný (`aNew`, `aNone`).
- **Prázdný postup** (nezavřený návod, nebo nejvýš 1. patro bez nákupů) se nikdy neptá: prázdné zařízení převezme postup z účtu a prázdný postup v účtu přepíše zařízení s odehraným postupem.
- **Hlášení chyb:** Nastavení → Nahlásit chybu nebo nápad (okno `#rep`). Zpráva se jen zobrazí a hráč ji sám pošle (`navigator.share`) nebo zkopíruje. Skládá ji `repInf`: verze a čas, zařízení a prohlížeč (`repDev`), displej a plynulost v boji (`fpA`), nastavení, postup, kredity, krystaly a jádra, výzva, výzkumy, dnešní úkoly a účet. Z účtu v ní není nic, jen jestli se postup uložil. Poslední tři chyby hry drží `localStorage` klíč `dobyj-vez-err`.
- **Pauza při odchodu:** `setPause(p, a)`, kde `a` = 1 je pauza, kterou si hra dala sama při odchodu (`visibilitychange`) nebo po otevření (`autoP`). Když se po návratu ukáže jiné okno, útok se rozběhne jeho zavřením (`unP`). Když se stránka načte sama (aktualizace, převzetí postupu), stav pauzy přenese `sessionStorage` klíč `dv-re` (`reGo`).
- **Skryté prvky:** pravidlo `[hidden]{display:none!important}` drží skryté i prvky, kterým styl nastavuje `display` (třeba tlačítka `.pri` a `.sec`).
- **Pozor:** bezplatný projekt Supabase se uspí, když ho týden nikdo nepoužije. V přehledu Supabase ho jde probudit.

## Obrazovky

- `tab` říká, kde hráč je: `home` hlavní nabídka, `run` boj nebo jeho výsledek, `base`, `lab`, `ovw` a `opt` stránky z nabídky. Části stránek jsou v `CATS`. Po otevření hry je hráč v nabídce, jen úplně nový jde rovnou do prvního útoku.
- `view()` nastaví podle `tab` třídu na `body` (`v-home`, `v-run`, `v-end`, `v-page`) a styl podle ní ukáže jen to, co na obrazovku patří. Útok běží jen v boji, jinde stojí.
- Řádky nabídky skládá `menuUI()`: název, co na hráče v té části čeká a případně značka „nové“. Zvýrazněný řádek znamená, že tam má hráč co udělat.
- `hist()` drží u každé obrazovky kromě nabídky jeden záznam v historii prohlížeče. Díky tomu tlačítko nebo gesto Zpět zavře okno nebo vrátí hráče do nabídky a hru nezavře.
- Krátké zprávy vypisuje `say()`: v boji nad věží, jinde nahoře na displeji.
- **Otáčení displeje** si hráč vybírá v Nastavení (jen na telefonu s Androidem): Automaticky, Na výšku, Na šířku. Volba je v `localStorage` pod klíčem `dobyj-vez-otoc` pro hru z ikony a `dobyj-vez-otoc-web` pro kartu v prohlížeči, účet ji nepřenáší. Chrome dovolí displej zamknout jen hře, která běží přes celou obrazovku. Manifest má proto `display: fullscreen`, `orientation: portrait` platí hned od spuštění a `oriGo()` ho pak změní podle volby. Starší ikona (`standalone`) a karta v prohlížeči se na celý displej přepnou prvním klepnutím. iPhone zamykání webovým hrám nedovoluje, tam je místo tlačítek krátký návod.
- **Klávesnice:** na celém displeji Chrome políčko nad klávesnici sám neposune. `kbUI()` proto okno (`.full`) zkrátí o výšku klávesnice (`--kb`, třída `kb` na `body`) a políčko posune do části, která zůstala vidět. Každé nové políčko má proto být v okně `.full`.
- Hlášky přímo v boji dělá `text()`. Místo si najde sama: nepřekryje jinou hlášku, řádky nahoře ani tlačítka superzbraní, která na telefonu leží přes hřiště (`freeY`). Co si má hráč přečíst i při zrychlené hře, dostane `r:1`. Druhý řádek patří do `d`, ne do další hlášky, a `k` označí druh, ze kterého má zůstat vidět jen ta poslední. Nápisy menší než 19 (KRIT) se kreslí první, hlášky až přes ně na tmavém podkladu.

## Vyvážení hry

Čísla, která určují obtížnost, jsou v `index.html` pohromadě u `TRAITS` a `SECH`:

- `SECH` a `SECK`: kolikrát víc života má věž na 25. patře sektoru proti sektoru 1 a kolikrát víc dává krystalů. Rozdíl nabíhá plynule od 1. do 25. patra (`secUp`).
- `SFO`, `SFH` a `SFD`: čím je která věž zvláštní (`SFO`, od sektoru 2) a kolikrát víc nebo míň života a síly kvůli tomu má, aby byl sektor zhruba stejně těžký jako bez toho. Poslední sektor střídá všechno po `SFN` patrech. Chování je v `sfStep`, `inWay`, `hitWay`, `mirror` a `echo`, kreslení v `drawSf`, popisy v textech pod `sf`. V prvním sektoru a ve výzvě týdne se nic z toho nepočítá.
- `GTN`, `GTF`, `GTH`, `GTK`, `GTP`, `GTX` a `GTW`: Velká věž. Kolik má částí a pater v jedné části, jak rychle částem přibývá života a krystalů, kterou dvojici schopností má která část (`GTP`, poslední část je střídá podle `GTX`) a jaká je za ni odměna (`GTW`, od druhé věže pořád stejná). Uvnitř hry je část sektor s číslem nad `SECN`, takže 11 je první část první věže a 21 první část druhé. Dobytá je, když má v `P.bs` aspoň `GTF`. Obtížnost dvojic vyrovnává `SFH` stejně jako u sektorů. Odměny sečte `gtCalc` do `GB`, vítězství řeší `gtWin` a `winStep`, okno po útoku `gtEnd`.
- `crB` a `OFFK`: `crB` je „hodina těžby“ podle nejlepšího rekordu. Počítají se z ní denní zásoby, odměny výzvy, výměna za jádra a cena dokončení výzkumu. Se zavřenou hrou přibývá jen její část `OFFK`.
- `OVC`: kolikrát zdraží každá úroveň v Dílně nad stropem. Strop počítá `rMax`, cenu i s přirážkou `rCost`. Ve výzvě týdne je strop napevno (`rLim`).
- `FOC`, `FOT`, `TRH`, `CLU`, `DFL` a `DFM`: síla čtyř vylepšení Dílny, která se otevírají až od sektoru `UPS` (v `RU` mají `up:1`). Trhliny ukládají do `S.ck`, s jakou částí života patro začalo. Nad ni se věž neopraví, jinak by z nich opravami skoro nic nezbylo. Ve výzvě týdne tahle vylepšení neplatí (`ruOk`).
- `GU`, `GUN`, `GUS`, `GUR`, `GUA` a `GUB`: druhy Generálního útoku, kolik pater ho nabije, jak dlouho trvá Průlom, kolik únavy nechá Druhá vlna a ceny síly a rychlejšího nabití. Dobytá patra počítá `guAdd` do `S.gn`, spouští ho jen `guGo` z tlačítka. Koupené druhy jsou v `P.un['q_…']`, vybraný v `P.gu`. Ve výzvě týdne není.
- `SAM` a `SAC`: kolik minut dá jedno spuštění samonákupu podle úrovně výzkumu a kolik hodin těžby (`crB`) stojí. Zbývající vteřiny drží `P.sa` (dokud není nastavené, je spuštění zdarma), ubírá je `samTick` ve smyčce hry ve skutečném čase, nakupuje `autoShop`. Ve výzvě týdne neplatí.
- `SHM`: od kolika možných nákupů se nabízí Nakoupit naráz. Seznam počítá `shopPlan` na kopii úrovní, takže sám nic nekoupí.
- `HPL` a `DML`: jak věži roste život a síla střel s každým patrem.
- `TRAITS`: na kterém patře se věž naučí novou schopnost. Do 32. patra to jsou schopnosti důležité pro postup sektory, další (37., 43., 54., 66., 84., 97.) jsou pro lov milníků v nižších sektorech.
- `beamStep` a `mineStep`: otočný paprsek a miny. Síla dvou strážních lodí je ve `spawnGuard`.
- `RS` a `XP`: výzkumy v laboratoři (cena, délka, nejvyšší úroveň) a prototypy. Účinky jsou zvlášť, hlavně v `dmgMul`, `hpMul`, `rateMul`, `hitTower`, `hitGuard`, `beamStep`, `mineStep` a `timeLoop`. Při změně procent je potřeba upravit obojí.
- `tireAt`: po kolika sekundách na jednom patře se posádky unaví. Díky tomu každý útok skončí.
- `spawn`: jaké lodě přilétají. Drony a fregaty (`XT`) létají navíc, poměr určuje `UT[…].w`. Kdyby braly místo stíhačkám, první koupené lodě by začátečníkovi útok oslabily. Ve výzvě týdne zůstává původní poměr, protože její pravidla jsou vyladěná na něj.
- `ODN` a `RU0`: co se novému hráči otevře po kterém útoku a které dva nákupy má v Dílně od začátku. `P.od` je, kolik toho má odkryté (0 v prvním útoku, 3 = všechno), `P.nw` části, které ještě neotevřel (v nabídce mají značku „nové“). Kdo hrál už před verzí 3.3, má hned všechno. Nová část hry pro pokročilé patří do `ODN` taky.

Podle simulací z prosince 2026 a ledna 2027 se sektor 2 otevře zhruba po 3 až 13 útocích. Sektor 10 otevře hráč, který používá laboratoř a všechno utrácí, zhruba po 15 až 40 útocích, bez laboratoře po 50 až 75. Při dvou útocích denně pak první část Velké věže padne kolem 10. dne a celá věž kolem 20. dne, když hráč plní i úkoly na den.

## Laboratoř a prototypy

- `P.lv['l_…']` je zaplacená úroveň výzkumu, `P.lb` pracoviště a běžící i čekající výzkumy s časem začátku a konce. Úroveň se zaplatí hned, ale platí až po čase konce.
- Jestli je výzkum hotový, pozná hra jen podle hodin (`labCalc`). Díky tomu běží i se zavřenou hrou, server k tomu není potřeba a dvě zařízení se stejným účtem se nerozejdou.
- `P.co` jsou jádra, `P.lv['x_…']` úrovně prototypů a `P.px` seznam zapnutých. `P.xc` je den poslední výměny krystalů za jádra a kolikátá ten den byla, cena je v `xcCost`.

## Výzva týdne

- Pravidla jsou v `index.html` v poli `WR`, výbava společná pro všechny ve `WLV`, délka útoku ve `WKT`. Názvy a popisy pravidel jsou ve slovnících `TXT` v části `wkr`.
- Týden je pořadí od 1. 1. 1970, začíná v pondělí 0:00 UTC (`wkNow`). Pravidlo určuje jen číslo týdne, takže ho mají všichni stejné i bez serveru. Nové pravidlo se přidává na konec pole. Přidání změní pořadí v dalších týdnech, proto je dobré nejdřív nechat doběhnout právě běžící kolo.
- Výsledek je počet dobytých pater × 100 + procenta dalšího patra, třeba 3841.
- `K` je výbava a pravidlo běžící výzvy (`null` = běžný útok), `S0` běžný útok, který zatím čeká, `S1` útok výzvy. Co patří k běžné hře, se během výzvy počítá přes `own(…)`. Rozehraná výzva se ukládá dovnitř běžného útoku (`wr`), takže starší verze hry na jiném zařízení prostě pokračuje běžným útokem.
- `P.wk` je záznam hráče: `w` týden, `b` nejlepší výsledek, `n` počet pokusů, `r` vybrané odměny.
- Obtížnost pravidel je vyladěná simulací tak, aby dobrý hráč došel na 37. až 41. patro a kdo skoro nenakupuje, na 18. až 25. Po změně čísel je potřeba ji přeměřit. Velikost displeje na výsledek skoro nemá vliv.
- Výsledky počítá hra u hráče, server hlídá jen týden, rozsah a přezdívku. Žebříček tedy stojí na důvěře.

## Úkoly na den

- `P.uk` je `{d, v, t}`: den, jestli je hráč už viděl, a tři úkoly (k tomu někdy `b`, viz níž). Úkol má `k` druh, `n` kolik je potřeba, `c` kolik už je, `r` odměnu, `u` = 1, když je odměna v krystalech, `x` vylepšení nebo superzbraň a `s` sektor.
- `P.uw` je `{d, v, t}` pro úkoly na týden: číslo týdne (`wkNow`, mění se spolu s výzvou týdne) a tři úkoly. Ty mají navíc `w` = 1 a `y` = krystaly, `r` jsou vždycky jádra. Losuje je `uwWeek` ze skupin `UWT`, velikost počítá `UWM` a odměnu určují `UWC` (jádra krát nejvyšší sektor) a `UWY` (za kolik běžných útoků je krystalů, jeden útok počítá `crRun`). Otevřou se se sektorem `UWS`. Počítají se stejnými `ukAdd` a `ukSet` jako denní.
- Losuje je `ukDay` podle data, takže na všech zařízeních stejného účtu vyjdou stejně. Z každé skupiny v `UKT` je jeden a včerejší druh se neopakuje. Jak velký úkol bude, počítá `UKM` z toho, kam hráč došel. Když by ho dnes splnit nemohl, vrátí nic a vezme se jiný.
- Nové úkoly přijdou s novým dnem v nabídce nebo s dalším útokem. Kdo hraje přes půlnoc, dokončí ty rozdělané. Otevřené okno úkolů se přitom samo přepíše na nové (`ukDay`).
- Počítá se přes `ukAdd` a `ukSet` přímo tam, kde se to ve hře stane. Nový druh úkolu znamená: přidat ho do `UKT`, velikost do `UKM`, text `uk.<druh>` do obou slovníků a zavolat `ukAdd` na správném místě.
- Tlačítko u úkolu v dobytém sektoru začne útok rovnou tam. `P.uk.b` je sektor, ze kterého hráč odešel; po splnění se výběr vrátí tam, pokud ho mezitím nezměnil sám (`setSec`). S útokem rozehraným jinde je místo tlačítka rada, co s ním.
- `ukNo` řekne, jestli má samočinná střelba superzbraň vynechat (úkol `bez`). `S.uz` jsou superzbraně, které v útoku už vystřelily.
- Odměna je za den čtyřikrát `secMax()` jader. Podle simulace to tempo sektorů ani Velké věže skoro nezmění, jen prototypy rostou rychleji.

## Průlet podél věže

Kreslí ho `drawFly` v `index.html`: malá trojrozměrná kamera ve stejných rozměrech jako hra (věž má poloměr 28, patro výšku 16). Na konci letu stojí kamera přesně nad 1. patrem v měřítku 1:1, takže záběr plynule přejde do hry. Spouští ho `flyGo` po klepnutí na Znovu do útoku a po prvním zavření návodu. Tvary věží podle sektoru jsou v `TW`.

## Vyzkoušení na počítači

```bash
python3 -m http.server 8000
```

Pak otevřete `http://localhost:8000/`. Offline režim funguje jen přes `http://localhost` nebo `https://`, ne při otevření souboru přímo z disku.

## Nová verze

1. Do `CHANGELOG.md` i `CHANGELOG.en.md` připište nahoru sekci s novinkami a do slovníků `TXT` (`cs` i `en`) položku `news`.
2. Zvyšte číslo verze v `sw.js` (`CACHE`) a v `index.html` (`VER`, ukazuje se v Nastavení).
3. Nahrajte změny na GitHub. Hráči dostanou novou verzi při druhém spuštění hry po nahrání.

Změna v `manifest.webmanifest` (ikona, název, celý displej) se do už nainstalované hry na Androidu dostane později. Chrome ji kontroluje nejvýš jednou denně a ikonu vymění, až když se telefon nabíjí, je na Wi-Fi a hra neběží.
