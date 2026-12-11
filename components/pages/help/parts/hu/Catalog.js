import React from 'react';
import Link from "next/link";
import style from "../styles.module.scss"

const Catalog = () => {
    return (
        <React.Fragment>
            <div className={style.Title}>A Blinken OSA Archivum katalógusa</div>
            <div className={style.Text}>
                <p>
                    A Blinken OSA Archivum katalógusában egyszerre kereshet levéltári, könyvtári és filmtári
                    anyagok leírásaiban. Ahol rendelkezésre áll digitális tartalom, az a részletes, az anyagok
                    összefüggéseit is bemutató leírások mellett érhető el. A leírások többsége angol nyelvű; egy
                    részük az anyagok eredeti nyelvén, például magyarul, oroszul, lengyelül és olaszul is
                    olvasható.
                </p>
                <p>
                    Gyűjteményeinket az alábbi oldalakon is felfedezheti:
                </p>
                <h2>Levéltári gyűjtemények (Archival Collections)</h2>
                <p>
                    A levéltári hierarchiát megjelenítő fában fondok, állagok és sorozatok között böngészhet. Egy
                    téma kiválasztásával szűkítheti a fát, majd egy bejegyzésre kattintva elolvashatja az
                    összefoglalót és megnyithatja a leírást. A böngészést a
                    {' '}<Link href="/archival-collections"><a>Levéltári gyűjtemények</a></Link> oldalon kezdheti el.
                </p>
                <h2>Könyvtári különgyűjtemények (Library Special Collections)</h2>
                <p>
                    A könyvtári anyagok között téma, adomány vagy származás szerint böngészhet a
                    {' '}<Link href="/library-special-collections"><a>Könyvtári különgyűjtemények</a></Link> oldalon. Válasszon ki egy gyűjteményt, hogy megtekinthesse az anyagait a katalógusban.
                </p>
                <h2>Digitális képgaléria (Digital Image Gallery)</h2>
                <p>
                    A katalógusban elérhető képeket a
                    {' '}<Link href="/image-gallery"><a>Digitális képgalériában</a></Link> böngészheti. A keresőmezővel, valamint a gyűjtemény, a keletkezés éve, a címkék és a földrajzi helyek szerinti szűrőkkel szűkítheti a találatokat.
                </p>
            </div>
            <div className={style.Title}>Levéltári iratok és leírások</div>
            <div className={style.Text}>
                <p>
                    Az Archivum számos nyelven őriz szöveges iratokat, audiovizuális felvételeket, fényképeket és digitális anyagokat. Az állomány nagyságáról a <a href="https://www.archivum.org/external/catalog">közzétett katalógusáttekintő</a>
                    {' '}közöl adatokat. A levéltári gyűjtemények az alábbi fő témákat fedik le:
                </p>
                <h2>Kommunizmus, hidegháború és utóéletük</h2>
                <p>
                    E terület legnagyobb gyűjteménye a Szabad Európa Rádió / Szabadság Rádió (RFE/RL)
                    Kutatóintézetének és utódjának, az Open Media Research Institute-nak az iratait tartalmazza.
                    Háttér- és referenciaanyagaik Közép- és Délkelet-Európa második világháború utáni politikai,
                    társadalmi, gazdasági és kulturális történetét dokumentálják. A gyűjteményekben a Szabadság
                    Rádió adásai, a szovjet televízió műsorait figyelő szolgálat anyagai, valamint szovjet, lengyel
                    és magyar szamizdatok is megtalálhatók.
                </p>
                <h2>Emberi jogok és társadalmi igazságosság</h2>
                <p>
                    Ezek a gyűjtemények az emberi jogi mozgalmakat, a jogsértéseket és a társadalmi igazságosság
                    kérdéseit dokumentálják világszerte. Nemzetközi és helyi szervezetek, civil szervezetek és
                    magánszemélyek iratait tartalmazzák. Témáik között szerepel a népirtás, a háborús bűnök, a
                    kínzás, a nemi erőszak és az emberiesség elleni bűncselekmények, valamint a menekültek, a romák
                    és más etnikai kisebbségek, az LGBTQI+ közösségek és a fogyatékossággal élő emberek jogai és
                    képviselete.
                </p>
                <h2>A Közép-európai Egyetem (CEU) és az Open Society Foundations (OSF) hálózata</h2>
                <p>
                    Az Archivum a Budapesten és Bécsben működő Közép-európai Egyetem (CEU), valamint az Open
                    Society Foundations (OSF) világméretű hálózatának hivatalos irattára és történeti levéltára.
                    Maradandó értékű irataikat őrzi.
                </p>
            </div>
            <div className={style.Title}>Könyvtári rekordok</div>
            <div className={style.Text}>
                <p>
                    A Blinken OSA Könyvtár helyben használható szakkönyvtár; anyagai nem kölcsönözhetők. Könyvei a
                    hidegháborúval, a kommunizmussal, a nemzetközi emberi jogokkal, a rádiózás és televíziózás
                    történetével, valamint a levéltári szakmával foglalkoznak. A könyvtár számos nyelven őriz
                    napilapokat és folyóiratokat, mikroformátumú anyagokat és ritka kiadványokat, köztük nem
                    hivatalos és regionális sajtótermékeket, valamint kisnyomtatványokat.
                </p>
                <p>
                    A könyvtári rekordok a könyvtári rendszerünkből származnak. A „Library Special Collection”
                    csoportosítással egy adott adományhoz, forráshoz vagy tematikus gyűjteményhez tartozó anyagokat
                    fedezhet fel. A könyvtári és filmtári anyagok rendszerezéséről
                    {' '}<a href="#organization-of-records">Az iratok rendszerezése</a> című részben olvashat bővebben.
                </p>
            </div>
            <div className={style.Title}>Filmtári rekordok</div>
            <div className={style.Text}>
                <p>
                    A Blinken OSA Filmtára csaknem száz nyelven őriz játékfilmeket és nem fikciós alkotásokat,
                    köztük dokumentum-, propaganda- és oktatófilmeket. Fő témái a szovjet és kelet-európai
                    történelem és kultúra, a hidegháború, a kommunizmus, a totalitarizmus, az emberi jogi
                    jogsértések és a háborús bűnök. A gyűjteményben a Verzió Nemzetközi Emberi Jogi Dokumentumfilm
                    Fesztiválra nevezett filmek is megtalálhatók. Az anyagok helyben használhatók, nem
                    kölcsönözhetők.
                </p>
                <p>
                    A filmek magánadományozóktól, nemzeti film- és televízióarchívumokból, valamint kereskedelmi
                    forgalmazóktól származnak. Egy részük angol felirattal, mások kizárólag eredeti nyelven érhetők
                    el.
                </p>
            </div>
        </React.Fragment>
    )
}

export default Catalog;
