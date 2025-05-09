import { useMemo } from "react"
import { services } from "../../data/services";
import { InstaRow } from "../campaigns/InstaRow";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab]);
    const renderServiceData = useMemo(() => {

        if (!currentService) return;
        return (
            <div className="profile--journey-container" style={{ alignContent: "end", marginBottom: "20rem", zIndex: 200, overflow: "visible", backgroundImage: `url(${currentService.backgroundImage})` }}>
                {currentService.subContent}
            </div>
        )
    }, [currentService]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    )
}