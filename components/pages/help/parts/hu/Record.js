import React from 'react';
import style from "../styles.module.scss"
import {FiInfo} from "react-icons/fi";

const Record = () => {
    return (
        <React.Fragment>
            <div className={style.Title}>A keresési találatok értelmezése</div>
            <div className={style.Text}>
                <p>
                    A keresési találatok az alábbiakat tartalmazhatják:
                </p>
                <ul>
                    <li>Levéltári fondok, állagok és sorozatok leírásai</li>
                    <li>Levéltári dossziék és tételek leírásai</li>
                    <li>Könyvek és időszaki kiadványok könyvtári rekordjai</li>
                    <li>Filmtári rekordok</li>
                </ul>
                <p>
                    Válasszon ki egy találatot a leírás megnyitásához. A megjelenő részek az anyag típusától és a
                    rendelkezésre álló információktól függenek. Az alábbi útmutató az egyes rekordtípusok fő
                    részeit ismerteti.
                </p>
            </div>
            <div className={style.Title}>Fond, állag vagy sorozat leírása</div>
            <div className={style.Text}>
                <h2>Fejléc</h2>
                <p>
                    A jelzetet, a címet és a leírási szintet mutatja. Ha a leírás más nyelven is elérhető,
                    nyelvválasztó jelenik meg.
                </p>
                <h2>Kontextus (Context) fül</h2>
                <p>
                    Bemutatja az iratok tartalmát, létrehozójukat és levéltári összefüggéseiket. Ahol rögzítették, a rendszerezésről és a hozzáférési feltételekről is tájékoztatást ad. A leírás az <a target="_blank" rel="noopener noreferrer"
                           href="https://www.ica.org/app/uploads/2024/01/CBPS_2000_Guidelines_ISADG_Second-edition_EN.pdf">ISAD(G)</a>
                    {' '}levéltári leírási szabványt követi.
                </p>
                <h2>Hierarchia (Hierarchy) fül</h2>
                <p>
                    A fondtól kiindulva mutatja az iratok helyét a levéltári hierarchiában. A fa segítségével a
                    kapcsolódó leírásokat is felfedezheti.
                </p>
                <h2>Statisztika (Statistics) fül</h2>
                <p>
                    Összefoglalja a kiválasztott fond, állag vagy sorozat dossziéiról és tételeiről rögzített
                    adatokat, például a keletkezési időket, az anyagtípusokat és az elérhetőséget.
                </p>
                <h2>A sorozat dossziéi / tételei (Folders / Items in this series) fül</h2>
                <p>
                    A sorozatok oldalain jelenik meg, és levéltári rendben sorolja fel a dossziékat és tételeket.
                    Kereshet a sorozaton belül, vagy keletkezési év, tárgyszó és földrajzi hely szerint szűkítheti
                    a listát. Mobilon a fül neve „Folders / Items”.
                </p>
            </div>
            <div className={style.Title}>Dosszié vagy tétel leírása</div>
            <div className={style.Text}>
                <h2>Fejléc</h2>
                <p>
                    A jelzetet, a címet és az anyag típusát, valamint az elérhetőségi címkét mutatja. Ahol
                    alkalmazható, kikérési kapcsoló és nyelvválasztó is megjelenik.
                </p>
                <h2>Hivatkozás (Citation)</h2>
                <p>
                    Javasolt hivatkozást ad az anyaghoz. A „Copy citation to clipboard” lehetőségre kattintva
                    kimásolhatja azt a kutatásában vagy publikációiban való felhasználáshoz.
                </p>
                <h2>Metaadatok (Metadata)</h2>
                <p>
                    Leírja az anyagot, beleértve a dátumokat, a tartalmat és más rögzített adatokat. Ahol
                    {' '}<FiInfo/> ikon jelenik meg, arra kattintva további információkat nyithat meg a Wikidatából.
                </p>
                <h2>Hierarchia (Hierarchy)</h2>
                <p>
                    A dossziét vagy tételt levéltári összefüggéseiben mutatja be. Segítségével felfedezheti a
                    szomszédos iratokat, és megnyithatja a hozzá tartozó sorozat, állag vagy fond leírását.
                </p>
            </div>
            <div className={style.Title}>Könyvtári rekord oldala</div>
            <div className={style.Text}>
                <h2>Fejléc</h2>
                <p>A címet, a kikérési kapcsolót, az elérhetőségi címkét és az anyag típusát mutatja.</p>
                <h2>Metaadatok (Metadata)</h2>
                <p>
                    Bibliográfiai adatokat közöl, például a szerzőt, a kiadási adatokat és a tárgyszavakat. A
                    rekordok a könyvtári rendszerünkből származnak, amely a bibliográfiai adatokhoz a
                    {' '}<a href="https://www.loc.gov/marc/bibliographic/index.html" target="_blank"
                            rel="noopener noreferrer">MARC 21</a> formátumot használja.
                </p>
                <h2>Példányadatok (Holdings)</h2>
                <p>
                    Felsorolja az elérhető példányokat és formátumokat, a raktári jelzetekkel, lelőhelyekkel,
                    kötetadatokkal és megjegyzésekkel együtt, ahol ezeket rögzítették.
                </p>
            </div>
            <div className={style.Title}>Filmtári rekord oldala</div>
            <div className={style.Text}>
                <h2>Fejléc</h2>
                <p>A címet, a kikérési kapcsolót, az elérhetőségi címkét és az anyag típusát mutatja.</p>
                <h2>Metaadatok (Metadata)</h2>
                <p>
                    Leírja a filmet, beleértve az alkotókat, a gyártási adatokat, a nyelveket és a tartalmat, ahol
                    ezeket rögzítették. A filmtári rekordok szintén a könyvtári rendszerünkből származnak, és a
                    {' '}<a href="https://www.loc.gov/marc/bibliographic/index.html" target="_blank"
                            rel="noopener noreferrer">MARC 21</a> formátumot használják.
                </p>
                <h2>Példányadatok (Holdings)</h2>
                <p>
                    Felsorolja a film elérhető fizikai és digitális példányait, a formátumokkal, raktári
                    jelzetekkel, vonalkódokkal, lelőhelyekkel és megjegyzésekkel együtt, ahol ezeket rögzítették.
                </p>
            </div>
        </React.Fragment>
    )
}

export default Record;
