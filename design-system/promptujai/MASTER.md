# PromptujAI · Výstup od zadání k agentům

Výtvarným motivem je výstup v 18 praktických krocích. Tři modré značky na rytině vedou na stejné adresy jako očíslované řádky pod ní. Každý řádek má šest dílů postupu. Stan patří prvnímu úkolu, chata vlastním postupům a vrchol testování agentů. Mapa s kompasem označuje nástroje. Přímý odkaz na nástroj je i v navigaci.

## Barvy a sazba

Hlavní inkoust `#102449`, doplňková modř `#154ACC`, červená `#E33823` pro cestu a vlajky v ilustracích. Světlé plochy jsou bílé a ledově modré. Zvlášť jsou definované sémantické barvy hlášení a stavů. Barva nikdy sama nenese informaci o splnění úkolu.

Manrope pro nadpisy a Inter pro ostatní text. Obě písma jsou lokální s latinkou i rozšířenou latinkou. Základní škála při výchozím nastavení je 14, 16, 19, 27, 44 a 98 px. Na užších obrazovkách se tři úrovně nadpisů a perex zmenšují plynule. Tituly vnitřních stránek jsou menší variantou hlavního nadpisu. Velikosti, odsazení, barvy a šířky jsou na začátku `src/styles.css`.

## Rozvržení

- Obsah do šířky 1 312 px včetně okrajů. Menu se mění na rozbalovací při 1 080 px.
- Pod 720 px zůstává jedna hlavní akce. Fáze mají vlastní dvousloupcovou sazbu pro název s obrázkem a postup s akcí.
- Od 860 px směrem dolů mají pole a výstup v builderu vzájemné zkratky. Přenos fokusu nemění URL.
- Interakce fungují bez animací. Čára postupu při čtení se kreslí jen v podporovaných prohlížečích bez omezení pohybu.
- Změny českých mezer se týkají prezentační vrstvy. Filtry, obsah schránky, datové soubory a exporty používají původní hodnoty.
