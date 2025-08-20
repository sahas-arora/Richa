import { useMemo } from "react";
import insta from "../assets/images/icons/insta.svg";
import linkedIn from "../assets/images/icons/linkedIn.svg";
import youtube from "../assets/images/icons/youtube_richa_goyal_sikri.svg";
import useWindowDimensions from "../hooks/useWindowDimensions";
import { ContentWithBorder } from "./ContentWithBorder";
import InstaIcon from "../assets/images/icons/insta";
import LinkedinIcon from "../assets/images/icons/linkedIn";
import YouTubeIcon from "../assets/images/icons/youtube";

const FooterNew = () => {
  const { width } = useWindowDimensions();
  const renderFooter = useMemo(() => {
    return width > 600 ? <ContentWithBorder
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
            <a href="https://www.instagram.com/richagoyalsikri/?hl=en" target="_blank" rel="noopener noreferrer">
              <InstaIcon fill={"#808080"} />
            </a>
            <a style={{}} href="https://www.linkedin.com/in/richa-goyal-sikri-172679191/?originalSubdomain=sg" target="_blank" rel="noopener noreferrer">
              <LinkedinIcon fill={"#808080"} />
            </a>
            <a style={{}} href="https://www.youtube.com/@richagoyalsikri" target="_blank" rel="noopener noreferrer">
              <YouTubeIcon fill={"#808080"} />
            </a>
          </div>
        </div>
      </div>
    </ContentWithBorder>
      :
      <div className="footer--content">
        <div className="footer--content--name">
          <div className="footer--content--name--fname">RICHA</div>
          <div className="footer--content--name--lname">GOYAL SIKRI</div>
        </div>
        <div className="footer--content--email">
          <a href="mailto:info@richa.com">
            INFO@RICHA.COM
          </a>
        </div>
        <div className="footer--content--social">
          <div className="footer--content--social--items">
            <a href="https://www.instagram.com/richagoyalsikri/?hl=en" target="_blank" rel="noopener noreferrer">
              <InstaIcon fill={"#808080"} />
            </a>
            <a style={{ marginLeft: "1rem" }} href="https://www.linkedin.com/in/richa-goyal-sikri-172679191/?originalSubdomain=sg" target="_blank" rel="noopener noreferrer">
              <LinkedinIcon fill={"#808080"} />
            </a>
            <a style={{ marginLeft: "1rem" }} href="https://www.youtube.com/@richagoyalsikri" target="_blank" rel="noopener noreferrer">
              <YouTubeIcon fill={"#808080"} />
            </a>
          </div>
        </div>
      </div>
  }, [width]);

  if (window.location.pathname === "/") return null;


  return (
    <footer className="footer">
      {renderFooter}
    </footer>
  );
};

export default FooterNew;
