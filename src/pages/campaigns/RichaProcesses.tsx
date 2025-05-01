import React, { useEffect, useRef, useState } from "react";
import process_img_1 from "../../assets/images/campaigns/processes/process_1.png"
import process_img_2 from "../../assets/images/campaigns/processes/process_2.png"
import process_img_3 from "../../assets/images/campaigns/processes/process_3.png"
import process_img_4 from "../../assets/images/campaigns/processes/process_4.png"
import process_img_5 from "../../assets/images/campaigns/processes/process_5.png"

const steps = [
    "Consultative Session",
    "Conceptualisation of campaign",
    "Shoot - photo and video undertaken by Richa",
    "Editing, Recording & Reviewing",
    "Publishing",
];

const imagesProcess = [
    process_img_2,
    process_img_1,
    process_img_4,
    process_img_3,
    process_img_5
];

export const RichaProcesses = () => {
    const [virtualScrollY, setVirtualScrollY] = useState(0);
    const processContainerRef = useRef(null);
    const [isUnlocked, setIsUnlocked] = useState(false);
    const unlockAt = 3000;

    useEffect(() => {
        const handleWheel = (e) => {
            if (!isUnlocked) {
                e.preventDefault(); // prevent actual scroll
                setVirtualScrollY((prev) => {
                    const next = Math.min(prev + e.deltaY, unlockAt);
                    if (next >= unlockAt) {
                        setIsUnlocked(true);
                        processContainerRef.current.style.position = "";
                    }
                    return next;
                });
            }
        };

        if (!isUnlocked) {
            processContainerRef.current.style.position = "fixed";
            window.addEventListener("wheel", handleWheel, { passive: false });
        }

        return () => {
            window.removeEventListener("wheel", handleWheel);
            processContainerRef.current.style.position = "";
        };
    }, [isUnlocked, unlockAt]);



    useEffect(() => {
        const handleWheel = (e) => {
            if (!isUnlocked) {
                e.preventDefault(); // prevent actual scroll
                setVirtualScrollY((prev) => {
                    const next = Math.min(prev + e.deltaY, unlockAt);
                    if (next >= unlockAt) {
                        setIsUnlocked(true);
                        processContainerRef.current.style.position = "";
                    }
                    return next;
                });
            }
        };

        if (!isUnlocked) {
            processContainerRef.current.style.position = "fixed";
            window.addEventListener("wheel", handleWheel, { passive: false });
        }

        return () => {
            window.removeEventListener("wheel", handleWheel);
            processContainerRef.current.style.position = "";
        };
    }, [isUnlocked, unlockAt]);
    console.log("Virtual ! ", virtualScrollY);

    useEffect(() => {
        // const vs = virtualScrollY;

        // console.log("VS !! ", vs);
        // img 1
        // const el1 = document.getElementById("process-container-image-1");

        // if (el1) {
        //     if (vs > 0) {
        //         el1.style.transform = `translateX(${-vs}px)`; // move it 100px to the right
        //     }
        // }

        // // img 2
        // const el2 = document.getElementById("process-container-image-2");
        // if (el2) {
        //   if (vs > 0) {
        //     el2.style.transform = `translateY(${vs}px)`;
        //   }
        // }

        // // // img 3
        // const el3 = document.getElementById("process-container-image-3");
        // if (el3) {
        //   if (vs > 0) {
        //     el3.style.transform = `translateY(${-vs}px)`;
        //   }
        // }
        // // // img 4
        // const el4 = document.getElementById("process-container-image-4");
        // if (el4) {
        //   if (vs > 0) {
        //     el4.style.transform = `translateX(${-vs}px)`;
        //   }
        // }
        // // // img 5
        // const el5 = document.getElementById("process-container-image-5");
        // if (el5) {
        //   if (vs > 0) {
        //     el5.style.transform = `translate(${-vs}px, ${-vs}px)`;
        //   }
        // }
    }, [virtualScrollY]);


    return (
        <div ref={processContainerRef} className="process-container">
            <h2>RICHA'S PROCESS INCLUDES<br />SIX STEPS:</h2>
            <div className="process-text">
                <ul className="process-steps">
                    {steps.map((step, index) => (
                        <li key={index}>{index + 1}. {step}</li>
                    ))}
                </ul>
                <div className="contact-now">Let's Talk</div>
            </div>

            {imagesProcess.map((src, idx) => (
                <img
                    key={idx}
                    src={src}
                    id={`process-container-image-${idx + 1}`}
                    className={`process-image process-image-${idx + 1}`}
                    alt={`Process Step ${idx + 1}`}
                />
            ))}
        </div>
    )
}