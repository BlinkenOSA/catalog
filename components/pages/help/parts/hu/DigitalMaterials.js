import React from 'react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import Image from "next/image";
import style from "../styles.module.scss";

const authenticatorApps = [
    {
        name: 'Microsoft Authenticator',
        appStore: 'https://apps.apple.com/app/microsoft-authenticator/id983156458',
        playStore: 'https://play.google.com/store/apps/details?id=com.azure.authenticator',
    },
    {
        name: 'Ente Auth',
        appStore: 'https://apps.apple.com/app/ente-auth/id6444121398',
        playStore: 'https://play.google.com/store/apps/details?id=io.ente.auth',
        desktop: 'https://ente.com/auth/',
    },
    {
        name: 'Proton Authenticator',
        appStore: 'https://apps.apple.com/app/proton-authenticator-2fa/id6741758667',
        playStore: 'https://play.google.com/store/apps/details?id=proton.android.authenticator',
        desktop: 'https://proton.me/authenticator/download',
    },
];

const DigitalMaterials = () => {
    return (
        <React.Fragment>
            <h2 className={style.Title}>Hozzáférés a digitális anyagokhoz</h2>
            <div className={style.Text}>
                <p>
                    A katalógusban közvetlenül nem megtekinthető digitális anyagokat a Microsoft 365 SharePoint
                    rendszerét használó Research Cloud felületén osztjuk meg. Ide tartoznak az „Available
                    digitally” (digitálisan elérhető) címkével jelölt anyagok, valamint a Digitalizálás kérésre
                    szolgáltatás keretében készített digitális másolatok.
                </p>
                <p>
                    A Research Cloud felületén megosztott anyagok kizárólag megtekinthetők, nem tölthetők le.
                </p>
            </div>
            <h2 className={style.Title}>Az anyagok átvétele</h2>
            <div className={style.Text}>
                <p>
                    Amint a kikért digitális anyagok elkészülnek, egy, az Ön regisztrált neve alatt létrehozott
                    SharePoint-mappába kerülnek. A mappát automatikusan megosztjuk azzal az e-mail-címmel, amellyel
                    a Blinken OSA Archivumnál regisztrált. Ugyanerre a címre automatikus értesítést küldünk a
                    mappára mutató hivatkozással.
                </p>
            </div>
            <h2 className={style.Title}>Első bejelentkezés</h2>
            <div className={style.Text}>
                <p>
                    Az első alkalommal kövesse a megjelenő utasításokat: fogadja el a vendéghozzáférést a
                    Közép-európai Egyetem (CEU) Microsoft 365 környezetéhez, és jelentkezzen be regisztrált
                    e-mail-címével. A Blinken OSA Archivum a CEU része, és ezt a környezetet használja az anyagok
                    megosztásához. Ha már elfogadta a vendéghozzáférést, beállította a kétfaktoros hitelesítést és
                    be van jelentkezve, közvetlenül a mappájába juthat.
                </p>
                <p>
                    A külső felhasználóknak kétfaktoros hitelesítésre (2FA) van szükségük a Research Cloud
                    felületén megosztott anyagok eléréséhez. Használhatja a Microsoft Authenticatort vagy más
                    kompatibilis hitelesítő alkalmazást. A Microsoft Authenticator mellett az Ente Auth és a Proton
                    Authenticator alkalmazást ajánljuk.
                </p>
                <div className={style.AuthenticatorTableWrapper} tabIndex={0} role="region" aria-label="Hitelesítő alkalmazások letöltése">
                    <table className={style.AuthenticatorTable}>
                        <thead>
                            <tr>
                                <th scope="col">Alkalmazás</th>
                                <th scope="col">iPhone / iPad</th>
                                <th scope="col">Android</th>
                                <th scope="col">Asztali számítógép</th>
                            </tr>
                        </thead>
                        <tbody>
                            {authenticatorApps.map(app => (
                                <tr key={app.name}>
                                    <th scope="row">{app.name}</th>
                                    <td>
                                        <a className={style.StoreDownload} href={app.appStore} aria-label={`App Store: ${app.name}`}>
                                            <FaApple aria-hidden="true" focusable="false" />
                                            App Store
                                        </a>
                                    </td>
                                    <td>
                                        <a className={style.StoreDownload} href={app.playStore} aria-label={`Google Play: ${app.name}`}>
                                            <FaGooglePlay aria-hidden="true" focusable="false" />
                                            Google Play
                                        </a>
                                    </td>
                                    <td>
                                        {app.desktop ? (
                                            <a className={style.DesktopDownload} href={app.desktop} aria-label={`Asztali alkalmazások: ${app.name}`}>
                                                Asztali alkalmazások
                                                <span>Windows, macOS, Linux</span>
                                            </a>
                                        ) : 'Csak mobilon'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p style={{overflowWrap: 'anywhere'}}>
                    <i>
                        A CEU Microsoft 365 (Office 365) rendszere a meglévő e-mail-címéből külső fiókot hoz létre: <code>#EXT#@ceuedu.onmicrosoft.com</code> utótagot illeszt hozzá, az eredeti
                        {' '}<code>@</code> jelet pedig aláhúzásra cseréli. Például az <code>example@gmail.com</code>
                        {' '}címből <code>example_gmail.com#EXT#@ceuedu.onmicrosoft.com</code> lesz. Ez a szokásos működés része: nem jelent problémát, ha ez a cím jelenik meg az oldal fejlécében. Továbbra is a regisztrált e-mail-címével jelentkezzen be.
                    </i>
                </p>
            </div>
            <h2 className={style.Title}>Beállítás lépésről lépésre</h2>
            <div className={style.Text}>
                <p>
                    Az alábbi példa az első hozzáférést mutatja be Gmail-címmel. A képernyők és a bejelentkezési
                    lépések az e-mail-szolgáltatótól, a fiókbeállításoktól és attól függően eltérhetnek, hogy már
                    be van-e jelentkezve.
                </p>
                <ol className={style.AccessSteps}>
                    <li>
                        <h3>A megosztási hivatkozás ellenőrzése</h3>
                        <p>
                            Nyissa meg az értesítő e-mailben kapott hivatkozást. Ha megjelenik a „Sharing Link Validation” képernyő, kattintson a <strong>Next (Tovább)</strong> gombra.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 356}}>
                            <Image
                                src="/images/researchers-guide/01-Example-Gmail.jpeg"
                                alt="A megosztási hivatkozás ellenőrzésére szolgáló képernyő Next (Tovább) gombbal."
                                width={356}
                                height={328}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Bejelentkezés a regisztrált e-mail-címmel</h3>
                        <p>
                            A CEU bejelentkezési oldalán adja meg azt az e-mail-címet, amellyel a Blinken OSA Archivumnál regisztrált, majd kattintson a <strong>Next (Tovább)</strong> gombra. Ugyanazt a címet kell használnia, amelyre az értesítő e-mail érkezett.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 793}}>
                            <Image
                                src="/images/researchers-guide/02-Sign-In.jpeg"
                                alt="A CEU bejelentkezési oldala e-mail-cím mezővel és Next (Tovább) gombbal."
                                width={793}
                                height={445}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Folytatás a Google-fiókkal</h3>
                        <p>
                            Ebben a Gmail-példában a Google engedélyt kér, hogy a microsoftonline.com
                            hozzáférhessen az e-mail-címéhez. Ha ez a képernyő megjelenik, olvassa el a
                            tájékoztatást, majd kattintson a
                            {' '}<strong>Continue (Folytatás)</strong> gombra.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 1078}}>
                            <Image
                                src="/images/researchers-guide/03-Accept.jpeg"
                                alt="A Google bejelentkezési képernyője arról tájékoztat, hogy a
                                microsoftonline.com megkapja az e-mail-címet; Continue (Folytatás) gombbal."
                                width={1078}
                                height={564}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>A CEU engedélykéréseinek elfogadása</h3>
                        <p>
                            Tekintse át a Közép-európai Egyetem által kért engedélyeket, majd kattintson az
                            {' '}<strong>Accept (Elfogadás)</strong> gombra. Ezzel engedélyezi, hogy a CEU Microsoft 365 környezete megkapja a profiladatait, köztük az e-mail-címét, valamint gyűjtse, naplózza és felhasználja a Research Cloud felületén végzett tevékenységét.
                        </p>
                        <p>
                            Ezeket az adatokat annak ellenőrzésére használjuk, hogy sikerült-e megnyitnia a
                            megosztott anyagokat, valamint az anyagok eltávolításának kezelésére a kikérési időszak
                            végén.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 796}}>
                            <Image
                                src="/images/researchers-guide/04-Grant.jpeg"
                                alt="A CEU engedélykérő képernyője a profiladatokhoz való hozzáférésről és a
                                tevékenység naplózásáról; Accept (Elfogadás) gombbal."
                                width={796}
                                height={586}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>A fiók biztonságának beállítása</h3>
                        <p>
                            A CEU engedélykéréseinek 4. lépésben történő elfogadása után megjelenik a „Let’s keep your account secure” képernyő. A kétfaktoros hitelesítés beállításához kattintson a <strong>Next (Tovább)</strong> gombra.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 640, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/05-Keep-Account-Secure.jpg"
                                alt="A CEU fiókbiztonsági képernyője Next (Tovább) gombbal a kétfaktoros
                                hitelesítés beállításához."
                                width={1146}
                                height={872}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>A hitelesítő alkalmazás kiválasztása</h3>
                        <p>
                            A böngésző a Microsoft Authenticator mobileszközre történő telepítését kéri. Szükség esetén telepítse, vagy kattintson a <strong>Next (Tovább)</strong> gombra, ha már telepítette.
                        </p>
                        <p>
                            Ha inkább az Ente Auth, a Proton Authenticator vagy más kompatibilis alkalmazást
                            szeretné használni, válassza ezen a képernyőn a
                            {' '}<strong>Set up a different authentication app (Másik hitelesítő alkalmazás beállítása)</strong> lehetőséget akkor is, ha az alkalmazás már telepítve van. Kövesse az utasításokat a QR-kód megjelenítéséhez, adja hozzá a kiválasztott alkalmazáshoz, majd írja be a böngészőbe az alkalmazás által létrehozott ellenőrző kódot.
                        </p>
                        <p>
                            A kódnak a kiválasztott alkalmazáshoz való hozzáadásáról az
                            {' '}<a href="https://ente.com/help/auth/faq/#add-code">Ente Auth: kód hozzáadása</a> vagy az
                            {' '}<a href="https://proton.me/support/get-started-proton-authenticator">Első lépések a Proton Authenticatorral</a> útmutatóban olvashat. A további képernyőképek a Microsoft Authenticator beállítását mutatják; más alkalmazások az alább látható kétjegyű jóváhagyási kérés helyett ellenőrző kódokat használnak.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 480, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/06-Install-Authenticator.jpg"
                                alt="A Microsoft Authenticator telepítési képernyője az alkalmazásboltokra mutató
                                hivatkozásokkal, a másik hitelesítő alkalmazás beállításának lehetőségével és Next
                                (Tovább) gombbal."
                                width={980}
                                height={1300}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>A fiók hozzáadása a Microsoft Authenticatorban</h3>
                        <p>
                            A „Set up your account in app” képernyőnél nyissa meg a Microsoft Authenticatort a telefonján, és ha kéri, engedélyezze az értesítéseket. Koppintson a <strong>+</strong> ikonra, majd válassza a <strong>Work or school account (Munkahelyi vagy iskolai fiók)</strong> lehetőséget.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 480, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/07-Set-Up-Account.jpg"
                                alt="A böngésző utasításai az értesítések engedélyezéséhez és munkahelyi vagy
                                iskolai fiók hozzáadásához a Microsoft Authenticatorban."
                                width={992}
                                height={1144}
                                layout="responsive"
                            />
                        </figure>
                        <div className={style.AccessScreenshotPair}>
                            <figure className={style.AccessScreenshot} style={{maxWidth: 320}}>
                                <Image
                                    src="/images/researchers-guide/08-Authenticator-App.jpg"
                                    alt="A Microsoft Authenticator fióklistája a jobb felső sarokban látható plusz
                                    ikonnal."
                                    width={1170}
                                    height={2532}
                                    layout="responsive"
                                />
                            </figure>
                            <figure className={style.AccessScreenshot} style={{maxWidth: 320}}>
                                <Image
                                    src="/images/researchers-guide/09-Add-Account.jpg"
                                    alt="A Microsoft Authenticator fiókhozzáadási képernyője a Work or school
                                    account (Munkahelyi vagy iskolai fiók) lehetőséggel."
                                    width={1170}
                                    height={2532}
                                    layout="responsive"
                                />
                            </figure>
                        </div>
                    </li>
                    <li>
                        <h3>A QR-kód beolvasása</h3>
                        <p>
                            A Microsoft Authenticatorban válassza a <strong>Scan QR code (QR-kód beolvasása)</strong> lehetőséget. A böngészőben kattintson a <strong>Next (Tovább)</strong> gombra a beállításhoz szükséges QR-kód megjelenítéséhez, majd olvassa be a telefonos alkalmazással. A fiók hozzáadása után kattintson a böngészőben a <strong>Next (Tovább)</strong> gombra a beállítás ellenőrzéséhez.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 320, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/10-Scan-QR-Code.jpg"
                                alt="A Microsoft Authenticator munkahelyi vagy iskolai fiók hozzáadására szolgáló
                                menüje a Scan QR code (QR-kód beolvasása) lehetőséggel."
                                width={1170}
                                height={2532}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>A kétfaktoros hitelesítés ellenőrzése és befejezése</h3>
                        <p>
                            A böngésző egy kétjegyű számot jelenít meg, és jóváhagyási kérést küld a Microsoft
                            Authenticatornak. Írja be ezt a számot a telefonos alkalmazásba, majd koppintson az
                            {' '}<strong>Approve (Jóváhagyás)</strong> gombra. Csak akkor hagyjon jóvá kérést, ha éppen Ön próbál bejelentkezni.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 320, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/11-Enter-Number.jpg"
                                alt="A Microsoft Authenticator bejelentkezés-jóváhagyási kérése a böngészőben
                                megjelenített szám beírására szolgáló két mezővel és Approve (Jóváhagyás) gombbal."
                                width={1170}
                                height={2532}
                                layout="responsive"
                            />
                        </figure>
                        <p>
                            Amikor a böngésző az „Authenticator Added” üzenettel megerősíti a hozzáadást, kattintson a <strong>Done (Kész)</strong> gombra a befejezéshez. Kövesse az esetleges további utasításokat a megosztott mappa megnyitásához. A későbbi látogatások során szükség esetén végezze el a kétfaktoros ellenőrzést a regisztrált hitelesítő alkalmazásával.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 480, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/12-Authenticator-Added.jpg"
                                alt="Az Authenticator Added (Hitelesítő hozzáadva) megerősítő képernyő Done (Kész)
                                gombbal."
                                width={972}
                                height={1094}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                </ol>
            </div>
            <h2 className={style.Title}>Az anyagok megtekintése</h2>
            <div className={style.Text}>
                <p>
                    Bejelentkezés után megjelenik a megosztott mappa tartalma. Egy fájl megtekintéséhez kattintson
                    rá. A hang- és videófájlok a Microsoft beépített médialejátszójában, a Microsoft Streamben
                    nyílnak meg. A szöveges anyagok a beépített dokumentummegjelenítőkben nyílnak meg.
                </p>
            </div>
            <h2 className={style.Title}>Bejelentkezési problémák</h2>
            <div className={style.Text}>
                <p>
                    Ha nem érkezett meg a megosztásról szóló értesítés, ellenőrizze a levélszemétmappát, és
                    győződjön meg arról, hogy azt az e-mail-fiókot nézi, amellyel a Blinken OSA Archivumnál
                    regisztrált.
                </p>
                <p>
                    Ha az e-mail-címe egy másik intézmény Microsoft 365-fiókjához tartozik, és nehezen tudja
                    megnyitni a mappáját, először próbáljon kijelentkezni abból a fiókból. A megosztási hivatkozást
                    a Chrome inkognitóablakában vagy a Safari és a Firefox privát böngészési ablakában is
                    megnyithatja, hogy elkerülje a meglévő bejelentkezéssel való ütközést. A Research Cloud
                    felületére a regisztrált e-mail-címével jelentkezzen be.
                </p>
                <p>
                    Ha továbbra sem tudja megnyitni a mappáját vagy megtekinteni a fájlokat, írjon a kutatóterem
                    munkatársainak az
                    {' '}<a href="mailto:archivum@ceu.edu">archivum@ceu.edu</a> címre. Adja meg a kikért anyagok levéltári vagy raktári jelzetét, és röviden írja le a problémát vagy a hibaüzenetet.
                </p>
            </div>
            <h2 className={style.Title}>A hozzáférés időtartama</h2>
            <div className={style.Text}>
                <p>
                    A megosztott digitális anyagokhoz általában 30 napig biztosítunk hozzáférést. Ha több időre van szüksége, a hosszabbítást a kutatóterem munkatársaitól kérheti az <a href="mailto:archivum@ceu.edu">archivum@ceu.edu</a> e-mail-címen. Munkatársainktól azt is megkérdezheti, mikor jár le a hozzáférése.
                </p>
            </div>
        </React.Fragment>
    )
}

export default DigitalMaterials;
