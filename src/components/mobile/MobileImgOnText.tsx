import useWindowDimensions from "../../hooks/useWindowDimensions";
import { ContentWithBorder } from "../ContentWithBorder";
import GradientText from "../GradientText";
import ScrollReveal from "../ScrollReveal"
import { ReactNode } from "react";

export const MobileImgOnText = ({
    text,
    img,
    brightness,
    heading,
    id
}: {
    text: string | ReactNode;
    img: string;
    brightness?: boolean;
    heading?: string | ReactNode;
    id?: string;
}): JSX.Element => {

    const { width } = useWindowDimensions();


    return <div className="profile--richaDesc">
        <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
            <ScrollReveal
                id={id}
                textStyle={{
                    zIndex: 10,
                }}
                containerClassName="profile--richaDesc--content"
                baseOpacity={0.1}
                enableBlur={false}
                baseRotation={0}
                blurStrength={0}
                textClassName="campaigns-richa--p"
            >
                <GradientText style={{
                    lineHeight: 1.2,
                    marginBottom: width > 600 ? "2rem" : "1rem"
                }}
                    animationSpeed={2} className="profile--richaEnthusiast">
                    {heading}
                </GradientText>
                {text}
            </ScrollReveal>
            {
                width > 600 ? (
                    <div className="profile--richaDesc--img">
                        <img src={img} className="img1" style={{
                            filter: brightness && "brightness(30%)"
                        }} />
                    </div>
                ) :
                    (
                        <ContentWithBorder
                            style={{
                                margin: "0 auto"
                            }}
                            imageMargin={0}
                            disableBorder={false}
                            borderWidth={"90vw"}
                            borderRadius={"3rem"}
                            borderHeight={"50rem"}
                            borderColor="transparent"
                        >
                            <div className="img1" style={{
                                backgroundImage: `url(${img})`,
                                filter: brightness && "brightness(30%)",
                                backgroundSize: "cover",
                                backgroundPosition: "center"
                            }} />
                        </ContentWithBorder>
                    )
            }
        </div>
    </div>
}