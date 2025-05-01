import { useMemo } from "react"
import { services } from "../../data/services";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const renderServiceData = useMemo(() => {
        const currentService = services.filter(service => service.name === currentTab)[0];

        return currentService.text
    }, [currentTab]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    )
}