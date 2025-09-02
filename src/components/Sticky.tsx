import useWindowDimensions from '../hooks/useWindowDimensions';
import '../sass/pages/sticky.scss';
import GradientText from './GradientText';
import ScrollReveal from './ScrollReveal';

import { ReactNode, useEffect, useRef } from 'react';

const Sticky = ({ imageHeight = '80vh', text, heading, image, reducePadding = false, paddingDenominator = 2, top }: { imageHeight?: string; text: string | ReactNode; heading?: string | ReactNode; image: string; reducePadding?: boolean; paddingDenominator?: number; top?: React.CSSProperties["top"] }) => {
    const contRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const { width } = useWindowDimensions();

    useEffect(() => {
        if (!contRef.current || !textRef.current) return;

        const textHeight = textRef.current.offsetHeight;

        contRef.current.style.height = `calc(${imageHeight} + ${textHeight}px)`;
        contRef.current.style.paddingBottom = reducePadding ? `calc((${imageHeight} - ${textHeight}px)/${paddingDenominator})` : `calc((${imageHeight} - ${textHeight}px)/1.8)`;
    }, [imageHeight, paddingDenominator, reducePadding]);

    return (
        <div className="sticky-cont" ref={contRef}>
            <div className="sticky-text" style={{
                top: top ? top : "20%"
            }} ref={textRef}>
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
                style={{
                    height: imageHeight,
                    objectFit: width > 600 ? "contain" : "cover"
                }}
            />
        </div>
    );
};

export default Sticky;