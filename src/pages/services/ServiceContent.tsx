import { useMemo } from "react"
import { useServices } from "../../data/services";
import { MobileImgOnText } from "../../components/mobile/MobileImgOnText";
import useWindowDimensions from "../../hooks/useWindowDimensions";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const services = useServices();
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab, services]);
    const { width } = useWindowDimensions();

    const renderServiceData = useMemo(() => {
        if (!currentService) return;

        return (
            <div>
                <div style={{ height: "4vh" }} />
                <MobileImgOnText
                    id={currentService.img1Id}
                    imgHeight={currentService.img1Height}
                    heading={currentService.serviceHeading}
                    brightnessValue={currentService.firstImageBrightnessValue}
                    brightness={currentService.shouldNotBrightenFirstImage}
                    text={currentService.firstSectionText}
                    img={currentService.firstSectionImg}
                />
                {width < 600 && (
                    <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column", margin: "3rem 0" }}>
                        <img src={currentService.mobileImgBreak} />
                    </div>
                )
                }
                {width > 600 && currentService.subContent}
                <MobileImgOnText
                    id={currentService.img2Id}
                    imgHeight={currentService.img2Height}
                    brightnessValue={currentService.secondImageBrightnessValue}
                    brightness={currentService.shouldNotBrightenSecondImage}
                    text={currentService.secondSectionText}
                    img={currentService.secondSectionImg}
                />

                <div>
                    {currentService.outro}
                </div>
            </div>
        )
    }, [currentService, width]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    );
};