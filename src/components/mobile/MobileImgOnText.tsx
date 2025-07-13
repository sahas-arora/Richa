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
    id,
    imgHeight,
    removeMargin = false,
    brightnessValue = "80%"
}: {
    text: string | ReactNode;
    img: string;
    brightness?: boolean;
    heading?: string | ReactNode;
    id?: string;
    imgHeight?: string;
    removeMargin?: boolean;
    brightnessValue?: string;
}): JSX.Element => {

    const { width } = useWindowDimensions();


    return <div className="profile--richaDesc">
        <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
            <ScrollReveal
                textStyle={{
                    zIndex: 10,
                }}
                id={id}
                containerClassName="profile--richaDesc--content"
                baseOpacity={0.1}
                enableBlur={false}
                baseRotation={0}
                blurStrength={0}
                textClassName="campaigns-richa--p"
            >
                <GradientText
                    style={{
                        lineHeight: 1.2,
                        marginBottom: width > 600 ? "2rem" : "1rem",
                    }}
                    textAlign="center"
                    animationSpeed={2}
                    className="profile--richaEnthusiast"
                >
                    {heading}
                </GradientText>
                <div
                // className="profile--richaDesc--content"
                >
                    {text}

                </div>
            </ScrollReveal>
            {
                width > 600 ? (
                    <div className="profile--richaDesc--img">
                        <img src={img} className="img1" style={{
                            filter: brightness && `brightness(${brightnessValue})`
                        }}
                        />
                    </div>
                ) :
                    (
                        <ContentWithBorder
                            style={{
                                margin: removeMargin ? "0 auto" : "-15rem auto 0 auto",
                            }}
                            imageMargin={0}
                            disableBorder={false}
                            borderWidth={"85vw"}
                            borderRadius={"4rem"}
                            borderHeight={imgHeight ? imgHeight : "50rem"}
                            borderColor="transparent"
                        >
                            <div className="img1" style={{
                                height: imgHeight,
                                backgroundImage: `url(${img})`,
                                filter: brightness && `brightness(${brightnessValue})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }} />
                        </ContentWithBorder>
                    )
            }
        </div>
    </div>
}