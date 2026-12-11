import Catalog from "./Catalog";
import Organization from "./Organization";
import Identifiers from "./Identifiers";
import Request from "./Request";
import DigitalMaterials from "./DigitalMaterials";
import Search from "./Search";
import Record from "./Record";
import Terminology from "./Terminology";

const content = {
    "catalog": {label: "Blinken OSA Archivum’s Catalog", component: Catalog},
    "organisation": {label: "Organization of Records", component: Organization},
    "identifiers": {label: "Identifying records", component: Identifiers},
    "request": {label: "Request and access", component: Request},
    "digital-materials": {label: "Accessing digital materials", component: DigitalMaterials},
    "search": {label: "Refining your search", component: Search},
    "record": {label: "Interpreting your search results", component: Record},
    "terminology": {label: "Terminology", component: Terminology},
};

export default content;
