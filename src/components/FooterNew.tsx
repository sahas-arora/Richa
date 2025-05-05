import { FC, useEffect } from "react";

import insta from "../assets/images/icons/insta.svg";
import linkedIn from "../assets/images/icons/linkedIn.svg";

import "../sass/pages/footer.scss";

type FooterNewProps = {
  footerWidth: string | number;
  footerHeight: string | number;
  borderRadius: string | number;
};

const FooterNew: FC<FooterNewProps> = ({
  footerWidth,
  footerHeight,
  borderRadius,
}) => {
  useEffect(() => {
    // set required height and width
    document.documentElement.style.setProperty(
      "--footer-border-width",
      footerWidth as string
    );
    document.documentElement.style.setProperty(
      "--footer-border-height",
      footerHeight as string
    );
    document.documentElement.style.setProperty(
      "--footer-border-radius",
      borderRadius as string
    );
  }, []);

  const circleArray = Array.from({ length: 4 }, (_, i) => i + 1);

  if (window.location.pathname === "/") return;

  return (
    <footer className="footer">
      <div className="border">
        {circleArray.map((item) => (
          <div className={`circle${item}`} />
        ))}

        <div className="inner-border">
          {circleArray.map((item) => (
            <>
              <div className={`inner-circle${item}`} />
              <div className={`image-circle${item}`} />
            </>
          ))}
          <div className="footer--content">
            <div className="footer--content--email">INFO@RICHA.COM</div>
            <div className="footer--content--name">
              <div className="footer--content--name--fname">RICHA</div>
              <div className="footer--content--name--lname">GOYAL SIKRI</div>
            </div>
            <div className="footer--content--social">
              <div className="footer--content--social--items">
                <img src={insta} />
                <img src={linkedIn} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;
