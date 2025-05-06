import contact_1 from "../assets/images/contact/contact_1.png";
import contact_2 from "../assets/images/contact/contact_2.png";
import TiltedCard from "../components/TiltedCard";
import AnimatedContent from "../components/AnimatedContent";
import { SplitText } from "../components/SplitText";

export const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-bg" />
      <div className="contact-form">
        <SplitText
          text="CONTACT"
          className="contact-header"
        />
        {/* <h1 className="contact-header">
          CONTACT
        </h1> */}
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
          <div className="contact-sections">
            <div className="contact-sections-left">
              <h2>GET IN TOUCH</h2>
              <a>info@richa.com</a>

              <input data-lpignore="true" type="text" placeholder="Full name" />
              <input type="text" placeholder="Address" />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "5px",
                }}
              >
                <input style={{ flex: 0.7 }} type="text" placeholder="City" />
                <input
                  style={{ flex: 0.3 }}
                  type="text"
                  placeholder="Postcode"
                />
              </div>
              <input type="text" placeholder="Contact Phone" />
              <input type="email" placeholder="E-mail" />
              <input type="email" placeholder="Message" />

              <div
                style={{ display: "flex", gap: "1rem" }}
                className="input-checkbox-container"
              >
                <input type="checkbox" />
                <span>I want to protect my data by signing an NDA</span>
              </div>

              <button>SEND MESSAGE</button>
            </div>
            <div className="contact-sections-right">
              <TiltedCard
                showTooltip={false}
                scaleOnHover={1.1}
                imageSrc={contact_1}
                imageWidth={"100%"}
              />
              {/* <img src={contact_1} className="contact-sections-right-img2" /> */}
              <TiltedCard
                showTooltip={false}
                scaleOnHover={1.1}
                imageSrc={contact_2}
                imageWidth={"100%"}
                top={"-4rem"}
                left={"-4rem"}
              />
              {/* <img className="contact-sections-right-img1" src={contact_2} /> */}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};
