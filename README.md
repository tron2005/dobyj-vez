# Dobyj věž

Obrácená tower defense hra. Věž se nebrání před vámi, vy ji dobýváte: posíláte na ni vojsko a patro po patru ji bouráte.

Hra běží v prohlížeči a dá se přidat na plochu telefonu jako aplikace (PWA). Funguje na Androidu i na iPhonu a po prvním spuštění i bez internetu.

## Jak hrát

- Vojsko vyráží samo a míří k věži. Věž po něm střílí.
- Každá rána do věže přinese **zlato**. Ve **Výcviku** za něj posílíte vojsko, ale jen do konce útoku.
- Každé dobyté patro přinese **krystaly**. V **Táboře** za ně koupíte trvalá vylepšení, nové vojáky (běžce, lučištníky, obry) a kouzla.
- Padlí vojáci berou **morálku**. Když klesne na nulu, vojsko ustoupí a útok začne znovu od 1. patra. Krystaly a tábor zůstávají.
- Každé 10. patro brání **strážce**. Dokud žije, věž dostává jen slabší zásahy.
- Když hru zavřete, vojsko dál plení okolí. Po návratu dostanete zlato a krystaly, nejvýš za 8 hodin.

## Instalace na telefon

Otevřete adresu hry v telefonu (po zveřejnění na GitHub Pages: `https://tron2005.github.io/dobyj-vez/`).

**Android (Chrome):** ve hře klepněte na **Přidat na plochu** (záložka Výcvik), nebo v nabídce Chromu ⋮ zvolte **Přidat na plochu** / **Nainstalovat aplikaci**.

**iPhone (Safari):** otevřete nabídku **Sdílet** (čtvereček se šipkou, v novějším Safari pod tlačítkem •••), zvolte **Přidat na plochu** a potvrďte **Přidat**.

Postup ve hře se ukládá jen v tom zařízení a prohlížeči, kde hrajete. Na iPhonu má hra přidaná na plochu vlastní úložiště, oddělené od Safari.

## Soubory

| Soubor | K čemu je |
|---|---|
| `index.html` | celá hra: vzhled, pravidla i kreslení |
| `manifest.webmanifest` | název, barvy a ikony aplikace na ploše |
| `sw.js` | offline režim: hra se načítá z mezipaměti a novou verzi si stáhne na pozadí |
| `icons/icon.svg` | zdroj ikony |
| `icons/make-icons.sh` | z `icon.svg` vyrobí PNG ikony (potřebuje Chrome a Python s Pillow) |
| `CHANGELOG.md` | co je nového v každé verzi |

## Vyzkoušení na počítači

```bash
python3 -m http.server 8000
```

Pak otevřete `http://localhost:8000/`. Offline režim funguje jen přes `http://localhost` nebo `https://`, ne při otevření souboru přímo z disku.

## Nová verze

1. Do `CHANGELOG.md` připište nahoru sekci s novinkami.
2. Zvyšte číslo verze v `sw.js` (`CACHE`) a v `index.html` (text „Verze …“ v nápovědě).
3. Nahrajte změny na GitHub. Hráči dostanou novou verzi při druhém spuštění hry po nahrání.
