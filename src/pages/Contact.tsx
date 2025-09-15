import contact_1 from "../assets/images/contact/contact_1.png";
import contact_2 from "../assets/images/contact/contact_2.png";
import TiltedCard from "../components/TiltedCard";
import AnimatedContent from "../components/AnimatedContent";
import { SplitText } from "../components/SplitText";
import { HoveredButton } from "../components/HoveredButton";
import useWindowDimensions from "../hooks/useWindowDimensions";
import contact_mobile_outro from "../assets/images/contact/contact_mobile_outro.png";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form"
import axios from "axios";
import { SuccessModal } from "../components/SuccessModal";

export const Contact = () => {

  const { width } = useWindowDimensions();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);



  useEffect(() => {
    if (showSuccessModal) {
      document.body.classList.add('body-no-scroll');
    } else {
      document.body.classList.remove('body-no-scroll');
    }

    // Cleanup function to remove the class when component unmounts
    return () => {
      document.body.classList.remove('body-no-scroll');
    };
  }, [showSuccessModal]);

  const { handleSubmit, register } = useForm({
    defaultValues: {
      fullName: "",
      address: "",
      city: "",
      postCode: "",
      phoneNumber: "",
      email: "",
      message: "",
      checkTnc: false,
    },
  });

  const onSubmit = useCallback(
    async (data) => {
      if (data) {
        // setIsLoading(true);
        try {
          const response = await axios.post(
            "https://wander-server.vercel.app/api/richaContact",
            data
          );

          if (response.data.success) {
            // setIsLoading(false);
            setShowSuccessModal(true);
          }
        } catch (e) {
          // setIsLoading(false);
          window.alert("There was an error while booking..Please try again");
          console.log("There was an error while booking..Please try again", e);
        }
      }
    },
    []
  );


  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }, []);

  return (
    <div className="contact-container">
      <AnimatedContent
        initialOpacity={0}
        distance={25}
        delay={0}
        direction="horizontal"
        reverse={false}
        config={{ tension: 80, friction: 30 }}
        animateOpacity
        scale={1}
        threshold={0.2}
        className="contact-bg">
      </AnimatedContent>
      {showSuccessModal && (
        <SuccessModal onClose={() => setShowSuccessModal(false)} />
      )}
      <div className="contact-form">
        <SplitText
          text={"CONTACT"}
          className="contact-header"
          textAlign={"center"}
        />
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
            <form onSubmit={handleSubmit(onSubmit)} className="contact-sections-left">
              <h2>GET IN TOUCH</h2>
              <a style={{ textDecoration: "none" }} href="mailto:contact.richags@gmail.com">contact.richags@gmail.com</a>

              <input data-lpignore="true" type="text" placeholder="Full name" {...register("fullName", { required: true })} />
              <input type="text" placeholder="Address" {...register("address", { required: false })} />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: width < 600 ? "column" : "row",
                  gap: width < 600 && "3.5px",
                  maxWidth: "100%"
                }}
              >
                <input
                  {...register("city", { required: false })}
                  style={{ flex: 0.7 }}
                  type="text"
                  placeholder="City"
                />
                <input
                  {...register("postCode", { required: false })}
                  style={{ flex: 0.3, marginLeft: width > 600 ? "5rem" : "0" }}
                  type="text"
                  placeholder="Postcode"
                />
              </div>
              <input {...register("phoneNumber", { required: false })} type="text" placeholder="Contact Phone" />
              <input {...register("email", { required: true })} type="email" placeholder="E-mail" />
              <input {...register("message", { required: false })} type="text" placeholder="Message" />

              <div
                style={{ display: "flex", gap: "1rem" }}
                className="input-checkbox-container"
              >
                <input {...register("checkTnc", { required: false })} type="checkbox" />
                <span>I want to protect my data by signing an NDA</span>
              </div>

              <div style={{ paddingTop: width > 600 && "2rem" }}>
                <HoveredButton
                  onClick={handleSubmit(onSubmit)}
                  text="SEND MESSAGE"
                  borderWidth="14rem"
                  borderHeight="3rem"
                  customStyle={{ backgroundColor: "transparent", fontSize: "1.2rem", color: "#C9B083", }}
                  textStyle={{ fontSize: "1.2rem", color: "#C9B083", height: "3rem", marginBottom: 0 }}
                  buttonStyle={{
                    marginTop: width > 600 ? "2rem" : "1rem",
                  }}
                />
              </div>
            </form>

            {width > 600 && (
              <div className="contact-sections-right">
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
                    imageSrc={contact_1}
                    imageWidth={"100%"}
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
                    imageSrc={contact_2}
                    imageWidth={"100%"}
                    top={"-4rem"}
                    left={"-4rem"}
                  />
                </AnimatedContent>

              </div>

            )

            }
          </div>
        </AnimatedContent>

        {width < 600 && (
          <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column", gap: "3rem" }}>
            <img src={contact_mobile_outro} />
          </div>
        )
        }
      </div>
    </div>
  );
};
