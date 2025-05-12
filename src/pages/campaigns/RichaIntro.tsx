import AnimatedContent from "../../components/AnimatedContent";
import campaigns_intro from "../../assets/images/campaigns/campaigns_reveal.png"



export const RichaIntro = () => {

  return (
    <AnimatedContent className="campaigns-intro--image"
      config={
        {
          tension: 40,
          friction: 25
        }
      }
    >
      <img style={{ width: "100vw", height: "90vh", padding: "2rem" }} src={campaigns_intro} />
    </AnimatedContent>
  );
};
