import React from "react";
import Cluster from "../../components/Cluster";
import { BookIntro } from "./BookIntro";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/header/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const BookHeader = () => {
  return (
    <div className="campaigns-header">
      <Cluster
        width="100vw"
        heading={"THE BOOK"}
        images={images}
        height="100vh"
        headingContainerStyle={{
          left: "55%",
          top: "65%"
        }}
        headingStyle={{
          fontSize: "7rem",
        }}
        lockOffset="0vh"
        imageStyles={[
          {
            left: '0%',
            top: '45%',
            zIndex: 2,
            width: '35vw',
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1,
            width: '30vw'

          },
          {
            bottom: '0%',
            left: '25%',
            zIndex: 3,
            width: '60vw',
            // height: '0vh'

          },
          {
            left: '39%',
            top: '15%',
            zIndex: 4,
            opacity: 1
            // width: "12.5vw"

          },
          {
            width: '34vw',
            right: '0%',
            top: '20%',
            zIndex: 3,
            // height: '10vh'

          },
        ]}
        revealContent={
          <BookIntro />
        }
      />
    </div>
  );
};

export default BookHeader;
