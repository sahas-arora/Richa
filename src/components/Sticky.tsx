import { useEffect, useRef } from 'react';
import '../sass/pages/sticky.scss';
import GradientText from './GradientText';
import ScrollReveal from './ScrollReveal';



const Sticky = ({ text, image, heading, imageOffset = 40 }: { text: string | ReactNode; image: string; heading?: string | ReactNode; }) => {
    const parentRef = useRef(null);
    const contRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        if (!contRef.current || !textRef.current || !parentRef.current) return;

        const textRect = textRef.current.getBoundingClientRect();
        // const contRect = contRef.current.getBoundingClientRect();
        const parentRect = parentRef.current.getBoundingClientRect();

        const imageHeight = parentRect.height - textRect.height;

        const remainingSpce = Math.abs(imageHeight.height - textRect.height);

        // console.log('cont height - ', contRect.height)
        // console.log('text height - ', textRect.height)

        // textRef.current.style.marginTop = `-${textOffset}vh`;
        // contRef.current.style.marginTop = `${imageOffset}vh`;
        // contRef.current.style.paddingBottom = `calc(max(${remainingSpce / 2}px - ${textOffset}vh,  ${textOffset}vh - ${remainingSpce / 2}px))`;
        // contRef.current.style.paddingBottom = `calc(${remainingSpce / 2}px - ${textOffset}vh)`;
        parentRef.current.style.paddingBottom = `${remainingSpce / 2}px`;
        // parentRef.current.style.paddingTop = `${textRect.height}px`;



    }, [imageOffset]);

    return (
        <div ref={parentRef} className='sticky-parent'>
            <div className='sticky-item' ref={textRef}>
                <GradientText
                    style={{
                        lineHeight: 1.2,
                    }}
                    textAlign="center"
                    animationSpeed={2}
                    className="profile--richaEnthusiast"
                >
                    {heading}
                </GradientText>
                <ScrollReveal blurStrength={0} textStyle={{ textAlign: "justify" }}>
                    {text}
                </ScrollReveal>
            </div>
            <div className='sticky-cont' ref={contRef} style={{
                backgroundImage: `url(${image})`,
            }}>
            </div>
        </div>
    )
}

export default Sticky;