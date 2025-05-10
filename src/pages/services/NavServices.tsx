import { ContentWithBorder } from "../../components/ContentWithBorder";
import { services } from "../../data/services";

export const NavServices = ({
  currentTab,
  setCurrentTab,
}: {
  currentTab: string;
  setCurrentTab: React.Dispatch<
    React.SetStateAction<
      | "Digital Campaigns"
      | "Articles"
      | "Creative Writing"
      | "Masterclass"
      | "Panels & Speaking Engagements"
    >
  >;
}) => {
  const names = services.map((s) => s.name);

  return (
    <div className="services-nav">
      <ContentWithBorder
        borderHeight={"10vh"}
        borderWidth={"90vw"}
        borderRadius="20px"
        style={{ textAlign: "center", alignItems: "center" }}
        circleColor="#141414"
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {names.map((service, index) => {
            return (
              <p style={{ alignSelf: "center" }} onClick={() => setCurrentTab(service)} key={index}>
                <a
                  style={{
                    color: currentTab === service ? "#C9B083" : "inherit",
                  }}
                >
                  {service}
                </a>
              </p>
            );
          })}
        </div>
      </ContentWithBorder>
    </div>
  );
};
