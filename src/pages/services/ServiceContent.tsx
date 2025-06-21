// import { useMemo } from "react"
// import { services } from "../../data/services";
// import { HoveredButton } from "../../components/HoveredButton";
// import AnimatedContent from "../../components/AnimatedContent";
// import ScrollReveal from "../../components/ScrollReveal";
// import { useNavigate } from "react-router-dom";
// import { ContentWithBorder } from "../../components/ContentWithBorder";
// import cw_1 from "../../assets/images/services/creativeWritingSubcontent/1.png";
// import cw_2 from "../../assets/images/services/creativeWritingSubcontent/2.png";
// import cw_3 from "../../assets/images/services/creativeWritingSubcontent/3.png";
// import cw_4 from "../../assets/images/services/creativeWritingSubcontent/4.png";

// const images = [cw_1, cw_2, cw_3, cw_4]

// export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
//     const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab]);
//     const navigate = useNavigate();

//     const objectPositionMap = useMemo(() => {
//         return {
//             "Digital Campaigns": "top",
//             "Articles": "center",
//             "Masterclasses": "bottom",
//             "Panels And Speaking Engagements": "center"
//         }[currentService.name]
//     }, [currentService.name]);

//     const renderServiceData = useMemo(() => {
//         if (!currentService) return;

//         return currentService.content
//             ;

//     }, [currentService]);

//     return (
//         <div className="service-content-container">
//             {renderServiceData}
//         </div>
//     );
// };