import { ContentWithBorder } from "../../components/ContentWithBorder";
import { services } from "../../data/services";

export const NavServices = ({
  currentTab,
  setCurrentTab,
}: {
  currentTab: "Digital Campaigns"
  | "Articles"
  | "Creative Writing"
  | "Masterclass"
  | "Panels & Speaking Engagements";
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
        borderWidth={"85vw"}
        borderRadius="20px"
      >
        <div style={{

          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          width: "100%",

        }}>
          {names.map((service, index) => {
            return (
              <p style={{}} onClick={() => setCurrentTab(service as typeof currentTab)} key={index}>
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
