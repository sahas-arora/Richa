import { useState } from "react";
import { useServices } from "../../data/services";
import useWindowDimensions from "../../hooks/useWindowDimensions";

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
  const services = useServices();
  const names = services.map((s) => s.name);
  const [isOpen, setIsOpen] = useState(false);
  const { width } = useWindowDimensions();





  return (
    <div className="book-nav-wrapper-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      style={{
        position: "sticky",
        width: "80vw",
        top: "2.5%",
        flexDirection: width > 600 ? "row" : "column"
        // height: "4.5rem"
      }}>
      <div className="book-nav-text-container"
      >
        <div className="book-nav-text-wrapper"
          style={{
            display: "flex",
            flexDirection: width > 600 ? "row" : "column",
            justifyContent: "space-around",
            // position: isOpen && "absolute",
            width: "100%",
          }}>

          {width < 600 && !isOpen
            ?
            <h2>{currentTab}</h2>
            :
            names
              .map((service, index) => (
                <h2 onClick={() => {
                  setCurrentTab(service as typeof currentTab);
                  setIsOpen(false);
                }} key={index}
                  style={{ fontFamily: currentTab === service && "AzSBold", }}
                >
                  {service}
                </h2>
              ))
          }

        </div>
        {/* <svg style={{
                            display: "none"
                        }}></svg> */}
      </div>
    </div>
  );
};

// <div className="book-nav-wrapper-2"
//   style={{
//     position: "sticky",
//     width: "80vw",
//     top: "2.5%"
//   }}>
//   <div className="book-nav-text-container"
//   >
//     <div className="book-nav-text-wrapper"
//       style={{
//         display: "flex",
//         flexDirection: "row",
//         justifyContent: "space-around",
//         width: "100%",
//         top: "0",
//       }}>
//       {names.map((service, index) => {
//         return (
//           <h2 onClick={() => setCurrentTab(service as typeof currentTab)} key={index}>
//             <a
//               style={{
//                 fontFamily: currentTab === service ? "AzSBold" : "AzSLight",
//                 color: currentTab === service ? "#C9B083" : "inherit",
//               }}
//             >
//               {service}
//             </a>
//           </h2>
//         );
//       })}
//     </div>
//   </div>
// </div>