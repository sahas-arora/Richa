import { useMemo } from "react"
import { useServices } from "../../data/services";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import Sticky from "../../components/Sticky";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const services = useServices();
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab, services]);
    const { width } = useWindowDimensions();

    const reducePadding = useMemo(() => {
        return currentService.id === 5 || currentService.id === 4 ? true : false
    }, [currentService.id]);

    const renderServiceData = useMemo(() => {
        if (!currentService) return;
        return (
            <>
                <div style={{ marginTop: currentService.id === 5 && "-2rem" }} />
                <Sticky
                    reducePadding={reducePadding}
                    image={currentService.firstSectionImg}
                    text={currentService.firstSectionText}
                    heading={currentService.serviceHeading}
                />

                {width > 600 && currentService.subContent}
                {width < 600 && currentService.mobileSubContent}

                {/* <Sticky
                    image={currentService.secondSectionImg}
                    text={currentService.secondSectionText}
                /> */}

                <div>
                    {currentService.outro}
                </div>
            </>
        )
    }, [currentService, reducePadding, width]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    );
};