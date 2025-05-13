import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/gallery/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Gallery = () => {
  const imageRefs = useRef<HTMLDivElement[]>([]);
  const thumbnailRefs = useRef<HTMLDivElement[]>([]);
  const [activeThumbnail, setActiveThumbnail] = useState<HTMLDivElement | null>(null);
  const minimapRef = useRef<HTMLDivElement>(null);
  const gallerymapRef = useRef<HTMLDivElement>(null);

  const animateThumbnail = useCallback(
    (thumbnail: HTMLDivElement | null, isActive: boolean) => {
      if (!thumbnail) return;
      gsap.to(thumbnail, {
        borderColor: isActive ? "#fff" : "transparent",
        opacity: isActive ? 1 : 0.5,
        scale: isActive ? 1.2 : 1,
        zIndex: isActive ? 10000 : 1,
        duration: 0.3,
        ease: "power1.out",
        borderWidth: isActive ? "2px" : "1px",
        borderStyle: "solid",
        height: "100%",
      });
    },
    []
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const gallerymap = gallerymapRef.current;
    const minimap = minimapRef.current;

    if (gallerymap && minimap) {
      const preview = minimap.querySelector(".preview") as HTMLDivElement;
      const galleryHeight = gallerymap.scrollHeight;
      const viewportHeight = window.innerHeight;
      const scrollableHeight = galleryHeight - viewportHeight;
      const previewHeight = preview.scrollHeight;
      const previewVisibleHeight = minimap.clientHeight;
      const previewScrollableHeight = previewHeight - previewVisibleHeight;

      // Calculate the ratio between gallery scroll and minimap scroll
      const scrollRatio = previewScrollableHeight / scrollableHeight;

      // Sync the minimap scroll with the gallery scroll
      ScrollTrigger.create({
        trigger: gallerymap,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const previewScrollTop = progress * previewScrollableHeight;
          gsap.to(preview, {
            y: -previewScrollTop,
            duration: 0.4,
            ease: "power3.out",
          });
        },
      });
    }

    imageRefs.current.forEach((imgDiv, i) => {
      const thumbnailDiv = thumbnailRefs.current[i];

      ScrollTrigger.create({
        trigger: imgDiv,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive) {
            if (activeThumbnail && activeThumbnail !== thumbnailDiv) {
              animateThumbnail(activeThumbnail, false);
            }
            animateThumbnail(thumbnailDiv, true);
            setActiveThumbnail(thumbnailDiv);
          } else if (activeThumbnail === thumbnailDiv) {
            animateThumbnail(thumbnailDiv, false);
            setActiveThumbnail(null);
          }
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [activeThumbnail, animateThumbnail]);

  const handleClick = useCallback(
    (index: number) => {
      const target = imageRefs.current[index];
      const thumbnail = thumbnailRefs.current[index];
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
      if (activeThumbnail && activeThumbnail !== thumbnail) {
        animateThumbnail(activeThumbnail, false);
      }
      animateThumbnail(thumbnail, true);
      setActiveThumbnail(thumbnail);
    },
    [activeThumbnail, animateThumbnail]
  );

  return (
    <>
      <div className="gallery">
        <div className="minimap" ref={minimapRef}>
          <div className="preview">
            {images.map((image, index) => (
              <div
                key={`thumb-${index}`}
                className="img-thumbnail"
                style={{ transform: `rotate(${(index % 4) * 5 - 10}deg)` }}
                ref={(el) => {
                  if (el) thumbnailRefs.current[index] = el;
                }}
                onClick={() => handleClick(index)}
              >
                <img src={image} />
              </div>
            ))}
          </div>
        </div>
        <div className="gallerymap" ref={gallerymapRef}>
          <div className="gallery-header">
            <h1 className="gallery-heading">GALLERY</h1>
            <h2 className="gallery-subheading">
              From museum rarities to modern marvels —
            </h2>
            <h3 className="gallery-sub-subheading">
              explore Richa's lens on the world of jewellery.
            </h3>
          </div>
          <div className="images">
            {images.map((image, index) => (
              <div
                key={`img-${index}`}
                className="img"
                ref={(el) => {
                  if (el) imageRefs.current[index] = el;
                }}
              >
                <img
                  src={image}
                  style={{
                    height: "702px",
                    flex: 1,
                    width: "50%",
                    objectFit: "contain",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
