import { useCallback, useEffect, useRef, useState } from "react";
import { ServicesHeader } from "./ServicesHeader";
import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { SplitText } from "../../components/SplitText";
import { useLocation } from "react-router-dom";

export const Services = () => {
    const [currentTab, setCurrentTab] = useState<
        "Digital Campaigns" |
        "Articles" |
        "Creative Writing" |
        "Masterclasses" |
        "Panels And Speaking Engagements"
    >("Digital Campaigns");

    const navRef = useRef<HTMLDivElement>(null);
    const scrollAttempts = useRef(0);
    const userHasInteracted = useRef(false); // Block scroll until interaction
    const { width } = useWindowDimensions();
    const location = useLocation();

    const formatHash = useCallback((hash: string) => {
        return hash
            .replace("#", "")
            .replace("&", "and")
            .split("-")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    }, []);

    useEffect(() => {
        if (currentTab) {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            })
        }
    }, [currentTab]);



    useEffect(() => {
        if (location.hash) {
            // Give time for components to render
            setCurrentTab(formatHash(location.hash) as typeof currentTab);
        }
    }, [formatHash, location, setCurrentTab]);


    const handleTabChange = useCallback((tab: typeof currentTab) => {
        userHasInteracted.current = true; // User clicked a tab, allow scrolling
        setCurrentTab(tab);
        scrollAttempts.current = 0;
    }, []);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);

    const scrollToNav = useCallback(() => {
        if (!navRef.current || !userHasInteracted.current) return; // Block if no interaction


        // Force layout recalculation
        void navRef.current.offsetHeight;

        const top = navRef.current.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "smooth" });

        // Verify if scroll worked, try again if not
        setTimeout(() => {
            const currentPos = window.scrollY;
            const expectedPos = navRef.current?.getBoundingClientRect().top + window.scrollY;

            if (Math.abs(currentPos - expectedPos) > 50 && scrollAttempts.current < 3) {
                scrollAttempts.current += 1;
                scrollToNav();
            }
        }, 300);
    }, []);

    useEffect(() => {
        ScrollTrigger.refresh(true);
        const timer1 = setTimeout(scrollToNav, 50);
        const timer2 = setTimeout(scrollToNav, 200); // Fallback

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [currentTab, scrollToNav]);




    return (
        <div className="services-container">
            <ServicesHeader />
            {width < 600 &&
                <div style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: "40px" }}>
                    <SplitText customStyles={{ textAlign: "center" }} text="SERVICES" className="profile--heading-container-text" />
                </div>
            }
            <div style={{ position: "relative" }} ref={navRef}>
                <NavServices setCurrentTab={handleTabChange} currentTab={currentTab} />
                {width > 600 && <div style={{ height: "4vh" }} />}
                <ServiceContent currentTab={currentTab} />
            </div>
        </div>
    );
};