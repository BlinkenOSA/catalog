import Catalog from "./Catalog";
import Organization from "./Organization";
import Identifiers from "./Identifiers";
import Request from "./Request";
import DigitalMaterials from "./DigitalMaterials";
import Search from "./Search";
import Record from "./Record";
import Terminology from "./Terminology";

const content = {
    "catalog": {label: "A Blinken OSA Archivum katalógusa", component: Catalog},
    "organisation": {label: "Az iratok rendszerezése", component: Organization},
    "identifiers": {label: "Az anyagok azonosítása", component: Identifiers},
    "request": {label: "Kikérés és hozzáférés", component: Request},
    "digital-materials": {label: "Hozzáférés a digitális anyagokhoz", component: DigitalMaterials},
    "search": {label: "A keresés pontosítása", component: Search},
    "record": {label: "A keresési találatok értelmezése", component: Record},
    "terminology": {label: "Fogalomtár", component: Terminology},
};

export default content;
