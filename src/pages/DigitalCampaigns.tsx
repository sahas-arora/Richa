// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
// import richa_cutout_dc from "../assets/images/campaigns/richa_cutout_dc.jpg";
// import "../sass/main.scss";
// import { useOverlayScroll } from "../hooks/useOverlayScroll";

// import instaImage_1 from "../assets/images/campaigns/instaReels/dc_instaReel-1.png"
// import instaImage_2 from "../assets/images/campaigns/instaReels/dc_instaReel-2.png"
// import instaImage_3 from "../assets/images/campaigns/instaReels/dc_instaReel-3.png"
// import instaImage_4 from "../assets/images/campaigns/instaReels/dc_instaReel-4.png"

// import process_img_1 from "../assets/images/campaigns/process_1.png"
// import process_img_2 from "../assets/images/campaigns/process_2.png"
// import process_img_3 from "../assets/images/campaigns/process_3.png"
// import process_img_4 from "../assets/images/campaigns/process_4.png"
// import process_img_5 from "../assets/images/campaigns/process_5.png"

// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// // import { ScrollSmoother } from "gsap/ScrollSmoother";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(useGSAP);
// gsap.registerPlugin(ScrollTrigger);
// gsap.registerPlugin(gsap.plugins.physicsProps);

// // ScrollSmoother.create({
// //     smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
// //     effects: true, // looks for data-speed and data-lag attributes on elements
// //     smoothTouch: 0.1, // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
// // });


// const imagesMap: Record<string, { default: string }> = import.meta.glob(
//     "../assets/images/campaigns/DC_*.png",
//     { eager: true }
// );
// const images = Object.values(imagesMap).map((mod) => mod.default);



// const imagesProcess = [
//     process_img_2,
//     process_img_1,
//     process_img_4,
//     process_img_3,
//     process_img_5
// ];

// const instaImages = [
//     instaImage_1,
//     instaImage_2,
//     instaImage_3,
//     instaImage_4,
// ]

// const steps = [
//     "Consultative Session",
//     "Conceptualisation of campaign",
//     "Shoot - photo and video undertaken by Richa",
//     "Editing, Recording & Reviewing",
//     "Publishing",
// ];

// export const DigitalCampaigns = () => {
//     const containerRef = useRef<HTMLDivElement>(null);
//     const [scrollPosition, setScrollPosition] = useState(0);
//     // const { scrollYProgress } = useScroll({
//     //     target: containerRef,
//     //     offset: ["start start", "end end"]
//     // });

//     const imageRef = useRef(null);
//     const { scrollYProgress } = useScroll();
//     const introContainer = useRef();

//     // Map the vertical scroll progress (0 to 1) to a horizontal translation range
//     const translateX = useTransform(scrollYProgress, [0, 1], ["0%", "100vw"]);
//     // Movement configs - Adjusted for "move away" effect
//     const imagesData = useMemo(() => [
//         { src: images[0], xStart: 70, xEnd: 150, yStart: 40, yEnd: -100 }, // Image 1
//         { src: images[1], xStart: 50, xEnd: -120, yStart: 40, yEnd: -150 }, // Image 2
//         { src: images[2], xStart: 50, xEnd: 100, yStart: 30, yEnd: 120 },   // Image 3
//         { src: images[3], xStart: 35, xEnd: -100, yStart: 35, yEnd: 100 }, // Image 4
//         { src: images[4], xStart: 35, xEnd: 120, yStart: 20, yEnd: 80 },   // Image 5
//     ], []);

//     const xMovements = imagesData.map((img) =>
//         useTransform(scrollYProgress, [0, 1], [`${img.xStart}%`, `${img.xEnd}%`])
//     );

//     const yMovements = imagesData.map((img) =>
//         useTransform(scrollYProgress, [0, 1], [`${img.yStart}%`, `${img.yEnd}%`])
//     );

//     const overlayHeight = useOverlayScroll();

//     const renderInstaImages = useMemo(() => {
//         return instaImages.map((img, i) => (
//             <img key={i} src={img} className="dc-insta-image" />
//         ));
//     }, []);


//     useEffect(() => {

//         const recordValue = () => {
//             setScrollPosition(window.scrollY);
//         }

//         window.addEventListener("scroll", recordValue);

//         return () => window.removeEventListener('scroll', recordValue);
//     }, []);


//     return (
//         <div ref={containerRef} className="campaigns-container">
//             <section>
//                 <div ref={introContainer} className="campaigns-container-imageHeading-container">
//                     <h1
//                         className="campaigns-container-imageHeading-container-heading"

//                     >
//                         CAMPAIGNS
//                     </h1>
//                     <AnimatePresence>
//                         {imagesData.map((img, i) => (
//                             <img
//                                 key={i}
//                                 src={img.src}
//                                 alt={`Digital_Campaign_${i}`}

//                                 className={`campaigns-container-imageHeading-container__photo campaigns-container-imageHeading-container__photo--p${i + 1}`}
//                             />
//                         ))}
//                     </AnimatePresence>
//                 </div>
//             </section>

//             <section className="campaigns-container-richa-intro">
//                 <h2 className="campaigns-container-richa-intro-h2">
//                     DIGITAL CAMPAIGNS BY RICHA GOYAL SIKRI
//                 </h2>

//                 <div style={{ position: "relative" }}>
//                     <div className="hero-section">
//                         <img src={richa_cutout_dc} className="campaigns-container-richa-intro-img" />

//                         <p className="campaigns-container-richa-intro-p">
//                             Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen and a deep-rooted passion for the gem and jewellery industry. Armed with a Bachelor’s degree in Commerce, an MBA, and specialized training from the Gemological Institute of America (GIA), she combines business strategy with captivating storytelling to craft impactful digital campaigns.
//                         </p>
//                     </div>
//                     <div
//                         className="hero-overlay"
//                         style={{ height: `${overlayHeight}%` }}
//                     />
//                 </div>
//             </section>

//             <div className="dc-insta-row-1">
//                 {
//                     renderInstaImages
//                 }
//             </div>

//             <section className="process-container">
//                 <h2>RICHA'S PROCESS INCLUDES<br />SIX STEPS:</h2>
//                 <div className="process-text">
//                     <ul className="process-steps">
//                         {steps.map((step, index) => (
//                             <li key={index}>{index + 1}. {step}</li>
//                         ))}
//                     </ul>
//                     <div className="contact-now">Let's Talk</div>
//                 </div>

//                 {imagesProcess.map((src, idx) => (
//                     <motion.img
//                         ref={imageRef}
//                         translate={"yes"}
//                         style={{
//                             position: "absolute"
//                         }}
//                         src={src} className={`process-image process-image-${idx + 1}`} alt={`Process Step ${idx + 1}`} />
//                 ))}
//             </section>

//             <div className="dc-insta-row-2">
//                 {
//                     renderInstaImages
//                 }
//             </div>
//         </div>
//     );
// };
