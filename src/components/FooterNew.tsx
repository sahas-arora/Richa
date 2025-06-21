import insta from "../assets/images/icons/insta.svg";
import linkedIn from "../assets/images/icons/linkedIn.svg";
import { ContentWithBorder } from "./ContentWithBorder";

const FooterNew = () => {

  if (window.location.pathname === "/") return null;
  return null;
  return (
    <footer className="footer">
      <ContentWithBorder
        borderHeight="100px"
        borderWidth="90vw"
        borderRadius="20px"
        imageMargin="10px"
        borderThickness="0.5px"
      >
        <div className="footer--content">
          <div className="footer--content--email">
            <a href="mailto:info@richa.com">
              INFO@RICHA.COM
            </a>
          </div>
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
      </ContentWithBorder>
    </footer>
  );
};

export default FooterNew;
