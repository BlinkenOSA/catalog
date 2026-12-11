import style from "./HelpPage.module.scss";
import React, {useEffect, useState} from "react";
import englishContent from "./parts/en";
import hungarianContent from "./parts/hu";

const helpMenuItems = [
    {key: 'catalog', anchor: 'blinken-osa-archivums-catalog'},
    {key: 'organisation', anchor: 'organization-of-records'},
    {key: 'identifiers', anchor: 'identifying-records'},
    {key: 'request', anchor: 'request-and-access'},
    {key: 'digital-materials', anchor: 'accessing-digital-materials'},
    {key: 'search', anchor: 'refining-your-search'},
    {key: 'record', anchor: 'interpreting-your-search-results'},
    {key: 'terminology', anchor: 'terminology'},
]

const HelpPage = ({defaultSelected, isMobile, language = 'EN'}) => {
    const content = language === 'HU' ? hungarianContent : englishContent;
    const [selectedQuestion, setSelectedQuestion] = useState(defaultSelected)
    const [drawerOpen, setDrawerOpen] = useState(false)

    useEffect(() => {
        const syncSectionFromHash = () => {
            const item = helpMenuItems.find(item => `#${item.anchor}` === window.location.hash)
            setSelectedQuestion(item ? item.key : defaultSelected)
            setDrawerOpen(Boolean(item))
        }

        syncSectionFromHash()
        window.addEventListener('hashchange', syncSectionFromHash)
        return () => window.removeEventListener('hashchange', syncSectionFromHash)
    }, [defaultSelected])

    const renderQuestions = () => {
        return helpMenuItems.map(item => {
            return (
                <li
                    key={item['key']}
                    className={selectedQuestion === item['key'] ? style.Selected : ''}
                >
                    <a
                        href={`#${item.anchor}`}
                        onClick={() => onClickQuestion(item['key'])}
                        aria-current={selectedQuestion === item['key'] ? 'true' : undefined}
                    >
                        <span>{content[item.key].label}</span>
                        <div className={style.Button}/>
                    </a>
                </li>
            )
        })
    }

    const onClickQuestion = (key) => {
        setSelectedQuestion(key)
        setDrawerOpen(true)
    }

    const renderContent = () => {
        const Content = content[selectedQuestion]?.component;
        return Content ? <Content isMobile={isMobile} /> : null;
    }

    const onClose = () => {
        setDrawerOpen(false)
    }

    return (
            isMobile ?
                <div>
                    <div className={style.ContentWrapper}>
                        <div className={style.Questions}>
                            <ul>{renderQuestions()}</ul>
                        </div>
                    </div>
                    <div className={drawerOpen ? style.MobileInfoWrapper : `${style.MobileInfoWrapper} ${style.Closed}`}>
                        <div className={style.CloseButton} onClick={onClose}>
                            <span> </span>
                            <span> </span>
                        </div>
                        {renderContent()}
                    </div>
                </div>
            :
            <div className={style.ContentWrapper}>
                <div className={style.Questions}>
                    <ul>{renderQuestions()}</ul>
                </div>
                <div className={style.Content}>
                    {renderContent()}
                </div>
            </div>
    )
}

export default HelpPage;
