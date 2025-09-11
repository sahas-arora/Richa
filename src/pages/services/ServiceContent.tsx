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

    const paddingDenominator = useMemo(() => {
        return {
            1: 2,
            2: 1.8,
            3: 1.8,
            4: 1.8,
            5: 1.95
        }[currentService.id];
    }, [currentService.id]);

    const renderServiceData = useMemo(() => {
        if (!currentService) return;
        return (
            <>
                {width < 600 &&
                    <div style={{ height: "2vh" }} />
                }
                <Sticky
                    paddingDenominator={paddingDenominator}
                    reducePadding={reducePadding}
                    image={currentService.firstSectionImg}
                    text={currentService.firstSectionText}
                    heading={currentService.serviceHeading}
                    top={width > 600 && "25%"}
                    imageHeight={currentService.id === 5 ? "90vh" : "80vh"}
                />

                {width > 600 && <div style={{ display: "flex", justifyContent: "center", marginTop: "3rem" }}>
                    {currentService.subContent}
                </div>
                }
                {width < 600 && currentService.mobileSubContent}

                <div>
                    {currentService.outro}
                </div>
            </>
        )
    }, [currentService, paddingDenominator, reducePadding, width]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    );
};