import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/gallery/gallery_*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Gallery = () => {
  const imageRefs = useRef<HTMLDivElement[]>([]);
  const thumbnailRefs = useRef<HTMLDivElement[]>([]);
  const [activeThumbnail, setActiveThumbnail] = useState<HTMLDivElement | null>(
    null
  );
  const minimapRef = useRef<HTMLDivElement>(null);
  const gallerymapRef = useRef<HTMLDivElement>(null);

  const animateThumbnail = useCallback(
    (thumbnail: HTMLDivElement | null, isActive: boolean) => {
      if (!thumbnail) return;
      gsap.to(thumbnail, {
        borderColor: isActive ? "#fff" : "transparent", // Use transparent instead of red
        opacity: isActive ? 1 : 0.5,
        scale: isActive ? 1.3 : 1,
        zIndex: isActive ? 10000 : 1,
        duration: 0.3,
        ease: "power1.out",
        borderWidth: isActive ? "2px" : "1px", // Control border separately
        borderStyle: "solid",
      });
    },
    []
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const gallerymap = gallerymapRef.current;
    const minimap = minimapRef.current;

    if (gallerymap && minimap) {
      const galleryHeight = gallerymap.scrollHeight - gallerymap.clientHeight;
      const minimapHeight = minimap.scrollHeight - minimap.clientHeight;

      ScrollTrigger.create({
        trigger: gallerymap,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const progress = self.progress;
          minimap.scrollTo({
            top: progress * minimapHeight,
            behavior: "auto",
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
          console.log("scroll toggle?");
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

  //   const getRandomLeft = () => {
  //     const values = [-15, -7.5, 0, 7.5, 15];
  //     return values[Math.floor(Math.random() * values.length)] + "px";
  //   };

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
              Jounalist, Gemoloigist, Author, Digital Storyteller
            </h2>
            <h3 className="gallery-sub-subheading">
              Specializig in Gemstones, Diamonds, Vintage and Contenporary
              Jewellery
            </h3>
          </div>
          <div className="images">
            {images.map((image, index) => (
              <div
                key={`img-${index}`}
                className="img"
                // style={{ backgroundImage: `url(${image})`, objectFit: "contain", objectPosition: "center", backgroundRepeat: "no-repeat", width: "100%" }}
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
                    scale: 0.8,
                  }}
                />
                {/* {images[index + 1] && (
                  <img
                    src={images[index + 1]}
                    style={{
                      height: "702px",
                      flex: 1,
                      width: "50%",
                      objectFit: "contain",
                      scale: 0.8
                      // opacity: 0.5, // Optional visual tweak
                      // position: "absolute", // If overlaying
                      // top: 0,
                      // left: 0,
                    }}
                    className="next-image-preview"
                    alt="next"
                  />
                )} */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
