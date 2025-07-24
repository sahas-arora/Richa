// import { useState, useEffect, useRef, ReactNode } from 'react';
// import ScrollReveal from './ScrollReveal';
// import GradientText from './GradientText';

// const ScrollTextToImage = ({ text, image, heading }: { text: string | ReactNode; image: string; heading?: string | ReactNode; }) => {
//     const [isTextStuck, setIsTextStuck] = useState(true);
//     const textRef = useRef(null);
//     const imageRef = useRef(null);

//     useEffect(() => {
//         const handleScroll = () => {
//             if (!textRef.current || !imageRef.current) return;

//             const imageRect = imageRef.current.getBoundingClientRect();

//             // Calculate positions relative to viewport
//             const viewportCenter = window.innerHeight / 2;
//             const imageCenter = imageRect.top + (imageRect.height / 2);

//             // Text should stick when its bottom passes viewport center
//             // AND when we haven't yet reached the image center
//             // setIsTextStuck(imageCenter >= viewportCenter);
//         };

//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     return (
//         <div
//             ref={imageRef}
//             style={{
//                 backgroundImage: `url(${image})`,
//             }}
//             className="scroll-container">
//             <p style={{
//                 filter: "unset"
//             }}
//                 ref={textRef}
//                 className={isTextStuck ? 'stuck' : 'text-content'}>
//                 <GradientText
//                     style={{
//                         lineHeight: 1.2,
//                     }}
//                     textAlign="center"
//                     animationSpeed={2}
//                     className="profile--richaEnthusiast"
//                 >
//                     {heading}
//                 </GradientText>
//                 <ScrollReveal blurStrength={0} textStyle={{ textAlign: "justify" }}>
//                     {text}
//                 </ScrollReveal>
//             </p>
//         </div>
//     );
// };

// export default ScrollTextToImage;
