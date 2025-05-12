import book_intro from "../../assets/images/book/intro/book_reveal.png";
import AnimatedContent from "../../components/AnimatedContent";

export const BookIntro = () => {


  return (
    <AnimatedContent className="campaigns-intro--image"
      config={
        {
          tension: 40,
          friction: 25
        }
      }
    >
      <img style={{ height: "100vh", width: "100vw", objectFit: "contain", padding: "2rem 0" }} src={book_intro} />
    </AnimatedContent>
  );
};
