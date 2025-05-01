import { useEffect, useRef, useState } from "react";
import book_intro from "../../assets/images/book/intro/book_intro.png";
import book_small from "../../assets/images/book/intro/book_small.png";

export const BookIntro = () => {
    const [isInView, setIsInView] = useState(false);
    const [transformY, setTransformY] = useState(0);
    const paraRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setIsInView(entry.isIntersecting); // Update if element is in view
                });
            },
            {
                threshold: 0.01, // Trigger when 1% of the element is in view
            }
        );

        if (paraRef.current) {
            observer.observe(paraRef.current as Element);
        }

        // Cleanup observer on component unmount
        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const onScroll = () => {
            if (isInView && paraRef.current) {
                const boxPosition = paraRef.current.getBoundingClientRect();
                const scrollPosition = window.scrollY;

                const diff = scrollPosition - boxPosition.top;

                if (diff > 0) {
                    setTransformY(diff);
                }

                if (diff > 300) {
                    // remove overlay if all text is visible
                    paraRef.current.style.visibility = "hidden";
                } else {
                    paraRef.current.style.visibility = "visible";
                }
            }
        };

        // Add scroll event listener
        window.addEventListener("scroll", onScroll);

        // Cleanup scroll event listener on component unmount
        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, [isInView]);

    return (
        <div className="book-intro">
            <h2 style={{ width: "75%" }}>NO STONE UNTURNED: </h2>
            <h2 style={{ width: "75%" }}>THE HUNT FOR AFRICAN GEMS</h2>
            <img src={book_intro} />


            <div style={{ display: "flex" }} className="book-intro--p">

                <p>
                    Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen
                    and a deep-rooted passion for the gem and jewellery industry. Armed with a
                    Bachelor's degree in Commerce, an MBA, and specialized training from the
                    Gemological Institute of America (GIA), she combines business strategy
                    with captivating storytelling to craft impactful digital campaigns.
                </p>
                <div
                    ref={paraRef}
                    id="book-intro--p__overlay"
                    className="book-intro--p__overlay"
                    style={{ transform: `translateY(${transformY}px)` }}
                />
                <div className="book-intro-image-container">
                    <img src={book_small} />
                </div>

            </div>
        </div>
    );
};
