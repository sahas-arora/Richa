import { useState } from "react"
import { ServicesHeader } from "./ServicesHeader"
import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";
import ScrollReveal from "../../components/ScrollReveal";

export const Services = () => {
    const [currentTab, setCurrentTab] = useState<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclass" | "Panels & Speaking Engagements">("Digital Campaigns");
    return (
        <div className="services-container">
            <ServicesHeader />
            <div style={{ height: "60vh", marginBottom: "4rem", display: "flex", justifyContent: "center", flexDirection: "column" }}>

                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur={true}
                    baseRotation={0}
                    blurStrength={4}
                    containerClassName="services-header-gradient-text"
                    textClassName="services-header-gradient-text-text-class">
                    DIGITAL CAMPAIGNS
                </ScrollReveal>


                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur={true}
                    baseRotation={0}
                    blurStrength={4}
                    containerClassName="services-header-gradient-text"
                    textClassName="services-header-gradient-text-text-class">
                    ARTICLES

                </ScrollReveal>

                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur={true}
                    baseRotation={0}
                    blurStrength={4}
                    containerClassName="services-header-gradient-text"
                    textClassName="services-header-gradient-text-text-class">
                    CREATIVE WRITING



                </ScrollReveal>

                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur={true}
                    baseRotation={0}
                    blurStrength={4}
                    containerClassName="services-header-gradient-text"
                    textClassName="services-header-gradient-text-text-class">
                    MASTERCLASSES


                </ScrollReveal>
                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur={true}
                    baseRotation={0}
                    blurStrength={4}
                    containerClassName="services-header-gradient-text"
                    textClassName="services-header-gradient-text-text-class">

                    PANELS & SPEAKING ENGAGEMENT



                </ScrollReveal>
            </div>

            <div style={{ position: "relative" }}>
                <NavServices setCurrentTab={setCurrentTab} currentTab={currentTab} />
                <ServiceContent currentTab={currentTab} />

            </div>
        </div>
    )
}