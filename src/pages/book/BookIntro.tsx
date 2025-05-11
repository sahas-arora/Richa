import book_intro from "../../assets/images/book/intro/book_intro.png";
import AnimatedContent from "../../components/AnimatedContent";

export const BookIntro = () => {


  return (
    <div className="campaigns-intro">

      <AnimatedContent className="campaigns-intro--image book-intro-img"
        config={
          {
            tension: 40,
            friction: 25
          }
        }
      >
        <div style={{ position: "relative", backgroundImage: `url(${book_intro})`, height: "90vh", width: "90vw", backgroundSize: "contain", backgroundRepeat: "no-repeat" }}>
        </div>
      </AnimatedContent>
    </div>
  );
};
