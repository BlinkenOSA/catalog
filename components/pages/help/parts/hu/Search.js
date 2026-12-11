import React from 'react';
import style from "../styles.module.scss"
import {FiInfo} from "react-icons/fi";
import {AiOutlineClose} from "react-icons/ai";

const Search = () => {
    return (
        <React.Fragment>
            <div className={style.Title}>Keresés a katalógusban</div>
            <div className={style.Text}>
                <p>
                    A katalógus a megadott keresőkifejezéseket a levéltári, könyvtári és filmtári anyagok
                    leírásaiban keresi. A rögzített leíró adatokban, más néven metaadatokban keres, nem a digitális
                    dokumentumok teljes szövegében vagy a hang- és videófájlok tartalmában. A találatokat
                    szűrőkkel, más néven facettákkal szűkítheti.
                </p>
                <p>
                    A keresőmotor az angol, magyar, orosz és lengyel nyelvre jellemző szabályokat használ. Más
                    nyelvű címek és összefoglalók is kereshetők, ha szerepelnek a katalógus leírásában.
                </p>
                <p>
                    A keresés az alábbi adatokra terjed ki, ahol ezeket rögzítették:
                </p>
                <ul>
                    <li>Címek</li>
                    <li>Tartalmi összefoglalók</li>
                    <li>Levéltári és raktári jelzetek</li>
                    <li>Tárgyszavak</li>
                    <li>Közreműködők</li>
                    <li>Kulcsszavak és címkék</li>
                    <li>Földrajzi helyek</li>
                </ul>
                <p>
                    A találatok relevancia szerint rendeződnek: az alapján, hogy a rögzített leírások mennyire
                    illeszkednek a keresőkifejezésekhez. A címekben, tartalmi összefoglalókban, levéltári és
                    raktári jelzetekben szereplő egyezések nagyobb súlyt kapnak, mint a tárgyszavakban,
                    közreműködőkben, kulcsszavakban és földrajzi helyekben szereplők.
                </p>
            </div>
            <div className={style.Title}>A keresési találatok szűrése</div>
            <div className={style.Text}>
                <p>
                    A szűrők a katalógusleírásokban rögzített adatokat tükrözik. Egy anyag akkor is foglalkozhat
                    egy személlyel vagy hellyel, ha nem rendeltek hozzá megfelelő tárgyszót vagy földrajzi
                    bejegyzést. Az ilyen bejegyzés nélküli rekord nem jelenik meg a megfelelő szűrő alkalmazásakor.
                </p>
                <p>
                    Ha például a tárgyszószűrő öt rekordot mutat egy személynél, az azt jelenti, hogy az aktuális
                    találatok közül öt rekordhoz rendelték hozzá ezt a személyt tárgyszóként. A találatok között
                    más anyagok is említhetik őt.
                </p>
                <p>
                    Az alábbi szűrők választhatók:
                </p>
                <h2>Rekordtípus (Record Type)</h2>
                <p>Az anyag típusa vagy a levéltári leírás szintje szerint szűr.</p>
                <h2>Keletkezési idő (Creation Date)</h2>
                <p>
                    A csúszkával válassza ki a keletkezési évek tartományát. A szűrő azokra a rekordokra szűkíti a
                    találatokat, amelyek rögzített keletkezési éve ebbe a tartományba esik. Az indexelt keletkezési
                    év nélküli rekordokat a szűrő kizárja. A mellékelt grafikon a rögzített keletkezési évek
                    eloszlását mutatja.
                </p>
                <h2>Nyelv (Language)</h2>
                <p>
                    Az anyaghoz rögzített nyelvek szerint szűr. Mozgóképeknél ezek közé a szinkron, az alámondás és
                    a felirat nyelve is tartozhat.
                </p>
                <h2>Tárgyszavak (Subjects)</h2>
                <p>
                    Az anyagban tárgyalt személyek, szervezetek és témák szerint szűr, ha ezeket tárgyszóként
                    hozzárendelték.
                </p>
                <h2>Közreműködők (Contributors)</h2>
                <p>
                    Az anyag létrehozásában közreműködő személyek vagy szervezetek, például szerzők, stábtagok,
                    kiadók és producerek szerint szűr.
                </p>
                <h2>Földrajzi helyek (Geo Locations)</h2>
                <p>
                    Az anyaghoz kapcsolódó helyek, például országok vagy városok szerint szűr.
                </p>
                <h2>Gyűjteményi eredet (Record Origin)</h2>
                <p>
                    A forrásgyűjtemény, például a levéltár (Archives), a könyvtár (Library) vagy a filmtár (Film
                    Library) szerint szűr.
                </p>
                <h2>Elérhetőség (Availability)</h2>
                <p>
                    Az anyagokhoz való hozzáférés módja szerint szűr. A hozzáférési lehetőségeket a <a href="#request-and-access">Kikérés és hozzáférés</a>
                    {' '}című rész ismerteti.
                </p>
                <p>
                    Ha egy szűrőérték mellett <FiInfo/> ikon jelenik meg, további információkat nyithat meg a Wikidatából. Egyes szűrőlisták tetején keresőmező is segíti az értékek megtalálását.
                </p>
                <p>
                    A szűrők kiválasztása után kattintson a <span className={style.ShowButton}>Show</span> gombra a szűrőpanel bezárásához és a találatokhoz való visszatéréshez. Egy szűrő eltávolításához kattintson a fejlécben mellette látható
                    {' '}<AiOutlineClose size={14}/> ikonra.
                </p>
            </div>
        </React.Fragment>
    )
}

export default Search;
