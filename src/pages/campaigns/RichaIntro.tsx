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
      <img style={{ height: "100vh", width: "100vw", objectFit: "contain", padding: "2rem 0" }} src={campaigns_intro} />
    </AnimatedContent>
  );
};
