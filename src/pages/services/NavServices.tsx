import { services } from "../../data/services";
import "../../sass/layout/servicesNav.scss";

export const NavServices = ({ setCurrentTab }: { setCurrentTab: React.Dispatch<React.SetStateAction<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclass" | "Panels & Speaking Engagements">> }) => {
    const names = services.map(s => s.name);

    return (
        <div className="services-nav">
            {
                names.map((service, index) => {
                    return (
                        <p onClick={() => setCurrentTab(service)} key={index}><a>{service}</a></p>
                    )
                })
            }
        </div>
    )
}