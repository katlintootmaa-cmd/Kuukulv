# Kuukülvi arenduslogi

## 2026-12-02

- Tõin [issue #2](https://github.com/katlintootmaa-cmd/Kuukulv/issues/2) Androidi muudatuse projektiplaaniga samale harule. Eemaldasin iOS-i ja veebi käivituskäsud, veebi otsesõltuvused ning platvormipõhised koodiharud. README ja projektiplaan nimetavad Androidi sihtplatvormiks ja TypeScripti rakenduse ainsaks programmeerimiskeeleks.
- `npm ci`, tüübikontroll ja kõik 27 testi läbisid. Expo eksport käsuga `expo export --platform all --no-bytecode` lõi ainult Androidi paketi. Tavalise ekspordi peatas Hermese kompilaatori tõrge `permission denied`. Androidi seadme- ja emulaatorikatsed jäid ootele.
- Täpsustasin ulatust hooldaja soovil. Kuukülv toetab Androidi ja veebi ühise TypeScripti koodibaasiga. Taastasin veebikäivituse ja kohaliku brauserisalvestuse. Meeldetuletused jäävad Androidi äppi. Uuendasin README-d, projektiplaani ja agentide juhiseid. [Issue #2](https://github.com/katlintootmaa-cmd/Kuukulv/issues/2) muutmise lükkas integratsioon tagasi (HTTP 403).
- Puhas paigaldus, tüübikontroll ja kõik 27 testi läbisid. Expo eksport käsuga `expo export --platform all --no-bytecode` lõi Androidi ja veebi paketid ning kohalik server tagastas veebi HTML-i ja skripti. Chrome'i peata režiim peatus GPU-protsessi veaga. Brauseris kasutamine ja Androidi seadmekatse jäid kontrollimata.
- Asendasin kalendri kultuuri- ja töövariandi nupud kolme seotud rippmenüüga (kultuur, kasvukoht ja töö). Uuendasin README-d ja projektiplaani. Tüübikontroll, kõik 27 testi ja Androidi ning veebi eksport ilma Hermese baitkoodita läbisid. Menüüde kasutuskatse brauseris ja Androidis jäi ootele. Sobivat GitHubi issue't ei leidnud ning uue loomise lükkas integratsioon tagasi (HTTP 403). GitHubi käsurea konto tunnus oli kehtetu.

## 2026-11-29

- Lisasin hoidla juurkausta eraldi projektiplaani `plaan.md`. Kontrollisin, et plaanis on kõik seitse nõutud jaotist, seitse kasutajafunktsiooni ja seitse valmisoleku kriteeriumi. Tüübikontroll ja kõik 27 automaattesti läbisid. [Issue #3](https://github.com/katlintootmaa-cmd/Kuukulv/issues/3)

## 2026-11-26

- Ühendasin GitHubi versiooni (lisakultuurid, istutuse tööviisid, kuufaasi valik ja andmekatvus, arenduslogi kaust, ümber nimetatud agendid) kohaliku tööga (kuupäevavorming `PP-KK-AAAA`, mulla prognoos, ilmapõhine külviaken, vaade „Aed“ ja oma kultuurid). Konfliktid lahendasin failides `App.tsx`, `src/calendar.ts`, `src/components.tsx`, `src/CareView.tsx`, `src/reminders.native.ts`, `tests/calendar.test.mts`, `README.md` ja `.gitignore`. Kohalikud logikirjed tõstsin sellesse faili.
- Eemaldasin Thuni päevatüübid (`src/thun.ts`, kalendri vaatevalik, test ja sõltuvus `astronomy-engine`). Kuufaasipõhine soovitus, ilma ja mulla järgi leitud külviaken jäid alles. Aia vormis valitakse taimeosa nüüd sildiga „Saagiks on“ (`plantParts` failis `src/garden.ts`).
- Jätsin välja põllukultuurid suvioder, kaer, suvinisu, talirukis ja silomais ning filtri „Põllukultuurid“. Suhkrumais jäi tavakultuurina alles. Kahes kalendritestis asendasin kaera spinati ja tilliga.
- Lisasin uutele kultuuridele orienteeruvad aiaprofiilid (temperatuurilävendid, istutusvahed, hooldustööde ajastus). Kasvuhoone- ja istutusvariandid kasutavad põhikultuuri profiili. Uus test kontrollib, et igal sisseehitatud kultuuril on profiil.
- Tüübikontroll, kõik 25 testi ja Expo veebieksport õnnestusid. Brauseris ja telefonis ühendatud versiooni ei proovinud.
- Lisasin kalendrisse valiku „Vali kuupäev“ / „Vali kuufaas“. Kuufaasi vaates valib kasutaja kasvava või kahaneva kuu ning äpp näitab valitud kultuurile kolm järgmist kuupäevavahemikku alates tänasest, mil päev jääb külvi- või istutusaega ja kell 12 kehtib valitud kuufaas. Vahemiku saab avada kalendris või sellest plaani teha. Valik kehtib ainult sellele kultuurile ega muuda kalendri soovitusi. Asendasin sellega soovitatud päevade loendi. Uus funktsioon `upcomingLunarRanges` (`src/calendar.ts`), kaks testi ning muudatus `App.tsx`-is. Tüübikontroll, kõik 27 testi ja veebieksport õnnestusid. Vaadet brauseris ega telefonis ei proovinud.
- Korrastasin arenduslogi: panin kuupäevad uuemast vanemani ning tõstsin kohaliku arvuti tööd, mille täpne päev pole teada, eraldi jaotisse. Parandasin 24.11 sissekandes keelevea. Uuendasin arendusblogi kolme postitust praeguse äpi järgi ning lisasin postitused „Ilm, muld ja aed“ ning „Kuufaasi järgi sobivad vahemikud“. Kontrollisin blogi ja logi kohalikke viiteid.
- Kohandasin arendusjuhised `AGENTS.md` numbrimängu agendireeglite järgi. Lisandusid jaotised projekti failidest, käskudest ja koodistiilist, säilitatavast käitumisest ning GitHubi töövoost: kasutajaloo kujul issue vastuvõtukriteeriumidega, `bug`-sildiga veateated, `Closes #<issue>`, squash-commit, issue sulgemine ja ühendatud harude koristamine. Nelja agendi juhistesse (`.codex/agents/*.toml`) lisasin nende osa töövoos. Kontrollisin TOML-failide süntaksit ja `AGENTS.md` viiteid.
- Täpsustasin GitHubi töövoogu teise projekti näidete põhjal: pull requeste ei kasutata, töö käib issue järgi nimetatud funktsiooniharus (`feature/<nr>-<nimi>`), squash-merge harusse `main` tehakse ainult hooldaja kinnitusel, pärast seda suletakse issue käsuga `gh issue close` ning haru kustutatakse kohalikult ja harust `origin`. Veateates on tegelik käitumine koos täpse veatekstiga ja keskkonnana `node --version` väljund. Lisasin nõude hoida muudatused väikesed ja piiritletud.
- Nimetasin agendid ümber ametinimetuste järgi: `kasutuskogemuse_disainer` → `tootedisainer`, `kulviandmete_spetsialist` → `andmeanaluutik`, `rakenduse_arendaja` → `mobiiliarendaja` ja `kvaliteedi_ulevaataja` → `testija`. Muutsin failinimed kaustas `.codex/agents`, TOML-failide nimed ja omavahelised viited ning `AGENTS.md` agentide tabeli. Varasemates logikirjetes jäid vanad nimed alles.
- Tõstsin Kuukülvi VIKK-i hoidla kaustast `aiandus` eraldi hoidlasse [katlintootmaa-cmd/Kuukulv](https://github.com/katlintootmaa-cmd/Kuukulv) käsuga `git subtree split`, nii et Kuukülvi commit'ide ajalugu jäi alles. Käsud käivitatakse nüüd hoidla juurkaustas. Uuendasin selle järgi `AGENTS.md`, `README.md` ja agentide juhised ning lisasin `märkmed.txt` faili `.gitignore`.

## 2026-11-21 – 2026-11-26

Kohalikus arvutis tehtud tööd pärast 21.11 commit'i. Täpset päeva ei saa Giti ajaloost ega failide aegadest kindlaks teha. Need ühendati GitHubi versiooniga 26.11.

- Muutsin äpi täiskuupäevad kujule `PP-KK-AAAA`. Külvipäeviku ja väetamise kuupäevaväljad lubavad ka kuju `PP-KK-AA`, kus kahekohaline aasta tähendab aastaid 2000–2099. Olemasolevad külvikirjed kuvatakse uues vormingus. Tüübikontroll, kõik üheksa testi ja Androidi rakenduse koodipaketi eksport õnnestusid. Telefonis on uus vorming veel proovimata.
- Sidusin vaates „Mida sel päeval külvata?“ taime valiku eeltäidetud külvivormiga (`App.tsx`, `src/components.tsx`). Tänase ja varasema kuupäeva puhul saab samas vormis külvi tehtuks märkida. Salvestatud kirje kuvatakse kalendris vormile märgitud kuupäeval.
- Ühendasin külvivormi, hooldusvaate ja meeldetuletused olemasoleva taimeloendiga ning arvestasin puuduva külviaja allikaga (`App.tsx`). Tüübikontroll, kõik üheksa testi ja Expo veebijärgu eksport õnnestusid. Chrome'is avasin soovitusloendist tulevase porgandikülvi plaani ja märkisin varasema hernekülvi tehtuks. Mõlemas vormis oli õige kuupäev ning salvestatud kirjed ilmusid kalendrisse ja päeviku salvestusse. Androidi ja iOS-i seadmetel külvivormi ei proovinud.
- Pärast taimeloendi täiendamist panin kalendrisse naasmisel salvestatud taime otsima kogu taimeloendist, sh kasutaja lisatud taimede seast. Kordasin tüübikontrolli ja kõiki üheksat testi edukalt.
- Lisasin kalendrisse Open-Meteo mulla temperatuuri ja mahulise niiskuse prognoosi. Külviakna arvutus leiab sobivad päevad tavapärase külviakna sees õhu ja mulla temperatuurilävendite järgi. Kasvuhoonel saab seadistada välisõhu külmapiiri. Tegelik Tallinna päring tagastas mõlemad mullaväljad kõigi seitsme päeva kohta.
- Lisasin vaate „Aed“ oma kultuuride, istutusvahede ja naabertaimede soovitustega. Peenra ajalugu annab külvikorra soovituse taimesugukonna järgi. Istutuse või otsekülvi kuupäevast arvutatakse hooldustööde kuupäevad ja tehtud töö saab salvestada. Istutuse vormi saab avada ka kalendrist ja tehtud külvi juurest.
- Lisasin kalendrisse Thuni pärimusliku juure-, lehe-, õie- ja viljapäeva valiku. Arvutus kasutab Astronomy Engine'i ja Kuu ekliptikale projitseeritud asukohta Eesti keskpäeval, mistõttu võivad päevad trükikalendrist erineda.
- Tüübikontroll ja kõik 13 testi läbisid kontrolli. Expo eksport lõi Androidi, iOS-i ja veebijärgud. Chrome'is proovisin näidisilmaga oma kultuuri lisamist, külmapiiri muutmist, külviplaani salvestamist prognoosi järgi, Thuni vaadet, külvikorra hoiatust ja tehtud töö säilimist pärast lehe taasavamist. Telefonidel pole uusi vaateid veel proovitud.

## 2026-11-25

- Delegeerisin kuufaaside reegli täpsustamise külviandmete spetsialistile ja rakendamise arendajale. Ülesanne hõlmab avamaa ja kasvuhoone otsekülvi, ettekasvatust ning põllukultuure. Kasvatusaken piirab kuupäevi ja pärimus jääb selgitavaks taustaks.
- Arendaja lisas kõigile külvi- ja ettekasvatuskirjetele kuufaasi vaikevaliku ning võimaluse valida kasvav või kahanev kuu üheks äpi avamiskorraks. Kalender ja vaade Täna lähtuvad samast valikust. Pärimus selgitab vaikevalikut eraldi. Muudatused failides `App.tsx`, `src/calendar.ts`, `src/data/extraCrops.ts`, `tests/calendar.test.mts` ja `README.md`.
- Ülevaataja kontrollis kaera, suhkrumaisi ja porgandi soovitusi USNO faasihetkede järgi ning kinnitas, et puuduva kuufaasi korral jääb külviaken nähtavale. Kõik 20 automaattesti, TypeScripti tüübikontroll, `git diff --check -- aiandus` ja Expo veebieksport läbisid. Brauseri kasutajateekonda ning Androidi ja iOS-i seadmetel muudatust ei katsetatud.

## 2026-11-24

- Lisasin faili `src/data/extraCrops.ts` 11 allikaviidetega akent kaalika, valge peakapsa, porgandi, sibula, tippsibula, tilli, spinati ja söögipeedi jaoks. Olemasolev porgandi avamaakülvi kirje säilis. Uuendasin `README.md` funktsioonide loetelu.
- Sõltumatu ülevaataja kontrollis 10 esimest uut kirjet ning leidis, et algne kasvuhooneporgandi allikas soovitas maid. Sidusin aprilli ligikaudse akna Räpina Aianduskooli õpetaja aprillikuises intervjuus antud soovitusega. Täpsustasin peakapsa aknaid ja lisasin söögipeedi Põllumajandusministeeriumi kasvatusjuhendi põhjal.
- Kõik 18 automaattesti ja TypeScripti tüübikontroll läbisid. Täiendav Node'i kontroll läbis kõigi 30 kalendrikirje ID-de, kuupäevapiiride, valikusiltide ja viidete vormingu kontrolli. Seadmekatseid ei tehtud.

- Delegeerisin kasvuhoone külvi ja istutamise ning Eesti põllukultuuride külvi ja ettekasvatuse laienduse. `kulviandmete_spetsialist` kontrollis kasvatusaegu ja lisas faili `src/data/extraCrops.ts` 13 allikaviidetega kasvatusakent. `rakenduse_arendaja` ühendab andmed kalendri, plaanide ja päevikuga. Sõltumatu kontrolli võttis `kvaliteedi_ulevaataja`.
- Enne uute akende lisamist läbisid kõik 14 olemasolevat automaattesti. Varane tüübikontroll leidis `App.tsx`-is viite- ja tüübi vead, mis anti arendajale lahendada koos kalendrimuudatusega.
- Arendaja lisas kasvuhoone külvi ja istutamise ning põllukultuuride filtrid vaadetesse Täna ja Kalender. Plaanis, päevikus ja meeldetuletustes kasutatakse valitud töö nimetust. Hooldusvaates lisandusid kasvuhoone tööd. Muudatused failides `App.tsx`, `src/calendar.ts`, `src/CareView.tsx`, `src/components.tsx`, `src/reminders.native.ts`, testides ja `README.md`-s.
- Sõltumatu ülevaataja võrdles uusi aknaid viidatud kasvatusjuhenditega ja kontrollis 19 kalendrikirje kaasavaid kuupäevapiire, järgmise aasta akna leidmist, kuufaasiandmete puudumist ja Eesti suveajale üleminekuid. Veebi kasutajateekonna katse peatus brauseritööriista aadressikontrollil. Androidi ja iOS-i seadmekatseid ei tehtud.
- Lõppseisus läbisid kõik 18 automaattesti, TypeScripti tüübikontroll ja `git diff --check -- aiandus`. Expo veebieksport lõi järgu kausta `dist`.

- Kirjutasin Kuukülvi README ümber isikliku projekti tutvustuseks. Säilitasin käivitusjuhised ja tehnilised märkmed. Tõstsin arenduslogi kausta `arendus`, lõin blogipostituste jaoks alamkausta `arendus/blogi` ning uuendasin viiteid failides `README.md` ja `AGENTS.md`.
- Kontrollisin, et viidatud logi ja blogi avaleht on olemas. `git diff --check` läbis kontrolli.
- Tõstsin README algusesse projekti eesmärgi ja sihtrühma, millele järgnevad äpi võimalused ja käivitusjuhised. Kontrollisin jaotiste järjekorda ja käivitasin edukalt `git diff --check`.
- Võrdlesin logi Git-ajalooga. Esimene commit sisaldab juba tervet prototüüpi, seega varasemate sammude kuupäevi sealt ei näe. Lisasin kausta `arendus/blogi` kolm tagasivaatavat postitust külviakendest ja kuufaasidest, külviplaanist ja päevikust ning ilmast ja taimehooldusest. Kontrollisin blogi avalehe viiteid ja käivitasin edukalt `git diff --check`.
- Täiendasin README projektiplaani seitsme funktsiooni, teostusetappide ja kontrollitavate valmisoleku kriteeriumidega. Säilitasin käivitusjuhised, arendusviited ja tehnilised märkmed. Kontrollisin jaotisi, funktsioonide arvu ja kohalikke viiteid. `git diff --check -- aiandus/README.md` läbis kontrolli.
- Nimetasin neli Codexi agenti nende rollide järgi ümber, täpsustasin nende ülesandeid ja oodatavaid tulemusi ning lisasin rollide ülevaate faili `AGENTS.md`. Kontrollisin nelja TOML-faili süntaksit, failinimede vastavust agendinimedele ja juhendi viiteid.
- Sõnastasin README ümber arendaja loomulikus kõneviisis. Säilitasin projektiplaani, seitse funktsiooni, käivitusjuhised, tehnilised detailid ja viited. Kontrollisin funktsioonide arvu, viidete säilimist ja käivitasin edukalt `git diff --check`.
- Kontrollisin Kuukülvi README, arendusjuhiste ja blogi Markdowni linke. Kõik 13 kohalikku viidet osutasid olemasolevatele failidele ja kõik kaheksa eri välislinki avasid viidatud allika. Teadusartikli DOI suunas õigesti kirjastaja lehele.

- Delegeerisin külvisoovituste ja olemasolevate testide ülevaatuse agendile `kvaliteedi_ulevaataja`. Ta leidis puuduliku päevapõhjenduse kuufaasi vahetumise päeval, külviakna kuufaasiandmete katvuse eraldi oleku puudumise ja lüngad automaattestides. Kõik kaheksa olemasolevat testi ja tüübikontroll läbisid. Täiendavad Node'i kontrollid läbisid USNO faasihetkede, ajavööndi, külviakende ja järgmise soovituse näited. Seadme- ja võrguühenduseta katsed jäid tegemata.
- Agent `rakenduse_arendaja` täiendas päevavaates külvisoovituse põhjendust, lisas faasihetke Eesti kellaaja ja märkis külviakna ligikaudseks. Järgmise soovituse otsing eristab puuduvat andmekatet ja sobiva päeva puudumist. Kui varasem andmelünk eelneb kinnitatud vastele, kuvab äpp esimese teadaoleva sobiva päeva. Muudatused failides `App.tsx`, `src/calendar.ts` ja `tests/calendar.test.mts`.
- Agent `kvaliteedi_ulevaataja` kontrollis muudatused sõltumatult ja kinnitas osalise andmekatte piirjuhu paranduse. Kõik 13 testi, TypeScripti tüübikontroll ja `git diff --check` läbisid. Androidi ja iOS-i seadmekatseid ei tehtud.
- Täiendasin päevavaates külvisoovituse põhjendust ja lisasin kogu külviakna kuufaasiandmete katvuse. Osalise katvuse korral kuvatakse kaetud päevade vahemikud ning täieliku andmepuuduse korral jääb külviaken nähtavale. Lisasin katvuse regressioonitesti. Muudatused failides `App.tsx`, `src/calendar.ts` ja `tests/calendar.test.mts`. Kõik 14 testi, tüübikontroll ja `git diff --check` läbisid. Mobiilseadmel vaadet ei katsetanud.
- Tõstsin külviaja ja selle seisu kalendri ülaossa, sidusin pärimussoovitused Eesti tänase kuupäevaga ja lisasin järgmise aasta otsetee ning soovitatud päevade loendi. Päeva detaili sulgemisel taastab rakendus fookuse selle avanud nupul või real. Muutsin faile `App.tsx`, `src/calendar.ts` ja `tests/calendar.test.mts`. Tüübikontroll ja `git diff --check` läbisid. Kõik 11 kalendritesti läbisid. Kogu testikomplektis läbis 16 testist 15. Hooldusjuhiste test ebaõnnestus kirje `redis-kasvuhoone` juures. VoiceOveri ja TalkBacki fookus vajab seadmekatset.
- Tegin `App.tsx` päevakaardi kompaktsemaks. Põhjendus, kuufaasi kellaaeg ja allikad ning külvi- või istutusnõuanded avanevad eraldi jaotistes. Osalise kuufaasiandmete katvuse korral saab kuupäevavahemikud eraldi avada. Tüübikontroll, `git diff --check` ja 11 kalendritesti läbisid. Kogu testikomplektis läbis 15 testi 16-st. Hooldusjuhiste test ebaõnnestus endiselt kultuuril `redis-kasvuhoone`. Mobiilseadmel vaadet ei katsetanud.
- Asendasin failis `App.tsx` Täna vaate pealkirja „Aiapäev“ eestikeelse tänase kuupäevaga ja eemaldasin sama kuupäeva korduse pealkirja alt. Tüübikontroll ja `git diff --check` läbisid.

## 2026-11-21

- Eraldasin külvipäevikus tehtud külvid külviplaanidest. Vaates „Tehtud külvid“ on kirjed kuupäeva järgi, uuemad ees (`App.tsx`, `README.md`).
- Kinnitasin iseseisvaks projektiks Kuukülvi ja panin kirja olemasoleva prototüübi seisu. Kalendris on kuue kultuuri külviaknad, kuufaasid ja põhjendatud külvisoovitused. Prototüübis on külviplaanid, külvipäevik, kohalik ilmaprognoos, hooldusjuhised ja telefoni meeldetuletuste loogika.
- Lisasin faili `AGENTS.md` automaatse tegevuslogi nõude. Sidusin logi `README.md`-ga ning kirjutasin kolm katsetussammu 26.11.2026 ülevaatuseks.
- `npm run typecheck` läbis tüübikontrolli. `npm test` läbis kõik kaheksa testi, mis hõlmavad kalendrit, kuufaase, hooldussoovitusi, asulaotsingut ja ilmaprognoosi. `npm exec -- expo export --platform web` lõi veebijärgu kausta `dist`.
- Androidi ja iOS-i seadmekatsed on veel tegemata. Telefonis vajavad kontrolli meeldetuletuse lubamine, muutmine ja tühistamine ning päeviku kasutamine lennurežiimis.
- Avaldasin prototüübi ja ülevaatuse materjalid VIKK-i GitHubi hoidlas. Kontrollisin, et projekti juhend ja logi on GitHubis loetavad. Projekti link on Kriiti lisamiseks valmis.

## 2026-11-19

Taastatud tagantjärele Git-ajaloost. Tööd on tehtud 19.11 kella 17.22 ja 17.45 vahel.

- Kirjutasin Kuukülvi programmeerimisprojekti plaani faili `README.md`. Plaanis olid eesmärk, sihtrühm ja kuus funktsiooni: kultuuri ja külviviisi valik, külviperiood, kuufaasid, järgmine kuufaasi järgi soovitatud külvipäev ning võrguühenduseta kasutus. Esimesse versiooni plaanisin redise, porgandi, herne ja aedsalati.
- Lisasin arendusjuhised `AGENTS.md` ja neli Codexi agenti: `toode_ja_kasutuskogemus`, `kuukalender_ja_aiandus`, `mobiiliarendus` ja `kvaliteedikontroll`.
- Täiendasin plaani külvimeeldetuletuste ja külvipäevikuga ning kohaliku ilmaprognoosiga.
- Ehitasin Expoga esimese mobiiliprototüübi. Selles olid külvikalender, USNO kuufaasid 2025–2031, külviplaanid ja päevik, telefoni meeldetuletused, kohalik salvestus ning Open-Meteo ilmaprognoos. Lisandusid kalendri ja ilma testid.
- Lisasin külvikandele sordi ja vabas vormis täpsustused.
- Lisasin hooldusvaate väetamisjuhiste, potitomati ja potikurgi väetamisvahede ning kuufaasiga seotud aiatöödega. Lisandus hooldussoovituste test.
