import AnimatedContent from "../../components/AnimatedContent";
import campaigns_intro from "../../assets/images/campaigns/campaigns_intro_latest.png"



export const RichaIntro = () => {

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
