import { useEffect, useRef, useState } from "react"
import { ServicesHeader } from "./ServicesHeader"
import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";
import ScrollReveal from "../../components/ScrollReveal";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";


export const Services = () => {
    const [currentTab, setCurrentTab] = useState<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclasses" | "Panels & Speaking Engagements">("Digital Campaigns");
    const navRef = useRef<HTMLDivElement>(null);


    const handleTabChange = (tab: typeof currentTab) => {
        setCurrentTab(tab);
        if (navRef.current) {
            const top = navRef.current.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top, behavior: "smooth" });
        }
    };

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);


    useEffect(() => {
        console.log("Resfren", currentTab)
        ScrollTrigger.refresh(true);
    }, [currentTab]);



    return (
        <div className="services-container">
            <ServicesHeader />
            <div style={{ height: "60vh", display: "flex", justifyContent: "center", flexDirection: "column", paddingBottom: "2rem" }}>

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

                    PANELS AND SPEAKING ENGAGEMENT


                </ScrollReveal>
            </div>

            <div style={{ position: "relative" }} ref={navRef}>
                <NavServices setCurrentTab={handleTabChange} currentTab={currentTab} />
                <ServiceContent currentTab={currentTab} />

            </div>
        </div>
    )
}