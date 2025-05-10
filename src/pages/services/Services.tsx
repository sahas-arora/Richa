import { useState } from "react"
import { ServicesHeader } from "./ServicesHeader"
import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";

export const Services = () => {
    const [currentTab, setCurrentTab] = useState<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclass" | "Panels & Speaking Engagements">("Digital Campaigns");
    return (
        <div className="services-container">
            <ServicesHeader />
            <NavServices setCurrentTab={setCurrentTab} currentTab={currentTab} />
            <ServiceContent currentTab={currentTab} />
        </div>
    )
}