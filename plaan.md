# Kuukülvi projektiplaan

## 1. Projekti nimi

Kuukülv on eestikeelne külvikalender Androidile ja veebile.

## 2. Eesmärk

Kuukülv aitab koduaednikul otsustada, millal köögivilju Eesti oludes külvata, ette kasvatada või istutada. Äpp koondab taimede külvi- ja istutusajad, kohaliku ilmaprognoosi ja kasutaja aiatööde plaanid. Soovija saab sobivaid külvipäevi otsida ka kuufaasi järgi. Äpp märgib kuufaasil põhinevad soovitused pärimuslikuks.

## 3. Sihtgrupp

Äpp on mõeldud koduaednikele, kes kasvatavad köögivilju avamaal, rõdul või kasvuhoones. Algaja saab vaadata, millal esimeste külvidega alustada. Kogenud aednik saab kavandada näiteks järgmisi külve ning pidada peenarde ja tehtud tööde üle arvestust.

## 4. Funktsionaalsus

1. **Külvikalender.** Kasutaja valib kolmest rippmenüüst kultuuri, kasvukoha ja töö ning vaatab külvi, ettekülvi või istutamise ajavahemikku koos allikaviitega.
2. **Kuufaaside järgi otsimine.** Kasutaja vaatab valitud kuupäeva kuufaasi või valib kasvava või kahaneva kuu, et näha kuni kolme järgmist sobivat vahemikku taime külvi- või istutusaja sees.
3. **Külviplaan ja meeldetuletus.** Kasutaja salvestab plaani kindlaks päevaks või ajavahemikuks ning saab sisse lülitada telefoni meeldetuletuse.
4. **Külvipäevik.** Kasutaja märgib plaani tehtuks või lisab varasema külvi koos tegeliku kuupäeva, sordi ja märkmetega.
5. **Ilma- ja mullaprognoos.** Kasutaja valib Eesti asula ning vaatab seitsme päeva prognoosi, võimalikku öökülmaohtu, mulla temperatuuri ja niiskust. Kui prognoos katab osa külviajast, näeb kasutaja päevi, mil õhu ja mulla temperatuur vastavad valitud taime lävenditele.
6. **Aia ja peenarde haldamine.** Kasutaja lisab oma kultuure, talletab peenarde külvi- ja istutusajaloo, vaatab külvikorra soovitusi ning märgib hooldustöid tehtuks.
7. **Taimehooldus.** Kasutaja loeb hooldusjuhiseid ning saab arvutada potitomati või potikurgi järgmise väetamisvahemiku.

## 5. Tehnoloogiad

- **TypeScript** on rakenduse ainus programmeerimiskeel. Kasutajaliides kasutab React Native'i ning Expo pakub käivitus- ja ehitustööriistu mõlemale platvormile.
- **SQLite Androidis ja brauseri kohalik salvestus veebis** külviplaanide, päevikukirjete, aiaandmete ja viimase prognoosi jaoks.
- **`expo-notifications`** meeldetuletuste ajastamiseks Androidis.
- **Open-Meteo** asulaotsingu ning ilma- ja mullaprognoosi jaoks.
- **Rakendusega kaasas olevad külviaknad ja US Naval Observatory kuufaasiandmed** kalendri kasutamiseks võrguühenduseta.
- **Node.js ja npm** projekti käivitamiseks, TypeScripti tüübikontrolliks ja automaattestideks.

## 6. Teostusplaan

1. Kavandan põhivaated ning kogun Eesti oludele sobivad külvi- ja istutusajad koos allikate ja kuufaasiandmetega.
2. Ehitan külvikalendri, lisan taime ja tööviisi valiku ning rakendan kuufaasi järgi sobivate päevade otsingu Eesti ajavööndis.
3. Lisan külviplaanid, päeviku ja kohaliku salvestuse ning ühendan Androidi meeldetuletused plaanidega.
4. Ühendan asulaotsingu ning ilma- ja mullaprognoosi. Lisan prognoosi põhjal arvutatavad külviaknad ja võimaluse vaadata viimati salvestatud prognoosi.
5. Lisan aiavaate, peenarde ajaloo, külvikorra soovitused, hooldusjuhised ja väetamiskalkulaatori.
6. Käivitan automaattestid ja proovin põhiteekondi Androidis ja veebis. Androidis kontrollin ka meeldetuletuse saabumist ja rakenduse kasutamist lennurežiimis.

## 7. Valmisoleku kriteeriumid

- [ ] Äpp käivitub Androidis ja veebis ning vaated „Täna“, „Kalender“, „Hooldus“, „Päevik“ ja „Aed“ on eestikeelsed ja avatavad.
- [ ] Expo seadistus sihib Androidi ja veebi ning rakenduse lähtekood on TypeScriptis (`.ts` ja `.tsx`).
- [ ] Taime ja tööviisi valimisel näitab kalender külvi- või istutusaega koos allikaga. Kuufaasi järgi otsides kuvatakse kuni kolm järgmist sobivat vahemikku ning iga soovitatud päev jääb töö ajavahemikku ja vastab kell 12 Eesti aja järgi valitud kuufaasile. Puuduvate kuufaasiandmete korral jääb töö ajavahemik nähtavale.
- [ ] Külviplaani saab salvestada ja tehtuks märkida tegeliku külvikuupäevaga. Kuupäev, sort ja märkmed säilivad pärast äpi taaskäivitamist. Kalendrit, päevikut ja aeda saab kasutada lennurežiimis.
- [ ] Androidis saabub teavitusloa andmisel plaani kuupäeval või vahemiku alguses üks meeldetuletus kell 9 Eesti aja järgi. Plaani kuupäeva muutmine ajastab teavituse ümber ning plaani lõpetamine või kustutamine tühistab selle. Veebis selgitab plaani vaade, et meeldetuletused on saadaval Androidi äpis.
- [ ] Eesti asula valimisel kuvatakse seitsme päeva ilma- ja mullaprognoos ning külmaohu korral hoiatus. Võrguvea korral on varem salvestatud prognoosi juures vastav märge.
- [ ] Aiavaates saab lisada oma kultuuri, salvestada peenrale istutuse ja märkida selle hooldustöö tehtuks. Potitomati või potikurgi hooldusvaates kuvatakse sisestatud kuupäeva põhjal järgmine väetamisvahemik.
- [ ] README juhiste järgi saab äpi käivitada ning `npm run typecheck` ja `npm test` lõpetavad veata.
