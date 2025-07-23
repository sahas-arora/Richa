import AnimatedContent from "../../components/AnimatedContent";
import GradientText from "../../components/GradientText";
import TiltedCard from "../../components/TiltedCard";
import process_1 from "../../assets/images/campaigns/processes/1.png";
import process_2 from "../../assets/images/campaigns/processes/2.png";
import { AnimatePresence, motion } from "framer-motion";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { HoveredButton } from "../../components/HoveredButton";
import { useNavigate } from "react-router-dom";
const steps = [
  "Consultative Session",
  "Conceptualisation of campaign",
  "Shoot - photo and video undertaken by Richa",
  "Editing, Recording & Reviewing",
  "Publishing",
];



export const RichaProcesses = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  return (
    <AnimatedContent
      initialOpacity={0}
      distance={10}
      delay={0}
      direction="vertical"
      reverse={false}
      config={{ tension: 80, friction: 30 }}
      animateOpacity
      scale={1}
      threshold={0.2}
    >
      <GradientText
        animationSpeed={2}
        className="profile--researchTitle"
        style={{ margin: "3rem auto 3rem auto" }}
      >
        RICHA'S PROCESS <br />
        INCLUDES SIX STEPS:
      </GradientText>


      <div className="contact-sections" style={{
        width: "90%",
        margin: "0 auto",
        // opacity: width < 600 && isOpen && 0.2 
      }}>
        <div className="contact-sections-left"
          style={{
            height: width < 600 && "45rem",
            padding: width < 600 ? "5rem 0" : "0rem 0 0 0rem",
            marginLeft: width > 900 && "10rem",
            width: width < 600 && "100%",
            flex: 0.6
          }}>
          <AnimatePresence mode="wait">
            <div className="process-text">
              <motion.ul className="process-steps">
                {steps.map((step, index) => (
                  <li key={index}>
                    {index + 1}. {step}
                  </li>
                ))}
              </motion.ul>
              <HoveredButton
                onClick={() => {
                  navigate("/contact");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  })
                }}
                text="LET'S TALK"
                borderWidth="14rem"
                borderHeight="3rem"
                initialTextPosition="left"
                customStyle={{ backgroundColor: "transparent", fontSize: "1.2rem", color: "#C9B083" }}
                textStyle={{ fontSize: "1.2rem", color: "#C9B083" }}
                buttonStyle={{
                  marginTop: "2rem",
                  textAlign: "center"
                }}
              />
            </div>
          </AnimatePresence>
        </div>

        <div className="contact-sections-right" style={{ display: width < 600 && "none", flex: 0.8, padding: 0, marginRight: 0 }}>
          <AnimatedContent
            distance={0}
            direction="horizontal"
            reverse={false}
            config={{ tension: 60, friction: 20 }}
            initialOpacity={0.2}
            animateOpacity
            scale={0}
            threshold={0.2}
            delay={50}
          >
            <TiltedCard
              showTooltip={false}
              scaleOnHover={1.1}
              imageSrc={process_2}
              imageWidth={"100%"}
              right={"10%"}
              top={0}

            />
          </AnimatedContent>
          <AnimatedContent
            distance={0}
            direction="horizontal"
            reverse={false}
            config={{ tension: 60, friction: 20 }}
            initialOpacity={0.2}
            animateOpacity
            scale={0}
            threshold={0.2}
            delay={100}
          >
            <TiltedCard
              showTooltip={false}
              scaleOnHover={1.1}
              imageSrc={process_1}
              imageWidth={"100%"}
              top={"-8rem"}
              left={"-20rem"}
            />
          </AnimatedContent>
        </div>



      </div>
    </AnimatedContent>
  );
};
