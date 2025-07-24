import '../sass/pages/sticky.scss';
import GradientText from './GradientText';
import ScrollReveal from './ScrollReveal';



// const Sticky = ({ text, image, heading, imageOffset = 10, textOffset = 10 }: { text: string | ReactNode; image: string; heading?: string | ReactNode; imageOffset?: number; textOffset?: number }) => {
//     const contRef = useRef(null);
//     const textRef = useRef(null);

//     useEffect(() => {
//         if (!contRef.current || !textRef.current) return;

//         const textRect = textRef.current.getBoundingClientRect();
//         const contRect = contRef.current.getBoundingClientRect();

//         const remainingSpce = contRect.height - textRect.height;

//         textRef.current.style.transform = `translate(0, -${textOffset}vh)`;
//         // contRef.current.style.marginTop = `${imageOffset}vh`;
//         // contRef.current.style.paddingBottom = `calc(max(${remainingSpce / 2}px - ${textOffset}vh,  ${textOffset}vh - ${remainingSpce / 2}px))`;
//         contRef.current.style.paddingBottom = `calc(${remainingSpce / 2}px - ${textOffset}vh)`;



//     }, [imageOffset, textOffset]);

//     return (
//         <div style={{ marginTop: `${imageOffset + 5}vh` }}>
//             <div className='sticky-cont' ref={contRef} style={{
//                 backgroundImage: `url(${image})`,
//             }}>
//                 <div className='sticky-item' ref={textRef}>
//                     <GradientText
//                         style={{
//                             lineHeight: 1.2,
//                         }}
//                         textAlign="center"
//                         className="profile--richaEnthusiast"
//                     >
//                         {heading}
//                     </GradientText>
//                     <ScrollReveal blurStrength={0} textStyle={{ textAlign: "justify" }}>
//                         {text}
//                     </ScrollReveal>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Sticky;

import { ReactNode, useEffect, useRef } from 'react';

const Sticky = ({ imageHeight = '80vh', text, heading, image }: { imageHeight?: string; text: string | ReactNode; heading?: string | ReactNode; image: string }) => {
    const contRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!contRef.current || !textRef.current) return;

        const textHeight = textRef.current.offsetHeight;

        contRef.current.style.height = `calc(${imageHeight} + ${textHeight}px)`;
        contRef.current.style.paddingBottom = `calc((${imageHeight} - ${textHeight}px)/2)`;
    }, []);

    return (
        <div className="sticky-cont" ref={contRef}>
            <div className="sticky-text" ref={textRef}>
                <GradientText
                    style={{
                        lineHeight: 1.2,
                    }}
                    textAlign="center"
                    className="profile--richaEnthusiast"
                >
                    {heading}
                </GradientText>
                <ScrollReveal blurStrength={0} textStyle={{ textAlign: "justify" }}>
                    {text}
                </ScrollReveal>
            </div>
            <img
                className="sticky-img"
                src={image}
                style={{ height: imageHeight }}
            />
        </div>
    );
};

export default Sticky;