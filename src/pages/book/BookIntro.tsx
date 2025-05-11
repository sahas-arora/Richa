import book_intro from "../../assets/images/book/intro/book_intro.png";
import AnimatedContent from "../../components/AnimatedContent";

export const BookIntro = () => {


  return (
    <div className="campaigns-intro">

      <AnimatedContent className="campaigns-intro--image"
        config={
          {
            tension: 40,
            friction: 25
          }
        }
      >
        <img style={{ width: "100vw", height: "100vh", padding: "0 2rem 0 2rem" }} src={book_intro} />
      </AnimatedContent>
    </div>
  );
};
