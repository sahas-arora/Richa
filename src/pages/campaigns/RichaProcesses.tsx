import Cluster from "../../components/Cluster";
import { ContentWithBorder } from "../../components/ContentWithBorder";
import GradientText from "../../components/GradientText";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/processes/process_*.png",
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
      {/* <h2>
        RICHA'S PROCESS INCLUDES
        <br />
        SIX STEPS:
      </h2>
      <div className="process-text">
        <ul className="process-steps">
          {steps.map((step, index) => (
            <li key={index}>
              {index + 1}. {step}
            </li>
          ))}
        </ul>
        <div className="contact-now">Let's Talk</div>
      </div> */}

      <Cluster
        images={images}
        height="60vh"
        lockOffset="20vh"
        width="100%"
        top="0"
        left="50%"
        revealContent={
          <div style={{ alignItems: "center", textAlign: "center" }}>
            <GradientText
              animationSpeed={2}
              className="profile--researchTitle"
            >
              RICHA'S PROCESS INCLUDES
              <br />
              SIX STEPS:
            </GradientText>
            <div className="process-text">
              <ul className="process-steps">
                {steps.map((step, index) => (
                  <li key={index}>
                    {index + 1}. {step}
                  </li>
                ))}
              </ul>
              <div className="contact-now">Let's Talk</div>
            </div>
          </div>
        }
      />
    </div>
  );
};
