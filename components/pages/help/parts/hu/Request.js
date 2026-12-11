import React, {useState} from 'react';
import style from "../styles.module.scss"
import CartButton from "../../../../cart/CartButton";
import Image from "next/image";
import AvailabilityButton from "../../../search/results/parts/buttons/AvailabilityButton";
import AccessRightsButton from "../../../search/parts/AccessRightsButton";


const Request = ({isMobile}) => {
    const [demoButtonChecked, setDemoButtonChecked] = useState(false)

    return (
        <React.Fragment>
            <div className={style.Title}>Regisztráció</div>
            <div className={style.Text}>
                <p>
                    Az anyagok kikéréséhez először kutatóként kell regisztrálnia a <a href={'/registration'}>regisztrációs űrlapunkon</a>. Az űrlap beküldése után a kutatóterem munkatársai ellenőrzik az adatait és elbírálják a regisztrációját. Jóváhagyás esetén e-mailben megkapja virtuális kutatójegyének számát. Kérjük, őrizze meg ezt a számot, mert az anyagok kikéréséhez szüksége lesz rá.
                </p>
            </div>
            <div className={style.Title}>Dokumentumok kikérése</div>
            <div className={style.Text}>
                <p>
                    Az alábbi kapcsolóval hozzáadhat anyagokat a kikérési listájához, illetve eltávolíthatja őket onnan:
                </p>
                <p style={{textAlign: 'center'}}>
                    <CartButton
                        inCart={demoButtonChecked}
                        name={'demo'}
                        onCheckedChange={setDemoButtonChecked}
                    />
                </p>
                <p>
                    A katalógus rekordtípusonként korlátozza a kikérési listához adható anyagok számát. A
                    kiválasztási korlát elérésekor üzenet jelenik meg. Az egyszerre kutatásra kiadható anyagok
                    aktuális mennyiségi korlátait a
                    {' '}<a href="https://www.archivum.org/collections/help-with-your-research">kutatótermi szabályzat</a> ismerteti. Az anyagokat több részletben adjuk ki; munkatársaink segítenek a további anyagok kikérésében, ha az előző adag kutatását befejezte.
                </p>
                <p style={{fontSize: '14px'}}>
                    (A fondok, állagok és sorozatok leírásai nem adhatók a kikérési listához.)
                </p>
                <p>
                    Amikor anyagokat ad a kikérési listához, a képernyő jobb felső sarkában egy kis jelző mutatja a
                    kosarában lévő tételek számát. Ezt a számot az alábbi ikon mellett láthatja:
                </p>
                <p style={{textAlign: 'center'}}>
                    <Image src="/icons/Cart.svg" alt="Kikérési lista" height={20} width={20}/>
                </p>
                <p>
                    Ugyanerre az ikonra kattintva a kikérések oldalára jut. A kikérés beküldéséhez adja meg a
                    regisztrált e-mail-címét, virtuális kutatójegyének számát, valamint a tervezett látogatás vagy
                    hozzáférés dátumát. E-mailben értesítjük, amikor a kért anyagok kutathatók.
                </p>
            </div>
            <div className={style.Title}>Hozzáférés a kikért dokumentumokhoz</div>
            <div className={style.Text}>
                <p>
                    Két tényező határozza meg, hogy hozzáférhet-e a kikért dokumentumokhoz, és milyen módon:
                </p>
                <ul>
                    <li>Elérhető-e digitális másolat, vagy az anyagokat fizikai formájukban kell kutatni.</li>
                    <li>Milyen hozzáférési feltételek vonatkoznak az anyagokra.</li>
                </ul>
                <h2>Analóg vagy digitális</h2>
                <p>
                    A Blinken OSA Archivum célja állománya nagy részének digitalizálása, hogy a kutatók személyes
                    kutatótermi látogatás nélkül is könnyebben hozzáférhessenek az anyagokhoz.
                </p>
                <h2>Digitalizálás kérésre (Digitization on Demand)</h2>
                <p>
                    Ha olyan anyag digitális másolatára van szüksége, amely még nem érhető el digitálisan, igényét a <a href="https://www.archivum.org/collections/digitization-on-demand">Digitalizálás kérésre szolgáltatásunkon</a> keresztül nyújthatja be. Töltse ki a szolgáltatás oldalán hivatkozott igénylőlapot, és küldje el e-mailben az
                    {' '}<a href="mailto:archivum@ceu.edu">archivum@ceu.edu</a> címre, a szükséges anyagok levéltári vagy raktári jelzetével együtt. A szolgáltatás oldala ismerteti az igénylési korlátokat, a várható feldolgozási időket és az esetleges díjakat.
                </p>
                <p>
                    Ha igényét teljesíteni tudjuk, a digitális másolatokat a Research Cloud felületén osztjuk meg. A megosztott mappa megnyitásáról és a fájlok megtekintéséről a <a href="#accessing-digital-materials">Hozzáférés a digitális anyagokhoz</a> című részben talál útmutatást.
                </p>
                <h2>Hozzáférési jogok</h2>
                <p>
                    A hozzáférési feltételek az anyagok jogi helyzetétől és az adományozó által meghatározott
                    korlátozásoktól függenek. A korlátozás nélkül kutatható anyagok a kutatóteremben vagy – ahol
                    rendelkezésre állnak – digitális megtekintési másolatként érhetők el.
                </p>
                <p>
                    A korlátozottan kutatható anyagokhoz a Hozzáférési Felülvizsgálati Bizottság (Access Review
                    Committee) jóváhagyása szükséges. A kikérés beküldésekor adja meg kutatása címét és témáját, és
                    ismertesse, hogyan kívánja felhasználni a korlátozott anyagokat. Jóváhagyás esetén a
                    hozzáférést a kutatóteremben, a munkatársak által meghatározott feltételekkel biztosítjuk. Ahol
                    megengedett, kitakart adatokat tartalmazó digitális másolatokat is rendelkezésre bocsáthatunk.
                </p>
                <h2>Hozzáférési példák</h2>
                <p>
                    Az alábbi címkék segítenek megállapítani, hogyan érhetők el az egyes anyagok:
                </p>
                <div className={isMobile ? `${style.BadgeExplanation} ${style.Mobile}` : style.BadgeExplanation}>
                    <div className={style.Badges}>
                        <AvailabilityButton record={{record_origin: 'Library'}}/>
                    </div>
                    <p>
                        Ezek az anyagok kizárólag analóg formában, személyesen a kutatótermünkben érhetők el.
                    </p>
                </div>

                <div className={isMobile ? `${style.BadgeExplanation} ${style.Mobile}` : style.BadgeExplanation}>
                    <div className={style.Badges}>
                        <div style={{display: "flex", gap: '10px'}}>
                            <AvailabilityButton record={{record_origin: 'Library'}}/>
                            <AccessRightsButton record={{access_rights: 'Restricted'}}/>
                        </div>
                    </div>
                    <p>
                        Ezekhez az anyagokhoz a Hozzáférési Felülvizsgálati Bizottság jóváhagyása szükséges.
                        Jóváhagyás esetén a kutatóteremben, a munkatársak által meghatározott feltételekkel
                        kutathatja őket.
                    </p>
                </div>

                <div className={isMobile ? `${style.BadgeExplanation} ${style.Mobile}` : style.BadgeExplanation}>
                    <div className={style.Badges}>
                        <AvailabilityButton record={{
                            record_origin: 'Archives',
                            digital_version_exists: true,
                            digital_version_barcode: 'HU_OSA_00000001'
                        }}/>
                    </div>
                    <p>
                        Ezeknek az anyagoknak a digitális másolatai kérésre, a vonatkozó hozzáférési feltételek
                        mellett a Research Cloud felületén érhetők el. Útmutatást a
                        {' '}<a href="#accessing-digital-materials">Hozzáférés a digitális anyagokhoz</a> című részben talál.
                    </p>
                </div>

                <div className={isMobile ? `${style.BadgeExplanation} ${style.Mobile}` : style.BadgeExplanation}>
                    <div className={style.Badges}>
                        <AvailabilityButton record={{
                            record_origin: 'Archives',
                            digital_version_exists: true,
                            digital_version_online: true
                        }}/>
                    </div>
                    <p>
                        Ezek az anyagok analóg formában is rendelkezésre állnak, de digitalizált változatuk
                        közvetlenül a katalógus digitális megjelenítőjében is megtekinthető.
                    </p>
                </div>
            </div>
        </React.Fragment>
    )
}

export default Request;
