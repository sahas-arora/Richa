import { useMemo } from "react"
import { useServices } from "../../data/services";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import ScrollTextToImage from "../../components/ImageOnText";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const services = useServices();
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab, services]);
    const { width } = useWindowDimensions();

    const renderServiceData = useMemo(() => {
        if (!currentService) return;

        return (
            <>
                {/* <div style={{ height: "4vh" }} /> */}
                <ScrollTextToImage
                    image={currentService.firstSectionImg}
                    text={currentService.firstSectionText}
                    heading={currentService.serviceHeading}
                />

                {width > 600 && currentService.subContent}
                {width < 600 && currentService.mobileSubContent}

                <ScrollTextToImage
                    image={currentService.secondSectionImg}
                    text={currentService.secondSectionText}
                />

                <div>
                    {currentService.outro}
                </div>
            </>
        )
    }, [currentService, width]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    );
};