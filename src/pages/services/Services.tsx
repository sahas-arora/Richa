import { useState } from "react"
import { ServicesHeader } from "./ServicesHeader"
import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";

export const Services = () => {
    const [currentTab, setCurrentTab] = useState<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclass" | "Panels & Speaking Engagements">("Digital Campaigns");
    console.log("current tab : ", currentTab);
    return (
        <div className="services-container">
            <ServicesHeader />
            <NavServices setCurrentTab={setCurrentTab} />
            <ServiceContent currentTab={currentTab} />
        </div>
    )
}