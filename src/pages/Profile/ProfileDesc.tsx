import img1 from "../../assets/images/profile/richa_goyal_sikri_p_1.png";
import img2 from "../../assets/images/profile/richa_goyal_sikri_p_2.png";
import mobile_img1 from "../../assets/images/profile/richa_profile_mobile_1.png";
import mobile_img2 from "../../assets/images/profile/richa_profile_mobile_2.png";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { useMemo } from "react";

import profile_flipper_1_img1 from "../../assets/images/profile/mobile/profile_flipper_1/1.png";
import profile_flipper_1_img2 from "../../assets/images/profile/mobile/profile_flipper_1/2.png";
import profile_flipper_1_img3 from "../../assets/images/profile/mobile/profile_flipper_1/3.png";

import profile_flipper_2_img1 from "../../assets/images/profile/mobile/profile_flipper_2/1.png";
import profile_flipper_2_img2 from "../../assets/images/profile/mobile/profile_flipper_2/2.png";
import profile_flipper_2_img3 from "../../assets/images/profile/mobile/profile_flipper_2/3.png"
import Sticky from "../../components/Sticky";
import ImageCarousel from "../../components/mobile/Carousal";

const flipper1 = [profile_flipper_1_img1, profile_flipper_1_img2, profile_flipper_1_img3];
const flipper2 = [profile_flipper_2_img1, profile_flipper_2_img2, profile_flipper_2_img3];

export const ProfileDesc = () => {
  const { width } = useWindowDimensions();

  const image_1 = useMemo(() => width > 600 ? img1 : mobile_img1, [width]);
  const image_2 = useMemo(() => width > 600 ? img2 : mobile_img2, [width]);


  return (
    <>
      <Sticky
        image={image_1}
        text={"Richa Goyal Sikri is a journalist, gemmologist, digital storyteller, and author of No Stone Unturned: the hunt for African gems (a collection of 24 true short stories). She holds an MBA in Marketing from the International Management Institute, a BCom (Hons) from Delhi University, and is a coloured gemstone specialist having completed several advance level courses by the Gemological Institute of America (GIA)."
        }
      />
      {width < 600 && (

        <div style={{ margin: "3rem 0 2rem 0" }}>
          <ImageCarousel images={flipper1} />
        </div>
      )
      }

      <Sticky
        image={image_2}
        text={
          width > 600 ? "Since 2018, Richa has delivered a diverse body of work ranging from bespoke 'Gem Journeys', articles in prestigious publications, presentations, to storytelling campaigns delivered to a highly engaged community of over 100,000 on her Instagram account. In 2020, Gemfields (a leader in responsible gem mining) commissioned Richa to write a book, which was published in 2024 after 4 years of in-depth interviews and research to bring to life 24 adventure stories based on actual events related to African gems. Richa has written and continues to work for several prestigious publications such as Robb Report, ELLE, Harper's Bazaar, Vogue Singapore, India Today, Natural Diamond Council." :
            <>
              <p>
                Since 2018, Richa has delivered a diverse body of work ranging from bespoke 'Gem Journeys', articles in prestigious publications, presentations, to storytelling campaigns delivered to a highly engaged community of over 100,000 on her Instagram account. In 2020, Gemfields (a leader in responsible gem mining) commissioned Richa to write a book, which was published in 2024 after 4 years of in-depth interviews and research to bring to life 24 adventure stories based on actual events related to African gems.
                Richa has written and continues to work for several prestigious publications such as Robb Report, ELLE, Harper's Bazaar, Vogue Singapore, India Today, Natural Diamond Council.              </p>
            </>
        }
      />

      {width < 600 && (
        <div style={{ margin: "3rem 0 3rem 0" }}>
          <ImageCarousel images={flipper2} />
        </div>
      )
      }



    </>
  );
};

export default ProfileDesc;