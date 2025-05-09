import Cluster from "../../components/Cluster";
import GradientText from "../../components/GradientText";
import { HoveredButton } from "../../components/HoveredButton";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/processes/*.svg",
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
        images={images}
        height="100vh"
        lockOffset="0vh"
        width="90vw"
        clusterStyle={{
          margin: '0 auto',

        }}
        revealLeft="50%"
        revealTop="30%"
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
        revealContent={
          <div style={{ alignItems: "center", textAlign: "center" }}>
            <GradientText
              animationSpeed={2}
              className="profile--researchTitle"
            >
              RICHA'S PROCESS
              <br />
              INCLUDES SIX STEPS:
            </GradientText>
            <div className="process-text">
              <ul className="process-steps">
                {steps.map((step, index) => (
                  <li key={index}>
                    {index + 1}. {step}
                  </li>
                ))}
                <div style={{ width: "100%", margin: "2rem auto", display: "flex", justifyContent: "center" }}>
                  <HoveredButton
                    text="Let's Talk"
                    borderWidth="8vw"
                    borderHeight="4vh"
                    customStyle={{ textAlign: "center", alignSelf: "center", fontSize: "1.5rem", color: "#C9B083", width: "100%", margin: "0 auto" }}
                    textStyle={{ fontSize: "1.5rem", color: "#C9B083", }}
                  />
                </div>
              </ul>
            </div>
          </div>
        }
      />
    </div>
  );
};
