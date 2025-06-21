// import CampaignHeader from "./CampaignHeader";
import { InstaRow } from "./InstaRow";
import { RichaProcesses } from "./RichaProcesses";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import { HoveredButton } from "../../components/HoveredButton";
import "../../sass/main.scss";
import campaignReveal from "../../assets/images/campaigns/campaigns_reveal.png";
import AnimatedContent from "../../components/AnimatedContent";
import { useNavigate } from "react-router-dom";
const steps = [
  "Consultative Session",
  "Conceptualisation of campaign",
  "Shoot - photo and video undertaken by Richa",
  "Editing, Recording & Reviewing",
  "Publishing",
];



export const DigitalCampaigns = () => {

  const navigate = useNavigate();

  return (
    <div className="campaings-container">
      {/* <CampaignHeader /> */}
      <div className="profile--richaDesc">
        <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur={true}
            baseRotation={0}
            blurStrength={4}
            textClassName="campaigns-richa--p"
            // addMargin="0rem 0 20rem 0"
            containerClassName="profile--richaDesc--content"
          >
            <GradientText style={{
              lineHeight: 1.2,
              marginBottom: "2rem"
            }} animationSpeed={2} className="profile--richaEnthusiast">
              DIGITAL CAMPAIGN
              <br />
              BY RICHA GOYAL SIKRI
            </GradientText>
            Richa Goyal Sikri is a digital storyteller with a sharp marketing
            acumen and a deep-rooted passion for the gem and jewellery industry.
            Armed with a Bachelor's degree in Commerce, an MBA, and specialized
            training from the Gemological Institute of America (GIA), she combines
            business strategy with captivating storytelling to craft impactful
            digital campaigns.
          </ScrollReveal>
          <div className="profile--richaDesc--img">
            <img src={campaignReveal} className="img1"
              style={{
                filter: "brightness(25%)"
              }}
            />
          </div>
        </div>
      </div>

      {/* <div style={{ marginTop: "4rem" }}>
        <InstaRow
          viewAll
          style={{
            // margin: "-4rem auto", 
            justifyContent: "space-between", width: "90%"
          }}
          imageStyle={{ height: "inherit" }}
        />
      </div> */}
      <div style={{ height: "10vh" }} />
      <RichaProcesses />
      <div style={{ height: "30vh" }} />
      <div className="process-container" style={{
        alignItems: "center", textAlign: "center",
        // minHeight: "55vh",
        maxWidth: "100vw"
      }}>
        <AnimatedContent className="process-text">
          <ul className="process-steps">
            {steps.map((step, index) => (
              <li key={index}>
                {index + 1}. {step}
              </li>
            ))}
          </ul>
          <div style={{ width: "100%", margin: "0 auto", display: "flex", justifyContent: "center" }}>
            <HoveredButton
              onClick={() => navigate("/contact")}
              text="LET'S TALK"
              borderWidth="14rem"
              borderHeight="3rem"
              initialTextPosition="center"
              customStyle={{ backgroundColor: "transparent", fontSize: "1.2rem", color: "#C9B083" }}
              textStyle={{ fontSize: "1.2rem", color: "#C9B083" }}
              buttonStyle={{
                marginTop: "2rem",
                textAlign: "center"
              }}
            />

          </div>
        </AnimatedContent>
      </div>

      <div style={{ height: "20vh" }} />
      <InstaRow
        viewAll
        imageStyle={{ margin: "2rem 0", height: "inherit" }}
        style={{ margin: "0rem auto 4rem auto", justifyContent: "space-between", width: "90%" }}
      />
    </div>
  );
};
