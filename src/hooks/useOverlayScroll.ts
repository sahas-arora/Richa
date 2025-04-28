import { useEffect, useState } from "react";

export const useOverlayScroll = () => {
    const [overlayHeight, setOverlayHeight] = useState(30); // starting from 30%

    useEffect(() => {
        const handleScroll = () => {
            const hero = document.querySelector('.campaigns-richa--p') as HTMLElement;
            if (!hero) return;

            const rect = hero.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate scroll progress inside hero section
            const progress = Math.min(Math.max(1 - rect.bottom / windowHeight, 0), 1);

            // As user scrolls down, reduce height
            const newHeight = Math.max(30 - 30 * progress, 0); // shrink from 30% to 0%
            setOverlayHeight(newHeight);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return overlayHeight;
};
