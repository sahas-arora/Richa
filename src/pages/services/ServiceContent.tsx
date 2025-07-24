import { useMemo } from "react"
import { useServices } from "../../data/services";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import Sticky from "../../components/Sticky";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const services = useServices();
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab, services]);
    const { width } = useWindowDimensions();

    const renderServiceData = useMemo(() => {
        if (!currentService) return;

        const textOffsetDesktop = currentService.id === 1 ? 15 : currentService.id === 4 ? 10 : 10
        const secondTextOffsetDesktop = currentService.id === 1 ? 15 : currentService.id === 2 ? 5 : 10;

        const textOffset = currentService.id === 5 ? 5 : currentService.id === 4 ? 10 : 10;
        const secondTextOffset = currentService.id === 1 ? 13 : currentService.id === 2 ? 5 : 10;

        return (
            <>
                <div style={{ marginTop: currentService.id === 5 && "-2rem" }} />
                <Sticky
                    textOffset={width > 600 ? textOffsetDesktop : textOffset}
                    image={currentService.firstSectionImg}
                    text={currentService.firstSectionText}
                    heading={currentService.serviceHeading}
                />

                {width > 600 && currentService.subContent}
                {width < 600 && currentService.mobileSubContent}

                <Sticky
                    textOffset={width > 600 ? secondTextOffsetDesktop : secondTextOffset}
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