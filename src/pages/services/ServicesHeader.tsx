import AnimatedContent from "../../components/AnimatedContent";
import Cluster from "../../components/Cluster";
import service_reveal_img from "../../assets/images/services/service_reveal.png";


const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/serviceIntro/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const ServicesHeader = () => {

  return (
    <div className="campaigns-header">
      <div style={{ height: "5vh" }} />

      <Cluster
        images={images}
        width="80vw"
        height="100vh"
        lockOffset="0vh"
        heading="SERVICES"
        revealTop="40%"
        revealBottom="0"
        revealStyle={{
          top: "10%"
        }}
        headingContainerStyle={{
          top: "55%",
          left: "50%",
          transform: "translate(-50%, -50%)"
        }}
        headingStyle={{
          fontSize: "7rem"
        }}
        imageStyles={[
          {
            left: "-5%",
            width: "30vw"
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1,

          },
          {
            bottom: '10%',
            left: '30%',
            zIndex: 3,
            width: "30vw"
            // height: '0vh'

          },
          {
            left: '45%',
            top: '15%',
            zIndex: 4,
            opacity: 1
            // width: "12.5vw"

          },
          {
            right: '0%',
            top: '20%',
            zIndex: 2,
            width: "30vw"
            // height: '10vh'

          },
        ]}


        revealContent={
          <AnimatedContent className="campaigns-intro--image"
            config={
              {
                tension: 40,
                friction: 25
              }
            }
          >
            <img style={{ height: "100vh", width: "100vw", objectFit: "contain", padding: "2rem 0" }} src={service_reveal_img} />

          </AnimatedContent>
        }
      />
      <div style={{ height: "5vh" }} />

    </div>
  );
};
