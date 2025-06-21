import { useEffect, useRef, useState } from "react"
import { ServicesHeader } from "./ServicesHeader"
// import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";


export const Services = () => {
    const [currentTab, setCurrentTab] = useState<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclasses" | "Panels And Speaking Engagements">("Digital Campaigns");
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

            <div style={{ position: "relative" }} ref={navRef}>
                <NavServices setCurrentTab={handleTabChange} currentTab={currentTab} />
                {/* <ServiceContent currentTab={currentTab} /> */}
            </div>
        </div>
    )
}