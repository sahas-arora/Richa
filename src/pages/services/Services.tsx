import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ServicesHeader } from "./ServicesHeader";
import { ServiceContent } from "./ServiceContent";
import { NavServices } from "./NavServices";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { SplitText } from "../../components/SplitText";
import { useLocation } from "react-router-dom";
import ScrollReveal from "../../components/ScrollReveal";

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

    const testimonial = useMemo(() => {
        return {
            "Masterclasses": (
                <>
                    “Richa Goyal Sikri conducted five exceptional masterclasses for Fabergé—
                    three for our clients in Singapore in 2018 and two at our London sales
                    conference in 2024. Her deep expertise, engaging storytelling, and
                    ability to connect with diverse audiences left a lasting impression,
                    enriching both our clients' appreciation of gems and our team's knowledge.”
                    <br />
                    <strong>Antony Lindsay<br /> CEO, Fabergé</strong>
                </>
            ),
            "Creative Writing": (
                <>
                    “I have had the pleasure of knowing Richa since 2016 and, over the years,
                    I've witnessed her evolution into one of the most thoughtful and
                    influential voices in the world of gemstones and jewellery. Richa
                    possesses that rare ability to unearth the soul of a story—capturing not
                    just facts, but the essential spirit of the people, places and principles
                    that shape our industry.”
                    <br />
                    <strong>Sean Gilbertson<br /> CEO, GEMFIELDS</strong>
                </>
            ),
            "Digital Campaigns": (
                <>
                    “Richa's storytelling campaigns for our show have been both imaginative
                    and impactful, capturing the essence of our exhibitors and the spirit of
                    the event. Her features on our jewels further showcase her deep
                    appreciation for the artistry in our field.”
                    <br />
                    <strong>Ronny Totah<br />Co-founder, GemGenève</strong>
                </>
            ),
            "Panels And Speaking Engagements": (
                <>
                    “At the inaugural Doha International Diamond and Gemstone Conference in
                    January 2025, Richa moderated the panel <em>'Coloured Gemstones and Pearls:
                        New Horizons.'</em> Her session was a masterclass in clarity and engagement,
                    weaving together perspectives on mining, value addition, marketing, and
                    emerging projects with the finesse of a storyteller. She brought out the
                    best in her panellists, creating a dialogue that was both thought-provoking
                    and solutions-oriented.”
                    <br />
                    <strong>Alex Popov<br /> Chairman Doha International Diamond and Gem Conference</strong>
                </>
            ),
            "Articles": (
                <>
                    “Collaborating with Richa Goyal Sikri has been a true pleasure—working
                    with her on stories and watching them come to life is always rewarding.
                    Her immense knowledge of gems and jewellery, combined with her authentic
                    voice, ensures every piece carries depth and distinction. Richa
                    consistently brings something new and exciting to the table, offering our
                    readers perspectives that are both informed and inspiring.”
                    <br />
                    <strong>Rasna Bhasin<br /> Editor, Harper's Bazaar India</strong>
                </>
            ),
        }[currentTab];
    }, [currentTab]);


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

        let top = (navRef.current.getBoundingClientRect().top + window.scrollY);
        top = top - (top / 6);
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
            <div ref={navRef} />
            <div style={{ position: "relative" }}>
                <NavServices setCurrentTab={handleTabChange} currentTab={currentTab} />
                <ScrollReveal
                    blurStrength={0}
                    textStyle={{
                        width: width > 600 ? "60%" : "80%",
                        margin: "2rem auto 5rem auto",
                        color: "#ffffff",
                        fontFamily: "Inter",
                        textAlign: "justify",
                        fontStyle: "italic"
                    }}
                >
                    <div style={{
                        fontSize: "1.6rem"
                    }}>
                        {testimonial}
                    </div>
                </ScrollReveal>
                {width > 600 && <div style={{ height: "4vh" }} />}
                <ServiceContent currentTab={currentTab} />
            </div>
        </div>
    );
};