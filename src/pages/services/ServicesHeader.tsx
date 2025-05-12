import AnimatedContent from "../../components/AnimatedContent";
import Cluster from "../../components/Cluster";
import service_reveal_img from "../../assets/images/services/services_reveal_banner.png";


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
        revealTop="15%"
        revealBottom="0"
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
          marginTop: "30vh"

        }}

        revealContent={
          <AnimatedContent className="campaigns-intro--image"
            config={
              {
                tension: 40,
                friction: 25
              }
            }
          >
            <img style={{ width: "100vw", height: "90vh", padding: "0 10rem", objectFit: "contain" }} src={service_reveal_img} />

          </AnimatedContent>
        }
      />
    </div>
  );
};
