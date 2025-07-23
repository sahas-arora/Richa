import img1 from "../../assets/images/profile/enthu.png";
import img2 from "../../assets/images/profile/enthu2.png";
import mobile_img1 from "../../assets/images/profile/richa_profile_mobile_1.png";
import mobile_img2 from "../../assets/images/profile/richa_profile_mobile_2.png";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import ScrollTextToImage from "../../components/ImageOnText";
import { useMemo } from "react";
import { ImageSlider } from "../../components/mobile/ImageSlider";

import profile_flipper_1_img1 from "../../assets/images/profile/mobile/profile_flipper_1/1.png";
import profile_flipper_1_img2 from "../../assets/images/profile/mobile/profile_flipper_1/2.png";
import profile_flipper_1_img3 from "../../assets/images/profile/mobile/profile_flipper_1/3.png";

import profile_flipper_2_img1 from "../../assets/images/profile/mobile/profile_flipper_2/1.png";
import profile_flipper_2_img2 from "../../assets/images/profile/mobile/profile_flipper_2/2.png";
import profile_flipper_2_img3 from "../../assets/images/profile/mobile/profile_flipper_2/3.png"

const flipper1 = [profile_flipper_1_img1, profile_flipper_1_img2, profile_flipper_1_img3];
const flipper2 = [profile_flipper_2_img1, profile_flipper_2_img2, profile_flipper_2_img3];

export const ProfileDesc = () => {
  const { width } = useWindowDimensions();

  const image_1 = useMemo(() => width > 600 ? img1 : mobile_img1, [width]);
  const image_2 = useMemo(() => width > 600 ? img2 : mobile_img2, [width]);


  return (
    <>
      <ScrollTextToImage
        image={image_1}
        text={width > 600 ? "Richa began her career in the travel and tourism industry, spending over two decades as a second-generation entrepreneur, in one of Asia's largest companies in aviation, and luxury travel, STIC Travel Group.               An MBA with a specialisation in marketing, her work involved conceptualising and executing business plans for brands STIC exclusively managed in India, like Virgin Atlantic Airways, Holland America Cruises, United Airlines, Wyndham Hotels & Resorts to name a few." :
          <>
            <p>
              Richa began her career in the travel and tourism industry, spending over two decades as a second-generation entrepreneur, in one of Asia's largest companies in aviation, and luxury travel, STIC Travel Group.
            </p>
            <br />
            <p>
              An MBA with a specialisation in marketing, her work involved conceptualising and executing business plans for brands STIC exclusively managed in India, like Virgin Atlantic Airways, Holland America Cruises, United Airlines, Wyndham Hotels & Resorts to name a few.
            </p>
          </>
        }
      />

      {width < 600 && (
        <ImageSlider images={flipper1} />
      )
      }

      <ScrollTextToImage
        heading={<>
          From A Travel Enthusiast
          <br />
          to A Gemstone Storyteller
        </>}
        image={image_2}
        text={
          width > 600 ? "A connoisseur of gems and jewellery (and given her tourism background), Richa started curating and executing 'Gem Journeys' to mines, manufacturing hubs, artist studios, and museums in 2014. The objective: to learn and become a more discerning collector. The success of her first trip led to more with gem-enthusiasts from around the world who joined her adventures." :
            <>
              <p>
                A connoisseur of gems and jewellery (and given her tourism background), Richa started curating and executing 'Gem Journeys' to mines, manufacturing hubs, artist studios, and museums in 2014. The objective: to learn and become a more discerning collector. The success of her first trip led to more with gem-enthusiasts from around the world who joined her adventures.
              </p>
            </>
        }
      />

      {width < 600 && (
        <ImageSlider images={flipper2} />
      )
      }



    </>
  );
};

export default ProfileDesc;