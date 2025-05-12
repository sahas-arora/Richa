import { articles } from "../../data/articles";
import { ArticleColumn } from "../../components/ArticleColumn";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import { motion } from "framer-motion";

import "../../sass/pages/articles.scss";
import "../../sass/pages/profile.scss";
import "../../sass/layout/book/media-coverage.scss";
import { HoveredButton } from "../../components/HoveredButton";


export const MediaCoverage = ({ renderArticleService, images }: { renderArticleService?: boolean; images?: string[] }) => {
  const mediaCoverageArticles = articles.filter(
    (category) => category.name === "No Stone Unturned"
  )[0];

  const diamondArticles = articles.filter((category) => category.name === "Diamonds")[0];

  if (renderArticleService) {
    return <div className="media-coverage-articles-container" style={{ marginTop: "25rem", borderBottom: "1px solid #cccccc" }}>
      <AnimatedContent>
        <div className="articles-row" style={{ marginBottom: "1rem" }}>
          {diamondArticles.articles.slice(0, 4).map((article, index) => {
            return (
              <motion.div
                key={article.id}
                className="article-column"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.02, delay: 0.05 }}
                whileHover={{ translateY: "-1rem" }}
              >
                <ArticleColumn article={article} key={index} img={images[index]} />
              </motion.div>
            )
          })}
        </div>


      </AnimatedContent>

      <div style={{
        marginTop: "2rem",
        marginBottom: "2rem",
        height: "4rem",
        padding: "0px 30px"
      }}>
        <HoveredButton buttonStyle={{ marginTop: "2rem" }} borderRadius="1rem" text="VIEW ALL" customStyle={{ fontSize: "1.5rem", color: "#C9B083" }} borderHeight="4vh" borderWidth="10vw" textStyle={{ fontSize: "1.5rem", color: "#C9B083", marginBottom: "2rem" }} />

      </div>

    </div>
  }

  return (
    <AnimatedContent className="media-coverage-container"
      initialOpacity={0}
      distance={10}
      delay={0}
      direction="vertical"
      reverse={false}
      config={{ tension: 80, friction: 30 }}
      animateOpacity
      scale={1}
      threshold={0.2}
    >
      <GradientText
        animationSpeed={2}
        className="profile--researchTitle"
        style={{ margin: "10rem auto 4rem auto" }}
      >
        MEDIA COVERAGE
      </GradientText>
      <div className="media-coverage-articles-container">
        <AnimatedContent>
          <div className="articles-row">

            {mediaCoverageArticles.articles.slice(0, 4).map((article, index) => {
              return (
                <motion.div
                  key={article.id}
                  className="article-column"
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.02, delay: 0.05 }}
                  whileHover={{ translateY: "-1rem" }}
                >
                  <ArticleColumn article={article} key={index} />
                </motion.div>
              )
            })}
          </div>


        </AnimatedContent>

        <AnimatedContent>
          <div className="articles-row" style={{ marginBottom: "-1rem" }}>
            {mediaCoverageArticles.articles.slice(4, 8).map((article, index) => {
              return (
                // <AnimatedContent className="article-column">
                <motion.div
                  key={article.id}
                  className="article-column"
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.02, delay: 0.05 }}
                  whileHover={{ translateY: "-1rem" }}
                  style={{ marginTop: "-2rem", paddingLeft: index % 4 === 0 && 0 }}
                >
                  <ArticleColumn article={article} key={index} />
                </motion.div>
              )
            })}
          </div>
        </AnimatedContent>

        <div style={{
          marginBottom: "2rem",
          height: "4rem",
        }}>
          <HoveredButton buttonStyle={{ marginTop: "2rem", border: "1px solid red" }} borderRadius="1rem" text="VIEW ALL" customStyle={{ fontSize: "1.5rem", color: "#C9B083" }} borderHeight="4vh" borderWidth="10vw" textStyle={{ fontSize: "1.5rem", color: "#C9B083", marginBottom: "2rem" }} />

        </div>

      </div>
    </AnimatedContent>
  );
};
