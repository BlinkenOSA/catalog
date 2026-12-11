import Layout from "../components/layout/Layout";
import Head from "next/head";
import style from "./pages.module.scss";
import React from "react";
import {useRouter} from "next/router";
import { Media } from "../utils/media";
import HelpPage from "../components/pages/help/HelpPage";
import LanguageButton from "../components/pages/search/parts/LanguageButton";
import helpStyle from "../components/pages/help/HelpPage.module.scss";

export const getServerSideProps = async () => {
    return { props: {data: {defaultSelected: 'catalog'}}}
}

const ResearchersGuide = ({data}) => {
    const router = useRouter();
    const language = typeof router.query.lang === 'string' && router.query.lang.toLowerCase() === 'hu' ? 'HU' : 'EN';
    const title = language === 'HU' ? 'Kutatói útmutató' : "Researcher's Guide";

    const onLanguageChange = (selectedLanguage) => {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', selectedLanguage.toLowerCase());
        router.push(`${url.pathname}${url.search}${url.hash}`, undefined, {shallow: true, scroll: false});
    };

    const renderLanguageSelector = (isMobile) => (
        <div className={isMobile ? `${helpStyle.LanguageSelector} ${helpStyle.Mobile}` : helpStyle.LanguageSelector}>
            <LanguageButton
                name={`researchers-guide-language-selector-${isMobile ? 'mobile' : 'desktop'}`}
                selectedLanguage={language}
                originalLanguage="HU"
                onLanguageChange={onLanguageChange}
                ariaLabel={language === 'HU' ? 'Az útmutató nyelve: EN / HU' : 'Guide language: EN / HU'}
            />
        </div>
    );

    return (
        <Layout>
            <Head>
                <title>{`Blinken OSA Archivum - ${title}`}</title>
            </Head>
            <Media lessThan="md">
                <div className={`${style.Page} ${style.Mobile}`} lang={language.toLowerCase()}>
                    <div className={`${style.PageTitle} ${style.Mobile}`}>
                        <h1>{title}</h1>
                        {renderLanguageSelector(true)}
                    </div>
                    <HelpPage isMobile={true} defaultSelected={''} language={language} />
                </div>
            </Media>
            <Media greaterThanOrEqual="md">
                <div className={style.Page} lang={language.toLowerCase()}>
                    <div className={style.PageTitle}>
                        <h1>{title}</h1>
                        {renderLanguageSelector(false)}
                    </div>
                    <HelpPage defaultSelected={data['defaultSelected']} language={language} />
                </div>
            </Media>
        </Layout>
    )
}

export default ResearchersGuide
