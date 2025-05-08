import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Cluster from "../../components/Cluster";
import { BookIntro } from "./BookIntro";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../../assets/images/book/book_*.png",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const BookHeader = () => {
    const containerRef = useRef(null);
    // const [isUnlocked, setIsUnlocked] = useState(false);
    // const unlockAt = 600;
    // const [virtualScrollY, setVirtualScrollY] = useState(0);


    // useEffect(() => {
    //     const handleWheel = (e) => {
    //         if (!isUnlocked) {
    //             e.preventDefault(); // prevent actual scroll
    //             setVirtualScrollY((prev) => {
    //                 const next = Math.min(prev + e.deltaY, unlockAt);
    //                 if (next >= unlockAt) {
    //                     setIsUnlocked(true);
    //                     containerRef.current.style.position = "";
    //                 }
    //                 return next;
    //             });
    //         }
    //     };

    //     if (!isUnlocked) {
    //         containerRef.current.style.position = "fixed";
    //         window.addEventListener("wheel", handleWheel, { passive: false });
    //     }

    //     return () => {
    //         window.removeEventListener("wheel", handleWheel);
    //         containerRef.current.style.position = "";
    //     };
    // }, [isUnlocked, unlockAt]);


    // useEffect(() => {
    //     const vs = virtualScrollY;
    //     // img 1
    //     const el1 = document.getElementById("container-header-img-1");
    //     if (el1) {
    //         if (vs > 0) {
    //             el1.style.transform = `translateX(${vs}px)`; // move it 100px to the right
    //         }
    //     }

    //     // img 2
    //     const el2 = document.getElementById("container-header-img-2");
    //     if (el2) {
    //         if (vs > 0) {
    //             el2.style.transform = `translateY(${vs}px)`;
    //         }
    //     }

    //     // // img 3
    //     const el3 = document.getElementById("container-header-img-3");
    //     if (el3) {
    //         if (vs > 0) {
    //             el3.style.transform = `translateY(${-vs}px)`;
    //         }
    //     }
    //     // // img 4
    //     const el4 = document.getElementById("container-header-img-4");
    //     if (el4) {
    //         if (vs > 0) {
    //             el4.style.transform = `translateX(${-vs}px)`;
    //         }
    //     }
    //     // // img 5
    //     const el5 = document.getElementById("container-header-img-5");
    //     if (el5) {
    //         if (vs > 0) {
    //             el5.style.transform = `translate(${-vs}px, ${-vs}px)`;
    //         }
    //     }
    // }, [virtualScrollY]);

    return (
        <motion.div
            className="campaigns-header" ref={containerRef}>
            <div className="campaigns-header-imageHeading-container">
                <h1 className="campaigns-header-imageHeading-container-heading">
                    THE BOOK
                </h1>
                <Cluster
                    images={images}
                    height={"80vh"}
                    lockOffset="10vh"
                    revealContent={<BookIntro />}
                />
                {/* {images.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        alt={`Digital_Campaign_${i}`}
                        id={`container-header-img-${i + 1}`}
                        className={`campaigns-header-imageHeading-container__photo campaigns-header-imageHeading-container__photo--p${i + 1}`}
                    />
                ))} */}
            </div>
        </motion.div>
    )
}