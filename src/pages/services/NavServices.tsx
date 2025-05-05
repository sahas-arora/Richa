import { ImageWithBorder } from "../../components/Image";
import { services } from "../../data/services";
import "../../sass/layout/servicesNav.scss";

export const NavServices = ({ currentTab, setCurrentTab }: { currentTab: string, setCurrentTab: React.Dispatch<React.SetStateAction<"Digital Campaigns" | "Articles" | "Creative Writing" | "Masterclass" | "Panels & Speaking Engagements">> }) => {
    const names = services.map(s => s.name);

    return (
        <div className="services-nav">
            <ImageWithBorder borderHeight={"10vh"} borderWidth={"80vw"} disableBorder={false} borderRadius="20px" borderColor={"blue"}
            >
                <div style={{ display: "flex" }}>
                    {
                        names.map((service, index) => {
                            return (
                                <p onClick={() => setCurrentTab(service)} key={index}><a style={{ color: currentTab === service ? "#C9B083" : "inherit" }}>{service}</a></p>
                            )
                        })
                    }
                </div>
            </ImageWithBorder>
        </div>
    )
}