import React from 'react';
import Link from "next/link";
import style from "../styles.module.scss"
import PrimaryTypeButton from "../../../search/parts/PrimaryTypeButton";
import {HiOutlineArrowNarrowRight, HiOutlineArrowNarrowDown} from 'react-icons/hi'


const Organization = ({isMobile}) => {
    const getUnitsDrawing = () => {
        return (
            <div className={isMobile ? `${style.UnitButtonsWrap} ${style.Mobile}` : style.UnitButtonsWrap}>
                <div className={style.UnitButton}>Fond</div>
                <div className={style.Arrow}>{isMobile ? <HiOutlineArrowNarrowDown/> : <HiOutlineArrowNarrowRight/>}</div>
                <div className={style.UnitButton}>Állag (ha van)</div>
                <div className={style.Arrow}>{isMobile ? <HiOutlineArrowNarrowDown/> : <HiOutlineArrowNarrowRight/>}</div>
                <div className={style.UnitButton}>Sorozat</div>
                <div className={style.Arrow}>{isMobile ? <HiOutlineArrowNarrowDown/> : <HiOutlineArrowNarrowRight/>}</div>
                <div className={style.UnitButton}>Tárolási egység</div>
                <div className={style.Arrow}>{isMobile ? <HiOutlineArrowNarrowDown/> : <HiOutlineArrowNarrowRight/>}</div>
                <div className={style.UnitButton}>Dossziék / tételek</div>
            </div>
        )
    }

    return (
      <React.Fragment>
          <div className={style.Title}>Az iratok rendszerezése a levéltárban</div>
          <div className={style.Text}>
              <p>
                  A levéltári leírások az általánostól az egyedi felé haladnak, így az egyes dokumentumokat a
                  gyűjteményük összefüggéseiben ismerheti meg. Az alábbi ábra a leírások és a tárolási egységek
                  katalógusbeli rendszerét mutatja:
              </p>
              <figure style={{margin: '0 0 20px'}}>
                  {getUnitsDrawing()}
              </figure>
              <p>
                  Egyes fondok állagokra tagolódnak, mások közvetlenül sorozatokat tartalmaznak. A tárolási
                  egységek az anyagok megtalálását segítik a katalógusban. Fizikai tárolókat vagy adathordozókat
                  jelölnek, nem önálló levéltári leírási szintet.
              </p>
              <h2>Fond</h2>
              <p>
                  Egy személy, család vagy szervezet tevékenysége során keletkezett vagy összegyűjtött, egységként
                  megőrzött iratok összessége.
              </p>
              <h2>Állag</h2>
              <p>
                  A fond olyan része, amelyet például az iratokat létrehozó szervezeti egység, az iratok rendszere
                  vagy tartalma különít el. Nem minden fond tagolódik állagokra.
              </p>
              <h2>Sorozat</h2>
              <p>
                  Egy fondon vagy állagon belüli összetartozó iratok csoportja, amelyeket azonos tevékenység, közös
                  forma vagy azonos irattári rendszer kapcsol össze.
              </p>
              <h2>Tárolási egység</h2>
              <p>
                  Fizikai tároló vagy adathordozó, például levéltári doboz vagy videókazetta. A tárolási egységek
                  számai segítenek megtalálni a sorozaton belüli dossziékat és tételeket.
              </p>
              <h2>Dosszié</h2>
              <p>
                  A fizikai dosszié dokumentumok egy csoportját tartalmazza. A katalógusban a dosszié leírása az
                  együtt kezelt dokumentumokat mutatja be, nem magát a borítót.
              </p>
              <h2>Tétel</h2>
              <p>
                  Önálló egységként leírt egyedi dokumentum, fénykép vagy felvétel. Lehet fizikai vagy digitális.
              </p>
          </div>
          <div className={style.Title}>Könyvtári és filmtári anyagok</div>
          <div className={style.Text}>
              <p>
                  A könyvtári és filmtári rekordok a könyvtári rendszerünkből származnak. Minden rekord egy
                  kiadványt vagy filmet ír le, és a példányadatok között feltünteti az elérhető példányokat és
                  formátumokat. Ezek az anyagok nem tagolódnak fondokra, állagokra vagy sorozatokra.
              </p>
              <p>
                  Gyűjteményi besorolásukat a „Library Special Collection” szűrő rögzíti. Egy különgyűjtemény egy
                  adott adományból, forrásból vagy tematikus gyűjteményből származó anyagokat fog össze. Ezek a
                  csoportok nem alkotnak hierarchiát. A könyvtári csoportosításokat a
                  {' '}<Link href="/library-special-collections"><a>Könyvtári különgyűjtemények</a></Link> oldalon fedezheti fel.
              </p>
          </div>
          <div className={style.Title}>Rekordtípusok</div>
          <div className={style.Text}>
              <p>
                  Az alábbi címkék a levéltári leírás szintjét vagy a keresési találatban leírt anyag típusát jelzik. Az anyag típusa nem mutatja meg, hogy elérhető-e digitális másolat. A hozzáférési lehetőségekről a <a href="#request-and-access">Kikérés és hozzáférés</a> című részben olvashat.
              </p>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Archival Unit'} descriptionLevel={'Fonds'}/>
                  <p>Egy fond egészének leírása.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Archival Unit'} descriptionLevel={'Subfonds'}/>
                  <p>Egy fondon belüli állag leírása.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Archival Unit'} descriptionLevel={'Series'}/>
                  <p>Egy sorozat leírása. Megnyitásával böngészhet vagy kereshet a hozzá tartozó dossziék és tételek leírásai között.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Textual'}/>
                  <p>Írott anyagot, például levelezést, jelentéseket vagy jegyzeteket leíró rekord, fizikai vagy digitális formában.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Moving Image'}/>
                  <p>Filmet vagy videófelvételt leíró rekord, hanggal vagy hang nélkül, fizikai adathordozón vagy digitális fájlban.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Still Image'}/>
                  <p>Fényképet vagy más állóképet leíró rekord, fizikai vagy digitális formában.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Audio'}/>
                  <p>Hangfelvételt leíró rekord, fizikai adathordozón vagy digitális fájlban.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Book'}/>
                  <p>Megjelent könyvet leíró könyvtári rekord.</p>
              </div>
              <div className={isMobile ? `${style.ButtonWithText} ${style.Mobile}` : style.ButtonWithText}>
                  <PrimaryTypeButton primaryType={'Continuing Resource'}/>
                  <p>Előre meghatározott lezárás nélkül megjelenő kiadványt vagy forrást, például napilapot vagy folyóiratot leíró könyvtári rekord.</p>
              </div>
          </div>
      </React.Fragment>
    )
}

export default Organization;
