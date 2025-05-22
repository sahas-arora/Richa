import ScrollReveal from "../../components/ScrollReveal";
import img1 from "../../assets/images/profile/enthu.png";
import img2 from "../../assets/images/profile/enthu2.png";
import GradientText from "../../components/GradientText";

export const ProfileDesc = () => {
  return (
    <div className="profile--richaDesc">
      <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
        <ScrollReveal containerClassName="profile--richaDesc--content" baseOpacity={0.1}
          enableBlur={false}
          baseRotation={0}
          blurStrength={0}
          textClassName="campaigns-richa--p"
          addMargin="5rem 0 15rem 0"
        >
          Richa began her career in the travel and tourism industry, spending
          over two decades as a second-generation entrepreneur, in one of Asia's
          largest companies in aviation, and luxury travel, STIC Travel Group.
          An MBA with a specialisation in marketing, her work involved
          conceptualising and executing business plans for brands STIC
          exclusively managed in India, like Virgin Atlantic Airways, Holland
          America Cruises, United Airlines, Wyndham Hotels & Resorts to name a
          few.
        </ScrollReveal>

        <div className="profile--richaDesc--img">
          <img src={img1} className="img1" />
        </div>
      </div>

      <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
        <ScrollReveal
          baseOpacity={0.1}
          enableBlur={true}
          baseRotation={0}
          blurStrength={4}
          textClassName="campaigns-richa--p"
          addMargin="0rem 0 15rem 0"
          containerClassName="profile--richaDesc--content"
        >
          <GradientText style={{
            lineHeight: 1.2,
            marginBottom: "2rem"
          }} animationSpeed={2} className="profile--richaEnthusiast">
            From A Travel Enthusiast
            <br />
            to A Gemstone Storyteller
          </GradientText>
          A connoisseur of gems and jewellery (and given her tourism background),
          Richa started curating and executing 'Gem Journeys' to mines,
          manufacturing hubs, artist studios, and museums in 2014. The objective:
          to learn and become a more discerning collector. The success of her
          first trip led to more with gem-enthusiasts from around the world who
          joined her adventures.
        </ScrollReveal>
        <div className="profile--richaDesc--img">
          <img src={img2} className="img2" />
        </div>
      </div>

    </div>
  );
};

export default ProfileDesc;