import { useState } from "react";
import AnimatedContent from "../../components/AnimatedContent";
import { testimonials } from "../../data/testimonials";
import { MobileImgOnText } from "../../components/mobile/MobileImgOnText";
import { SplitText } from "../../components/SplitText";
import testimonial_outro from "../../assets/images/testimonials/testimonial_outro.png";
import test_tilted_card_1 from "../../assets/images/testimonials/testimonial_tilted_card_1.png";
import test_tilted_card_2 from "../../assets/images/testimonials/testimonial_tilted_card_2.png";
import { ServiceOutroContent } from "../services/ServiceContentOutro";
import { OutroLeftContent } from "../services/ServicesOutroLeft";
import { HoveredButton } from "../../components/HoveredButton";
import { AnimatePresence, motion } from "framer-motion";
import useWindowDimensions from "../../hooks/useWindowDimensions";

export const Testimonials = () => {
    const [expandedTestimonial, setExpandedTestimonial] = useState<number | null>(null);
    const { width } = useWindowDimensions();

    const handleReadMore = (index: number) => {
        if (expandedTestimonial === index) {
            setExpandedTestimonial(null);
        } else {
            setExpandedTestimonial(index);
        }
    };

    return (
        <div className="testimonials-container">
            <AnimatedContent className="testimonials-bg" />
            <div style={{ width: "100%", textAlign: "center", marginTop: "-10rem" }}>
                <SplitText text="TESTIMONIALS" textAlign="center" className="testimonials-header" />
            </div>

            <motion.div style={{ marginBottom: width > 600 && "10rem", marginTop: "4rem" }}>
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        className="testimonial"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {index !== 0 && (
                            <motion.div style={{ margin: index !== 0 && width < 600 ? "0rem 0" : "5rem 0" }}>
                                <MobileImgOnText imgHeight={width < 600 && "35rem"} removeMargin={width < 600} text="" img={testimonial.img} />
                            </motion.div>
                        )}

                        <div className="testimonial-details-container">
                            <h1>{testimonial.name}</h1>
                            {testimonial.designations.map((des, i) => (
                                <h2 key={i}>{des}</h2>
                            ))}

                            <motion.div className="testimonial-text" style={{}}>
                                <AnimatePresence mode="wait">
                                    {testimonial.text.slice(0, expandedTestimonial === index ? testimonial.text.length : 1).map((txt, i) => (
                                        <motion.p
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                            style={{
                                                paddingBottom: 0
                                            }}
                                        >
                                            {txt}
                                        </motion.p>
                                    ))}
                                </AnimatePresence>
                            </motion.div>

                            {
                                testimonial.text.length > 1 && (
                                    <motion.div
                                        style={{
                                            width: "10vw",
                                            cursor: "pointer",
                                            margin: width > 600 ? "1rem 0 0rem 0" : "1rem 0 0.5rem 0",
                                        }}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        <HoveredButton
                                            onClick={() => handleReadMore(index)}
                                            text={expandedTestimonial === index ? "READ LESS" : "READ MORE"}
                                            customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                                            borderHeight="4vh"
                                            borderWidth="14rem"
                                            textStyle={{
                                                fontSize: "1.2rem",
                                                color: "#C9B083",
                                                height: "4vh",
                                                marginBottom: 0,
                                            }}
                                        />
                                    </motion.div>
                                )
                            }

                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <MobileImgOnText imgHeight={width < 600 && "35rem"} removeMargin text="" img={testimonial_outro} />
            </motion.div>

            <ServiceOutroContent
                titledCardImg1={test_tilted_card_1}
                titledCardImg2={test_tilted_card_2}
                leftSide={
                    <OutroLeftContent
                        heading={
                            <>
                                COLLABORATE <br />
                                WITH RICHA
                            </>
                        }
                    />
                }
            />
        </div>
    );
};