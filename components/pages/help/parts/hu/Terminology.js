import style from "../styles.module.scss"
import React from "react";

const Terminology = () => {
    return (
        <>
            <div className={style.Title}>A katalógusban használt fogalmak</div>
            <div className={style.Text}>
                <h2>Fond</h2>
                <p>
                    Egy személy, család vagy szervezet tevékenysége során keletkezett vagy összegyűjtött,
                    egységként megőrzött iratok összessége.
                </p>
                <h2>Állag (Subfonds)</h2>
                <p>
                    A fond olyan része, amelyet például az iratokat létrehozó szervezeti egység, az iratok
                    rendszere vagy tartalma különít el. Nem minden fond tagolódik állagokra.
                </p>
                <h2>Sorozat (Series)</h2>
                <p>
                    Egy fondon vagy állagon belüli összetartozó iratok csoportja, amelyeket azonos tevékenység,
                    közös forma vagy azonos irattári rendszer kapcsol össze.
                </p>
                <h2>ISAD(G)</h2>
                <p>
                    A Levéltárak Nemzetközi Tanácsa által kiadott általános nemzetközi levéltári leírási szabvány.
                    Útmutatást ad a levéltári anyagok egységes leírásához, a fond egészétől annak egyes részeiig.
                </p>
                <h2>Levéltári segédlet (Finding aid)</h2>
                <p>
                    A levéltári anyagok tartalmát, összefüggéseit és rendjét bemutató segédlet, amely segít
                    megtalálni a kutatáshoz releváns anyagokat.
                </p>
                <h2>Tárolási egység (Container)</h2>
                <p>
                    Fizikai tároló vagy adathordozó, például levéltári doboz vagy videókazetta. A tárolási egységek
                    számai segítenek megtalálni a sorozaton belüli dossziékat és tételeket.
                </p>
                <h2>Dosszié (Folder)</h2>
                <p>
                    A fizikai dosszié dokumentumok egy csoportját tartalmazza. A katalógusban a dosszié leírása az
                    együtt kezelt dokumentumokat mutatja be, nem magát a borítót.
                </p>
                <h2>Tétel (Item)</h2>
                <p>
                    Önálló egységként leírt egyedi dokumentum, fénykép vagy felvétel. Lehet fizikai vagy digitális.
                </p>
                <h2>Dosszié- és tételjegyzék (Folder / item list)</h2>
                <p>
                    Egy sorozat dossziéinak és tételeinek levéltári rendbe rendezett listája. Segít az egyes
                    leírások azonosításában és az anyagok sorozaton belüli megtalálásában.
                </p>
                <h2>Tárgyszó (Subject)</h2>
                <p>
                    Az anyagban tárgyalt személy, szervezet vagy téma. A katalógus tárgyszavai a kapcsolódó anyagok
                    megtalálását segítik.
                </p>
                <h2>Közreműködő (Contributor)</h2>
                <p>
                    Az anyag létrehozásában közreműködő személy vagy szervezet, például szerző, stábtag, kiadó vagy
                    producer.
                </p>
                <h2>Földrajzi hely (Geographical location)</h2>
                <p>
                    Az anyaghoz kapcsolódó hely, például ország vagy város. Ezek a bejegyzések a katalógus szűrői
                    között „Geo Locations” néven jelennek meg.
                </p>
                <h2>Kikérés (Request)</h2>
                <p>
                    Az a beküldött kérés, amellyel a kiválasztott anyagok kutatásra való előkészítését kéri a
                    munkatársaktól. A vonatkozó korlátok mellett egy kikérés több tételt is tartalmazhat.
                    Útmutatást a
                    {' '}<a href="#request-and-access">Kikérés és hozzáférés</a> című részben talál.
                </p>
            </div>
        </>
    )
}

export default Terminology;
