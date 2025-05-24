import { services } from "../../data/services";

export const NavServices = ({
  currentTab,
  setCurrentTab,
}: {
  currentTab: "Digital Campaigns"
  | "Articles"
  | "Creative Writing"
  | "Masterclasses"
  | "Panels And Speaking Engagements";
  setCurrentTab: React.Dispatch<
    React.SetStateAction<
      | "Digital Campaigns"
      | "Articles"
      | "Creative Writing"
      | "Masterclasses"
      | "Panels And Speaking Engagements"
    >
  >;
}) => {
  const names = services.map((s) => s.name);


  return (
    <div className="services-nav">
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100vw",
        zIndex: 100,
        margin: "0 auto",
      }}>
        {names.map((service, index) => {
          return (
            <p onClick={() => setCurrentTab(service as typeof currentTab)} key={index}>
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
    </div>
  );
};
