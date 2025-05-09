import { useEffect, useRef, useState } from "react";
import richa_cutout_dc from "../../assets/images/campaigns/richa_campaings_cutout.png";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import campaigns_intro from "../../assets/images/campaigns/campaigns_intro_updated.png"



export const RichaIntro = () => {
  const [isInView, setIsInView] = useState(false);
  const [transformY, setTransformY] = useState(0);
  const paraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting); // Update if element is in view
        });
      },
      {
        threshold: 0.5, // Trigger when 1% of the element is in view
      }
    );

    if (paraRef.current) {
      observer.observe(paraRef.current as Element);
    }

    // Cleanup observer on component unmount
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isInView && paraRef.current) {
        const boxPosition = paraRef.current.getBoundingClientRect();
        const scrollPosition = window.scrollY;

        const diff = scrollPosition - boxPosition.top;

        if (diff > 0) {
          setTransformY(diff);
        }
        if (diff > 700) {
          // remove overlay if all text is visible
          paraRef.current.style.visibility = "hidden";
        } else {
          paraRef.current.style.visibility = "visible";
        }
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", onScroll);

    // Cleanup scroll event listener on component unmount
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isInView]);

  return (
    <div className="campaigns-intro">
      <AnimatedContent className="campaigns-intro--image"
        config={
          {
            tension: 40,
            friction: 25
          }
        }
      >
        <img style={{ width: "100vw", height: "100vh", padding: "0 2rem 0 2rem" }} src={campaigns_intro} />

      </AnimatedContent>
    </div>
  );
};
