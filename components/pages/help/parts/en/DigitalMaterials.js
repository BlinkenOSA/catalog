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
            <h2 className={style.Title}>Accessing digital materials</h2>
            <div className={style.Text}>
                <p>
                    Digital materials that cannot be viewed directly in the catalog are shared through our
                    Research Cloud, which uses Microsoft 365 SharePoint. This includes materials marked as
                    ‘Available digitally’ and digital copies prepared in response to a Digitization on Demand request.
                </p>
                <p>
                    All materials shared through the Research Cloud are available for viewing only. They cannot
                    be downloaded.
                </p>
            </div>
            <h2 className={style.Title}>Receiving your materials</h2>
            <div className={style.Text}>
                <p>
                    Once your requested digital materials are ready, they are placed in a SharePoint folder under
                    your registered name. The folder is automatically shared with the email address you used to
                    register with Blinken OSA Archivum. A notification containing a link to the folder is sent
                    automatically to the same address.
                </p>
            </div>
            <h2 className={style.Title}>Signing in for the first time</h2>
            <div className={style.Text}>
                <p>
                    On your first visit, follow the prompts to accept guest access to Central European University’s
                    (CEU) Microsoft 365 environment and sign in using your registered email address. Blinken OSA
                    Archivum is part of CEU and uses this environment to share materials. If you have already
                    accepted guest access, set up two-factor authentication and are signed in, you may be taken
                    directly to your folder.
                </p>
                <p>
                    Two-factor authentication (2FA) is required for external users to access materials shared
                    through the Research Cloud. You can use Microsoft Authenticator or another compatible 2FA
                    app. Alongside Microsoft Authenticator, we recommend Ente Auth or Proton Authenticator.
                </p>
                <div className={style.AuthenticatorTableWrapper} tabIndex={0} role="region" aria-label="Authenticator app downloads">
                    <table className={style.AuthenticatorTable}>
                        <thead>
                            <tr>
                                <th scope="col">App</th>
                                <th scope="col">iPhone / iPad</th>
                                <th scope="col">Android</th>
                                <th scope="col">Desktop</th>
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
                                            <a className={style.DesktopDownload} href={app.desktop} aria-label={`Desktop apps: ${app.name}`}>
                                                Desktop apps
                                                <span>Windows, macOS, Linux</span>
                                            </a>
                                        ) : 'Mobile only'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p style={{overflowWrap: 'anywhere'}}>
                    <i>
                        CEU’s Microsoft 365 (Office 365) system creates an external account using your existing
                        email address, with <code>#EXT#@ceuedu.onmicrosoft.com</code> as a suffix and the original
                        {' '}<code>@</code> replaced by an underscore. For example, <code>example@gmail.com</code>
                        {' '}becomes <code>example_gmail.com#EXT#@ceuedu.onmicrosoft.com</code>. This is normal:
                        do not be concerned if this address appears in page headers. Continue to sign in using
                        your registered email address.
                    </i>
                </p>
            </div>
            <h2 className={style.Title}>Step-by-step setup guide</h2>
            <div className={style.Text}>
                <p>
                    The example below shows first-time access with a Gmail address. The screens and sign-in prompts
                    may vary depending on your email provider, account settings and whether you are already signed in.
                </p>
                <ol className={style.AccessSteps}>
                    <li>
                        <h3>Validate the sharing link</h3>
                        <p>
                            Open the link in the notification email. If the ‘Sharing Link Validation’ screen
                            appears, click <strong>Next</strong>.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 356}}>
                            <Image
                                src="/images/researchers-guide/01-Example-Gmail.jpeg"
                                alt="Sharing Link Validation screen with a Next button."
                                width={356}
                                height={328}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Sign in with your registered email address</h3>
                        <p>
                            On the CEU sign-in page, enter the email address you used to register with Blinken
                            OSA Archivum, then click <strong>Next</strong>. This must be the same address that
                            received the notification email.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 793}}>
                            <Image
                                src="/images/researchers-guide/02-Sign-In.jpeg"
                                alt="CEU sign-in page with an email address field and a Next button."
                                width={793}
                                height={445}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Continue with Google</h3>
                        <p>
                            In this Gmail example, Google asks you to allow microsoftonline.com to access your
                            email address. If this screen appears, review the information and click
                            {' '}<strong>Continue</strong> to proceed.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 1078}}>
                            <Image
                                src="/images/researchers-guide/03-Accept.jpeg"
                                alt="Google sign-in screen explaining that microsoftonline.com will receive your email address, with a Continue button."
                                width={1078}
                                height={564}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Accept the CEU permissions</h3>
                        <p>
                            Review the permissions requested by Central European University and click
                            {' '}<strong>Accept</strong>. This allows CEU’s Microsoft 365 environment to receive
                            your profile data, including your email address, and to collect, log and use your
                            activity on the Research Cloud.
                        </p>
                        <p>
                            We use this information to check whether you have been able to open the shared
                            materials and to manage their removal when your request period ends.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 796}}>
                            <Image
                                src="/images/researchers-guide/04-Grant.jpeg"
                                alt="CEU permissions screen listing access to profile data and activity logging, with an Accept button."
                                width={796}
                                height={586}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Let’s keep your account secure</h3>
                        <p>
                            After accepting the CEU permissions in step 4, you will see the ‘Let’s keep your
                            account secure’ screen. Click <strong>Next</strong> to set up 2FA.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 640, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/05-Keep-Account-Secure.jpg"
                                alt="CEU account security screen with a Next button to begin setting up two-factor authentication."
                                width={1146}
                                height={872}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Choose your authenticator app</h3>
                        <p>
                            The browser prompts you to install Microsoft Authenticator on your mobile device.
                            Install it if needed, or click <strong>Next</strong> if you already have it.
                        </p>
                        <p>
                            To use Ente Auth, Proton Authenticator or another compatible app instead, select
                            {' '}<strong>Set up a different authentication app</strong> on this screen, even if
                            the app is already installed. Follow the prompts to display a QR code, add it to
                            your chosen app and enter the verification code generated by that app in the browser.
                        </p>
                        <p>
                            For instructions on adding the code to your chosen app, see
                            {' '}<a href="https://ente.com/help/auth/faq/#add-code">Ente Auth: add a code</a> or
                            {' '}<a href="https://proton.me/support/get-started-proton-authenticator">Getting started with Proton Authenticator</a>.
                            The remaining screenshots show the Microsoft Authenticator setup; other apps use
                            verification codes instead of the two-digit approval prompt shown below.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 480, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/06-Install-Authenticator.jpg"
                                alt="Install Microsoft Authenticator screen with links to the app stores,
                                Set up a different authentication app, and Next."
                                width={980}
                                height={1300}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Add your account in Microsoft Authenticator</h3>
                        <p>
                            On the ‘Set up your account in app’ screen, open Microsoft Authenticator on your
                            phone and allow notifications if prompted. Tap the <strong>+</strong> icon, then
                            select <strong>Work or school account</strong>.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 480, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/07-Set-Up-Account.jpg"
                                alt="Browser instructions to allow notifications and add a Work or school
                                account in Microsoft Authenticator."
                                width={992}
                                height={1144}
                                layout="responsive"
                            />
                        </figure>
                        <div className={style.AccessScreenshotPair}>
                            <figure className={style.AccessScreenshot} style={{maxWidth: 320}}>
                                <Image
                                    src="/images/researchers-guide/08-Authenticator-App.jpg"
                                    alt="Microsoft Authenticator account list with the plus icon in the top-right corner."
                                    width={1170}
                                    height={2532}
                                    layout="responsive"
                                />
                            </figure>
                            <figure className={style.AccessScreenshot} style={{maxWidth: 320}}>
                                <Image
                                    src="/images/researchers-guide/09-Add-Account.jpg"
                                    alt="Add account screen in Microsoft Authenticator with the Work or school account option."
                                    width={1170}
                                    height={2532}
                                    layout="responsive"
                                />
                            </figure>
                        </div>
                    </li>
                    <li>
                        <h3>Scan the QR code</h3>
                        <p>
                            In Microsoft Authenticator, select <strong>Scan QR code</strong>. In your browser,
                            click <strong>Next</strong> to display your setup QR code, then scan it with the app
                            on your phone. Once the account has been added, click <strong>Next</strong> in the
                            browser to verify the setup.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 320, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/10-Scan-QR-Code.jpg"
                                alt="Microsoft Authenticator menu for adding a Work or school account, with the Scan QR code option."
                                width={1170}
                                height={2532}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                    <li>
                        <h3>Verify and finish setting up 2FA</h3>
                        <p>
                            The browser displays a two-digit number and sends an approval prompt to Microsoft
                            Authenticator. Enter that number in the app on your phone and tap
                            {' '}<strong>Approve</strong>. Only approve a request when you are trying to sign in.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 320, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/11-Enter-Number.jpg"
                                alt="Approve this sign-in prompt in Microsoft Authenticator with two boxes for the number displayed in the browser and an Approve button."
                                width={1170}
                                height={2532}
                                layout="responsive"
                            />
                        </figure>
                        <p>
                            When the browser confirms ‘Authenticator Added’, click <strong>Done</strong> to
                            finish. Follow any remaining prompts to open your shared folder. On future visits,
                            complete the 2FA check when asked, using your registered authenticator app.
                        </p>
                        <figure className={style.AccessScreenshot} style={{maxWidth: 480, marginBottom: 20}}>
                            <Image
                                src="/images/researchers-guide/12-Authenticator-Added.jpg"
                                alt="Authenticator Added confirmation screen with a Done button."
                                width={972}
                                height={1094}
                                layout="responsive"
                            />
                        </figure>
                    </li>
                </ol>
            </div>
            <h2 className={style.Title}>Viewing your materials</h2>
            <div className={style.Text}>
                <p>
                    After signing in, you should see the contents of your shared folder. Click a file to view it.
                    Audio and video files open in Microsoft Stream, Microsoft’s built-in media player. Textual
                    materials open in the built-in document viewers.
                </p>
            </div>
            <h2 className={style.Title}>Problems signing in</h2>
            <div className={style.Text}>
                <p>
                    If the sharing notification has not arrived, check your spam or junk folder and make sure you
                    are checking the email account you used to register with Blinken OSA Archivum.
                </p>
                <p>
                    If your email address belongs to another institution’s Microsoft 365 account and you have
                    difficulty opening your folder, try signing out of that account first. You can also open
                    the sharing link in an Incognito window in Chrome or a Private Browsing window in Safari
                    or Firefox to avoid conflicts with an existing sign-in session. Use your registered email
                    address when signing in to the Research Cloud.
                </p>
                <p>
                    If you still cannot open your folder or view the files, contact Research Room staff at
                    {' '}<a href="mailto:archivum@ceu.edu">archivum@ceu.edu</a>. Include the reference codes or call
                    numbers of the requested materials and a brief description of the problem or error message.
                </p>
            </div>
            <h2 className={style.Title}>Access period</h2>
            <div className={style.Text}>
                <p>
                    Access to shared digital materials is usually granted for 30 days. If you need more time,
                    contact Research Room staff at <a href="mailto:archivum@ceu.edu">archivum@ceu.edu</a> to request
                    an extension. You can also contact staff to confirm when your access ends.
                </p>
            </div>
        </React.Fragment>
    )
}

export default DigitalMaterials;
