import { useMemo } from "react"
import { services } from "../../data/services";
import { InstaRow } from "../campaigns/InstaRow";


export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const renderServiceData = useMemo(() => {
        const currentService = services.filter(service => service.name === currentTab)[0];

        return (
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <InstaRow
                    style={{ borderBottom: 0 }}
                    imageStyle={{ height: "40vh", width: "25vw", objectFit: "fill" }}
                />
                <div style={{ border: "1px solid red", width: "50%", margin: "0 auto" }}>
                    <h2 style={{ textAlign: "center", fontSize: "3rem" }}>
                        {currentService.name}
                    </h2>
                    <p style={{ padding: "2rem", textAlign: "justify", fontSize: "1.8rem", fontFamily: "Inter" }}>
                        {currentService.text}
                    </p>
                </div>
            </div>
        )
    }, [currentTab]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    )
}