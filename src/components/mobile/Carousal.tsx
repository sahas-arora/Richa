import { useEffect, useRef } from "react";

type ImageCarouselProps = {
    images: string[];
};

const ImageCarousel = ({ images }: ImageCarouselProps) => {
    const containerRef = useRef<HTMLDivElement>(null);

    // Tripled array: [img1, img2, img3, img1, img2, img3, img1, img2, img3]
    const loopedImages = [...images, ...images, ...images];

    const centerIndex = images.length; // start from the 2nd set

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const slide = container.querySelectorAll(".carousel-slide")[centerIndex];
        const containerWidth = container.offsetWidth;
        const slideWidth = (slide as HTMLElement).offsetWidth;
        container.scrollLeft = (slide as HTMLElement).offsetLeft - (containerWidth - slideWidth) / 2;
    }, [centerIndex]);

    const handleScroll = () => {
        const container = containerRef.current;
        if (!container) return;

        const scrollLeft = container.scrollLeft;
        const slides = container.querySelectorAll(".carousel-slide");
        const slideWidth = (slides[0] as HTMLElement).offsetWidth + 16; // 16px = approximate gap

        const totalSlides = loopedImages.length;
        const totalWidth = slideWidth * totalSlides;

        const centerOffset = slideWidth * images.length;

        // Scroll reset logic (true loop)
        if (scrollLeft <= slideWidth) {
            container.scrollLeft = scrollLeft + centerOffset;
        } else if (scrollLeft >= totalWidth - centerOffset - slideWidth) {
            container.scrollLeft = scrollLeft - centerOffset;
        }
    };

    return (
        <div className="carousel" ref={containerRef} onScroll={handleScroll}>
            {loopedImages.map((src, i) => (
                <div className="carousel-slide" key={i}>
                    <img src={src} alt={`slide-${i}`} />
                </div>
            ))}
        </div>
    );
};

export default ImageCarousel;
