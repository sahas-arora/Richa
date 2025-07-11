import React, { useEffect, useRef, ReactNode, RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
    children: ReactNode;
    scrollContainerRef?: RefObject<HTMLElement>;
    enableBlur?: boolean;
    baseOpacity?: number;
    baseRotation?: number;
    blurStrength?: number;
    containerClassName?: string;
    textClassName?: string;
    rotationEnd?: string;
    wordAnimationEnd?: string;
    // addMargin?: string;
    textMargin?: string;
    textStyle?: React.CSSProperties;
    id?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
    children,
    scrollContainerRef,
    enableBlur = true,
    baseOpacity = 0.1,
    baseRotation = 0,
    blurStrength = 4,
    containerClassName = "",
    textClassName = "",
    rotationEnd = "bottom bottom",
    wordAnimationEnd = "bottom bottom",
    // addMargin,
    textMargin,
    textStyle,
    id
}: ScrollRevealProps) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const scroller =
            scrollContainerRef && scrollContainerRef.current
                ? scrollContainerRef.current
                : window;

        // Animate rotation
        gsap.fromTo(
            el,
            { transformOrigin: "0% 50%", rotate: baseRotation },
            {
                rotate: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    scroller,
                    start: "top bottom",
                    end: rotationEnd,
                    scrub: true,
                },
            }
        );

        const wordElements = el.querySelectorAll<HTMLElement>(".word");

        // Animate word opacity
        gsap.fromTo(
            wordElements,
            { opacity: 1, willChange: "opacity" },
            {
                opacity: 1,
                ease: "none",
                stagger: 0.05,
                scrollTrigger: {
                    trigger: el,
                    scroller,
                    start: "top bottom-=20%",
                    end: wordAnimationEnd,
                    scrub: 2,
                },
            }
        );

        // Animate blur (if enabled)
        if (enableBlur) {
            gsap.fromTo(
                wordElements,
                { filter: `blur(${blurStrength}px)` },
                {
                    filter: "blur(0px)",
                    ease: "none",
                    stagger: 0.05,
                    scrollTrigger: {
                        trigger: el,
                        scroller,
                        start: "top bottom-=20%",
                        end: wordAnimationEnd,
                        scrub: true,
                    },
                }
            );
        }

        return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }, [
        scrollContainerRef,
        enableBlur,
        baseRotation,
        baseOpacity,
        rotationEnd,
        wordAnimationEnd,
        blurStrength,
    ]);

    const isString = typeof children === "string";

    const content = isString
        ? (children as string).split(/(\s+)/).map((word, index) =>
            word.match(/^\s+$/) ? word : (
                <span className="word" key={index}>{word}</span>
            )
        )
        : children;

    return (
        <div
            id={id}
            ref={containerRef}
            className={`scroll-reveal ${containerClassName}`}
            style={{
                ...textStyle,
                // margin: addMargin ? addMargin : "inherit",
            }}
        >
            <p
                className={`scroll-reveal-text ${textClassName}`}
                style={textMargin ? { margin: textMargin } : {}}
            >
                {content}
            </p>
        </div>
    );
};

export default ScrollReveal;