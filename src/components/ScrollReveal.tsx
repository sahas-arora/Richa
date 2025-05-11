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
    addMargin?: string;
    textMargin?: string;
    children?: ReactNode;
    textStyle?: React.CSSProperties;
}

// const ScrollReveal: React.FC<ScrollRevealProps> = ({
//     children,
//     scrollContainerRef,
//     enableBlur = true,
//     baseOpacity = 0.1,
//     baseRotation = 0,
//     blurStrength = 4,
//     containerClassName = "",
//     textClassName = "",
//     rotationEnd = "bottom bottom",
//     wordAnimationEnd = "bottom bottom",
//     addMargin,
//     textMargin,
//     children
// }) => {
//     const containerRef = useRef<HTMLHeadingElement>(null);

//     const splitText = useMemo(() => {
//         const text = typeof children === "string" ? children : "";
//         return text.split(/(\s+)/).map((word, index) => {
//             if (word.match(/^\s+$/)) return word;
//             return (
//                 <span className="word" key={index}>
//                     {word}
//                 </span>
//             );
//         });
//     }, [children]);

//     useEffect(() => {
//         const el = containerRef.current;
//         if (!el) return;

//         const scroller =
//             scrollContainerRef && scrollContainerRef.current
//                 ? scrollContainerRef.current
//                 : window;

//         // Container rotation animation
//         gsap.fromTo(
//             el,
//             { transformOrigin: "0% 50%", rotate: baseRotation },
//             {
//                 ease: "none",
//                 rotate: 0,
//                 scrollTrigger: {
//                     trigger: el,
//                     scroller,
//                     start: "top bottom",
//                     end: rotationEnd,
//                     scrub: true,
//                 },
//             }
//         );

//         const wordElements = el.querySelectorAll<HTMLElement>(".word");

//         // Word opacity animation
//         gsap.fromTo(
//             wordElements,
//             { opacity: baseOpacity, willChange: "opacity" },
//             {
//                 ease: "none",
//                 opacity: 1,
//                 stagger: 0.05,
//                 color: "red",
//                 scrollTrigger: {
//                     trigger: el,
//                     scroller,
//                     start: "top bottom-=20%",
//                     end: wordAnimationEnd,
//                     scrub: 2,
//                 },
//             }
//         );

//         // Optional blur animation
//         if (enableBlur) {
//             gsap.fromTo(
//                 wordElements,
//                 { filter: `blur(${blurStrength}px)` },
//                 {
//                     ease: "none",
//                     filter: "blur(0px)",
//                     stagger: 0.05,
//                     scrollTrigger: {
//                         trigger: el,
//                         scroller,
//                         start: "top bottom-=20%",
//                         end: wordAnimationEnd,
//                         scrub: true,
//                     },
//                 }
//             );
//         }

//         return () => {
//             ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//         };
//     }, [
//         scrollContainerRef,
//         enableBlur,
//         baseRotation,
//         baseOpacity,
//         rotationEnd,
//         wordAnimationEnd,
//         blurStrength,
//     ]);

//     return (
//         <h2 style={addMargin ? { margin: `${addMargin}` } : {}} ref={containerRef} className={`scroll-reveal ${containerClassName}`}>
//             <p style={{ margin: textMargin ? textMargin : "0 auto" }} className={`scroll-reveal-text ${textClassName}`}>{splitText}</p>
//         </h2>
//     );
// };

// export default ScrollReveal;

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
    addMargin,
    textMargin,
    textStyle
}) => {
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
            { opacity: baseOpacity, willChange: "opacity" },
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
            ref={containerRef}
            className={`scroll-reveal ${containerClassName}`}
            style={{
                ...textStyle,
                margin: addMargin ? addMargin : "inherit",
            }}
        >
            <div
                className={`scroll-reveal-text ${textClassName}`}
                style={textMargin ? { margin: textMargin } : {}}
            >
                {content}
            </div>
        </div>
    );
};

export default ScrollReveal;