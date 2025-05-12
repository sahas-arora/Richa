import Cluster from "../../components/Cluster";
import { HoveredButton } from "../../components/HoveredButton";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/processes/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const steps = [
  "Consultative Session",
  "Conceptualisation of campaign",
  "Shoot - photo and video undertaken by Richa",
  "Editing, Recording & Reviewing",
  "Publishing",
];

export const RichaProcesses = () => {
  return (
    <div className="process-container">
      <Cluster
        clusterStyle={{
        }}
        revealStyle={{
          transform: "translate(-50%, -50%)"
        }}
        images={images}
        revealTop="70%"
        width="80vw"
        height="80vh"
        imageStyles={[
          {
            left: '0%',
            top: '50%',
            zIndex: 2,
            width: '35vw',
          },
          {
            top: '10%',
            left: '15%',
            zIndex: 1,
            width: '30.5vw',
          },
          {
            bottom: '-20%',
            left: '35%',
            zIndex: 3,
            width: '27.5vw'
          },
          {
            left: '45%',
            top: '20.5%',
            zIndex: 5,
            width: "12vw"
          },
          {
            height: '50%',
            right: ' 0%',
            top: '45%',
            zIndex: 1,
            width: '40vw',
          },
        ]}
        heading="Richa's process includes six steps"
        headingContainerStyle={{
          fontSize: "2rem",
          top: "45%",
          left: "77.5%",
          width: "30%",
          lineHeight: "3rem",
          textAlign: "center",
        }}
        headingStyle={{
          fontSize: "3rem",
          letterSpacing: "0.1rem",
          textAlign: "center",
          fontFamily: "inter"
        }}
        revealContent={
          <div style={{ alignItems: "center", textAlign: "center", minHeight: "55vh", maxWidth: "65vw" }}>
            <div className="process-text">
              <ul className="process-steps">
                {steps.map((step, index) => (
                  <li key={index}>
                    {index + 1}. {step}
                  </li>
                ))}
              </ul>
              <div style={{ width: "100%", margin: "0 auto", display: "flex", justifyContent: "center" }}>
                <HoveredButton
                  text="LET'S TALK"
                  borderWidth="14rem"
                  borderHeight="3rem"
                  customStyle={{ backgroundColor: "transparent", fontSize: "1.2rem", color: "#C9B083" }}
                  textStyle={{ fontSize: "1.2rem", color: "#C9B083" }}
                  buttonStyle={{
                    marginTop: "2rem"
                  }}
                />

              </div>
            </div>
          </div>
        }
      />
      {/* <Cluster
        images={images}
        height="100vh"
        lockOffset="0vh"
        width="90vw"
        clusterStyle={{
          margin: '0 auto',
          padding: "10rem 0",
        }}
        revealLeft="50%"
        revealTop="50%"
        animationDuration={600}
        imageStyles={[
          {
            left: '0%',
            top: '20%',
            zIndex: 2,
            width: '40vw',
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1,
            width: '36.5vw',
          },
          {
            bottom: '0',
            left: '30%',
            zIndex: 3,
            width: '37.5vw'
          },
          {
            left: '45%',
            top: '7.5%',
            zIndex: 5,
            width: "12vw"
          },
          {
            height: '50%',
            right: ' 0%',
            top: '40%',
            zIndex: 1,
            width: '40vw',
          },
        ]}
        heading="Richa's process includes six steps"
        headingDelay={50}
        changeHeadingFont={true}
        headingAnimationSpeed={500}
        headingContainerStyle={{
          fontSize: "2rem",
          top: "40%",
          left: "77.5%",
          width: "30%",
          lineHeight: "3rem",
          textAlign: "center",
        }}
        headingStyle={{
          fontSize: "3rem",
          letterSpacing: "0.1rem",
          textAlign: "center",
          fontFamily: "inter"
        }}
        revealContent={
          <div style={{ alignItems: "center", textAlign: "center", minHeight: "55vh", maxWidth: "65vw" }}>
            <div className="process-text">
              <ul className="process-steps">
                {steps.map((step, index) => (
                  <li key={index}>
                    {index + 1}. {step}
                  </li>
                ))}
              </ul>
              <div style={{ width: "100%", margin: "0 auto", display: "flex", justifyContent: "center" }}>
                <HoveredButton
                  text="LET'S TALK"
                  borderWidth="14rem"
                  borderHeight="3rem"
                  customStyle={{ backgroundColor: "transparent", fontSize: "1.2rem", color: "#C9B083" }}
                  textStyle={{ fontSize: "1.2rem", color: "#C9B083" }}
                  buttonStyle={{
                    marginTop: "2rem"
                  }}
                />

              </div>
            </div>
          </div>
        }
      /> */}
    </div>
  );
};
