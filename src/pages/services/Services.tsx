import { useState } from "react"
import { ServicesHeader } from "./ServicesHeader"
import { NavServices } from "./NavServices";
import { ServiceContent } from "./ServiceContent";

export const Services = () => {
    const [currentTab, setCurrentTab] = useState<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclass" | "Panels & Speaking Engagements">("Digital Campaigns");

    return (
        <div className="services-container">
            <ServicesHeader />
            <NavServices currentTab={currentTab} setCurrentTab={setCurrentTab} />
            <ServiceContent currentTab={currentTab} />
        </div>
    )
}