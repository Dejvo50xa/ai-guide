# PromptujAI: další rozvoj

## Hotovo v tomto návrhu

Světlý design podle Davidovy roadmapy, mobilní navigace, katalog modelů s filtrem a vyhledáváním, šest interaktivních workflow s kopírovatelnými prompty, modernizace doporučení pro reasoning a strukturované výstupy, rozšířený slovník a přístupné detaily technik. Původní akademie a nástroje jsou zachovány. Web neodesílá zadání do API.

## Hotovo 22. 12. 2026

Web je rozdělený na úvod, tři fáze (Začátečník, Pokročilý, Master, každá se šesti kroky a závěrečným úkolem) a stránku Nástroje, česky i anglicky. Texty fází jsou v `src/content/stages.cs.js` a `stages.en.js`, adresy v `src/routes.mjs`. Odškrtnuté kroky se ukládají jen v prohlížeči (`promptujai.progress.v1`). Staré odkazy typu `/#techniky` přesměrují na novou stránku. Údaje o bezplatných verzích Claude a Gemini jsou ověřené 22. 12. 2026 na claude.com/pricing a gemini.google/subscriptions; tarif ChatGPT se nepodařilo ověřit, proto ho web neuvádí.

## Hotovo 30. 9. 2026

Redesign „Refined blue“ (viz `design-system/promptujai/MASTER.md`), anglická verze celého webu na `/en/` a `/en/repositories/`, cesty podle profese (4 role × 3 úkoly s kritérii dobrého výsledku) a trénink promptování (4 cvičení s lokální kontrolou pěti částí zadání a vzorovou verzí). Body 2 a 3 níže jsou tím v základní podobě hotové; cesty lze rozšířit na 5 úkolů na roli.

## Doporučené další kroky v pořadí přínosu

1. **Osobní knihovna a pokrok.** Uložené prompty, rozečtené lekce a dokončené úkoly lokálně v prohlížeči. Bez registrace; s exportem a vysvětlením, že data se nesynchronizují.
2. **Cesty podle profese.** Marketing, kancelářská práce, podnikatel a vývojář. Každá cesta 5 konkrétních úloh s ukázkovými vstupy a kritérii dobrého výstupu.
3. **Trénink promptování.** Uživatel opraví vágní zadání a porovná ho s vysvětlenou ukázkou. Hodnocení podle explicitních kritérií, bez předstírání přesného AI skóre.
4. **Porovnání na stejném úkolu.** Zveřejnit skutečné výsledky několika modelů: prompt, verze, datum, nastavení, čas a metodika. Žádné smyšlené benchmarky. Případné API vyžaduje serverovou vrstvu a rozpočet.
5. **Redakční aktualizace katalogu.** Změny modelů ověřovat proti primárním zdrojům. Ukládat datum pro každý záznam a historii změn. Automatický monitoring může změnu navrhnout; publikaci ověří editor.
6. **Průvodce aplikacemi.** Vedle modelů vysvětlit rozdíly mezi aplikací, modelem a nástroji: práce se soubory, vyhledávání, projekty, integrace. Dostupnost a tarif ověřovat samostatně.
7. **Praktické multimodální lekce.** Obrázek z reference, přepis nahrávky s kontrolou, video storyboard. Použít vlastní či licencované příklady a uvést skutečné podmínky použití.

## Později, až bude ověřená poptávka

Účty se synchronizací, placené kurzy, komunitní šablony a živé generování. Tyto funkce přinášejí správu dat, moderaci, provozní náklady a složitější onboarding; zatím není nutné je zavádět.

## Zdroje a redakční omezení

Ověřeno 13. 12. 2026 (změny proti 15. 11.: OpenAI GPT-6.3 Astra, GPT-6.2 Sol a nový GPT-6.1 Terra; Anthropic doplněn Haiku 5.5; Google Gemini 4 Carbon / Neon / Hydrogen, Argon končí 15. 12. 2026; Nano Banana 3; Gemini Transcribe 1 místo 3.5 Transcribe). Dříve: ověřeno 15. 11. 2026 (změny proti 23. 10.: Anthropic Claude Fable 5.2 místo 5.1; OpenAI GPT-Image-2.6 Sunburst / Flare; Google Gemini 4 Carbon / Argon místo Argon / 3.8 Flash, který Google označuje jako předchozí generaci). Předtím ověřeno 23. 10. 2026 (změny proti 7. 9.: OpenAI GPT-6.1 Sol / GPT-6 Luna a GPT-Image-2.5; Anthropic Opus 5.5 / Sonnet 5.5; Google Gemini 4 Argon, Nano Banana 2.1 a Gemini Omni Flash, protože Veo 3.1 Preview v Gemini API skončil 22. 10. 2026):
- OpenAI: https://developers.openai.com/api/docs/models
- Anthropic: https://platform.claude.com/docs/en/models/overview
- Google: https://aistudio.google.com/docs/models
- Google video (konec Veo 3.1 Preview): https://ai.google.dev/gemini-api/docs/video
- Reasoning: https://developers.openai.com/api/docs/guides/reasoning-best-practices

Katalog vychází z popisů výrobců, nikoliv vlastního srovnávacího testu. Zařazení podle úkolů a tipy představují redakční doporučení. API modely nejsou automaticky dostupné ve všech spotřebitelských aplikacích. Ceny a limity tarifů se neodhadují.
