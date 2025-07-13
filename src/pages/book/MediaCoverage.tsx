import { articles } from "../../data/articles";
import { ArticleColumn } from "../../components/ArticleColumn";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import { motion } from "framer-motion";
import "../../sass/pages/articles.scss";
import "../../sass/pages/profile.scss";
import "../../sass/layout/book/media-coverage.scss";
import { HoveredButton } from "../../components/HoveredButton";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import useWindowDimensions from "../../hooks/useWindowDimensions";


export const MediaCoverage = ({ renderArticleService, images }: { renderArticleService?: boolean; images?: string[]; }) => {

  const navigate = useNavigate();
  const { width } = useWindowDimensions();

  const mediaCoverageArticles = articles.filter(
    (category) => category.name === "No Stone Unturned"
  )[0];
  const [expandArticles, setExpandArticles] = useState(false);

  const diamondArticles = articles.filter((category) => category.name === "Diamonds")[0];

  if (renderArticleService) {
    return <div style={{ borderBottom: "1px solid #cccccc" }}>
      <AnimatedContent className="media-coverage-articles-container">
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


      <div
        style={{
          width: "10vw",
          cursor: "pointer",
          margin: "3rem 0 1rem 0"
        }}
      >
        <HoveredButton onClick={() => {
          navigate("/articles");
          window.scrollTo({
            top: 0,
            behavior: "instant",
          });
        }} borderRadius="1rem" text="VIEW ALL"
          customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
          borderHeight="4vh" borderWidth="14rem"
          textStyle={{
            fontSize: "1.2rem",
            color: "#C9B083",
            height: "4vh",
            marginBottom: 0,
          }} />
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
        style={{ margin: width > 600 ? "10rem auto 4rem auto" : "3rem auto" }}
      >
        MEDIA COVERAGE
      </GradientText>
      <div className="media-coverage-articles-container">
        <AnimatedContent>
          <div className="articles-row" style={{ marginTop: 0 }}>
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
        {/* 
        <AnimatedContent>
          <div className="articles-row" >
            {mediaCoverageArticles.articles.slice(4, 8).map((article, index) => {
              return (
                <motion.div
                  key={article.id}
                  className="article-column"
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.02, delay: 0.05 }}
                  whileHover={{ translateY: "-1rem" }}
                  style={{ marginTop: "-2rem", padding: "0rem" }}
                >
                  <ArticleColumn labelWidth="80%" article={article} key={index} />
                </motion.div>
              )
            })}
          </div>
        </AnimatedContent> */}

        {expandArticles &&
          <AnimatedContent delay={0}>

            <div className="articles-row">
              {mediaCoverageArticles.articles.slice(4, mediaCoverageArticles.articles.length).map((article, index) => {
                return (
                  // <AnimatedContent className="article-column">
                  <motion.div
                    key={article.id}
                    className="article-column"
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.02, delay: 0.05 }}
                    whileHover={{ translateY: "-1rem" }}
                    style={{ marginTop: "-2rem", padding: "0rem" }}
                  >
                    <ArticleColumn article={article} key={index} />
                  </motion.div>
                )
              })}
            </div>
          </AnimatedContent>

        }

        <div
          style={{
            width: "10vw",
            cursor: "pointer",
            margin: "1rem 0 1rem 0",
            // paddingBottom: "1rem",
          }}
        >
          <HoveredButton onClick={() => setExpandArticles(prevState => !prevState)} text={expandArticles ? "VIEW LESS" : "VIEW ALL"}
            customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
            borderHeight="4vh" borderWidth="14rem"
            textStyle={{
              fontSize: "1.2rem",
              color: "#C9B083",
              height: "4vh",
              marginBottom: 0,

            }} />
        </div>

      </div>
    </AnimatedContent>
  );
};
