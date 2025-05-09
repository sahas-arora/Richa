import { useState } from "react";
import Cluster from "../../components/Cluster";
import { NavServices } from "./NavServices";
import { ServiceContent } from "./ServiceContent";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/serviceIntro/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const ServicesHeader = () => {

  return (
    <div className="campaigns-header">
      <Cluster
        images={images}
        height="100vh"
        width="100vw"
        lockOffset="0vh"
        heading="SERVICES"
        headingContainerStyle={{
          top: "65%",
          left: "57.5%",
          // transform: "translate(-50%, -50%)"
        }}
        headingStyle={{
          fontSize: "7rem"
        }}
        imageStyles={[
          {
            left: '0%',
            top: '45%',
            zIndex: 2,
            width: '35vw',
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1,
            width: '30vw'

          },
          {
            bottom: '0%',
            left: '25%',
            zIndex: 3,
            width: '60vw',
            // height: '0vh'

          },
          {
            left: '39%',
            top: '15%',
            zIndex: 4,
            opacity: 1
            // width: "12.5vw"

          },
          {
            width: '34vw',
            right: '0%',
            top: '20%',
            zIndex: 3,
            // height: '10vh'

          },
        ]}
        revealStyle={{
          marginTop: "10vh"

        }}

        revealContent={
          <>

            <GradientText
              className="services-header-gradient-text"
              animationSpeed={2}
              style={{ margin: "3rem auto", letterSpacing: "0.1rem" }}
            >
              DIGITAL CAMPAIGNS
            </GradientText>
            <GradientText
              className="services-header-gradient-text"
              animationSpeed={2}
              style={{ margin: "3rem auto", letterSpacing: "0.1rem" }}
            >
              ARTICLES
            </GradientText>
            <GradientText
              className="services-header-gradient-text"
              animationSpeed={2}
              style={{ margin: "3rem auto", letterSpacing: "0.1rem" }}
            >
              CREATIVE WRITING
            </GradientText>
            <GradientText
              className="services-header-gradient-text"
              animationSpeed={2}
              style={{ margin: "3rem auto", letterSpacing: "0.1rem" }}
            >
              MASTERCLASSES
            </GradientText>
            <GradientText
              className="services-header-gradient-text"
              animationSpeed={2}
              style={{ margin: "3rem auto", letterSpacing: "0.1rem" }}
            >
              PANELS & SPEAKING ENGAGEMENT
            </GradientText>
          </>
        }
      />
    </div>
  );
};
