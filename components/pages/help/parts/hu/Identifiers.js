import React from 'react';
import style from "../styles.module.scss"


const Identifiers = ({isMobile}) => {
    return (
        <React.Fragment>
            <div className={style.Title}>A levéltári anyagok azonosítása</div>
            <div className={style.Text}>
              <p>
                Minden levéltári leíráshoz jelzet tartozik, amely azonosítja az anyagot és annak helyét a levéltári
                hierarchiában. A Blinken OSA Archivum a levéltári anyagokhoz az alábbi jelzetrendszert használja:
              </p>
              <p>
                Az alábbi tétel például az „Interviews Relating to Chernobyl” (Csernobilhoz kapcsolódó interjúk)
                fond „Interviews with Chernobyl Survivors” (Interjúk Csernobil túlélőivel) sorozatába tartozik:
              </p>
              <p style={{textAlign: 'center'}}>
                A tétel címe: <a href={'/catalog/KxYz0dP9'}>The Degovtsev Family</a><br/>
                Jelzet: <span className={style.Identifier}>HU OSA 331-0-2:7/2</span>
              </p>
              <p>
                  A <span className={style.Identifier}>HU OSA 331-0-2:7/2 </span>
                  jelzet az alábbi részekből áll:
              </p>
              <div>
                <div className={isMobile ? `${style.IdentifierParts} ${style.Mobile}` : style.IdentifierParts}>
                  <div className={style.Identifier}>HU OSA</div>
                  <div style={{flex: 1}}>A jelzet előtagja: Magyarország országkódja (HU) és a Blinken OSA Archivum intézményi rövidítése (OSA).</div>
                </div>
                <div className={isMobile ? `${style.IdentifierParts} ${style.Mobile}` : style.IdentifierParts}>
                  <div className={style.Identifier}>HU OSA 331</div>
                  <div style={{flex: 1}}>331. fond: Interviews Relating to Chernobyl (Csernobilhoz kapcsolódó interjúk).</div>
                </div>
                <div className={isMobile ? `${style.IdentifierParts} ${style.Mobile}` : style.IdentifierParts}>
                  <div className={style.Identifier}>HU OSA 331-0</div>
                  <div style={{flex: 1}}>Az állag kódja: 0. Ebben a példában a sorozat közvetlenül a fondhoz tartozik, külön állag nélkül.</div>
                </div>
                <div className={isMobile ? `${style.IdentifierParts} ${style.Mobile}` : style.IdentifierParts}>
                  <div className={style.Identifier}>HU OSA 331-0-2</div>
                  <div style={{flex: 1}}>2. sorozat: Interviews with Chernobyl Survivors (Interjúk Csernobil túlélőivel).</div>
                </div>
                <div className={isMobile ? `${style.IdentifierParts} ${style.Mobile}` : style.IdentifierParts}>
                  <div className={style.Identifier}>HU OSA 331-0-2:7</div>
                  <div style={{flex: 1}}>A sorozat 7. tárolási egysége. Ebben a példában ez egy VHS PAL videókazetta.</div>
                </div>
                <div className={isMobile ? `${style.IdentifierParts} ${style.Mobile}` : style.IdentifierParts}>
                  <div className={style.Identifier}>HU OSA 331-0-2:7/2</div>
                  <div style={{flex: 1}}>A 7. tárolási egységen belüli 2. dosszié vagy tétel. Itt a „The Degovtsev Family” című felvételt azonosítja.</div>
                </div>
              </div>
            </div>
            <div className={style.Title}>A könyvtári anyagok azonosítása</div>
            <div className={style.Text}>
              <p>
                A könyvtári anyagokat, köztük a könyveket és az időszaki kiadványokat raktári jelzet azonosítja. Ez
                a betűkből és számokból álló jelzet segíti az anyag azonosítását és a munkatársakat annak
                megtalálásában.
              </p>
              <p>
                Példaként tekintse meg az alábbi könyv rekordját:
              </p>
              <p style={{textAlign: 'center'}}>
                <a href={'/catalog/PYJaKbXD'}>Lenin : a biography [1948] by Shub, David</a><br/>
                raktári jelzete: <span className={style.Identifier}>947.084/1/092 SHU</span>
              </p>
            </div>
            <div className={style.Title}>A filmtári anyagok azonosítása</div>
            <div className={style.Text}>
              <p>
                A filmtári anyagok raktári jelzete az „FL Record” előtagból és egy egyedi számból áll.
              </p>
              <p>
                Példaként tekintse meg az alábbi dokumentumfilmet:
              </p>
              <p style={{textAlign: 'center'}}>
                <a href={'/catalog/yovKPWX7'}>100 Flowers Hidden Deep</a><br/>
                raktári jelzete: <span className={style.Identifier}>FL Record 2114</span>
              </p>
            </div>

        </React.Fragment>
    )
}

export default Identifiers;
