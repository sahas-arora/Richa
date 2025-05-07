import { useEffect, useRef, useState } from "react";
import book_intro from "../../assets/images/book/intro/book_intro.png";
import richa_cutout_dc from "../../assets/images/campaigns/richa_cutout.png";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import book_intro_updated from "../../assets/images/book/intro/book_intro_updated.png"

export const BookIntro = () => {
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
    <div className="book-intro">
      <GradientText
        animationSpeed={2}
      >
        NO STONE UNTURNED:
      </GradientText>
      <GradientText
        animationSpeed={2}
      >
        THE HUNT FOR AFRICAN GEMS
      </GradientText>

      <AnimatedContent className="book-intro--image"
        config={
          {
            tension: 40,
            friction: 25
          }
        }
      >
        <img style={{ pading: "0", width: "100vw", }} src={book_intro_updated} />
        <div className="book-intro--image--subimage">
          <AnimatedContent config={{
            tension: 40,
            friction: 25
          }}
            delay={500}
          >
            <img src={richa_cutout_dc} />
          </AnimatedContent>
        </div>
      </AnimatedContent>

      {/* <div style={{ display: "flex" }} className="book-intro--p"> */}
      {/* <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={0}
        blurStrength={4}
        textClassName="book-intro--p"
      // addMargin={"50px 0 120px 0"}
      >
        Richa Goyal Sikri is a digital storyteller with a sharp marketing
        acumen and a deep-rooted passion for the gem and jewellery industry.
        Armed with a Bachelor's degree in Commerce, an MBA, and specialized
        training from the Gemological Institute of America (GIA), she combines
        business strategy with captivating storytelling to craft impactful
        digital campaigns.
      </ScrollReveal> */}
      <div className="book-intro-image-container" />
      {/* </div> */}
    </div>
  );
};
