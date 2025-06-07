import { useState, useMemo, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { articles } from "../data/articles";

import { ArticleColumn } from "../components/ArticleColumn";
import AnimatedContent from "../components/AnimatedContent";
import { SplitText } from "../components/SplitText";
import { useLocation } from "react-router-dom";
import { HoveredButton } from "../components/HoveredButton";

export const Articles = (): JSX.Element => {
  const [expandedCategories, setExpandedCategories] = useState<
    Record<number, boolean>
  >({});
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Give time for components to render
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // 100ms is usually safe, can tweak if needed
    }
  }, [location]);



  const toggleCategory = (categoryId: number) => {
    setExpandedCategories((prev) => {
      const isCurrentlyExpanded = prev[categoryId];

      // Scroll only when collapsing
      if (isCurrentlyExpanded && categoryRefs.current[categoryId]) {

        categoryRefs.current[categoryId]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return {
        ...prev,
        [categoryId]: !isCurrentlyExpanded,
      };
    });
  };



  const categoryRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const renderArticles = useMemo(() => {
    return (
      <AnimatedContent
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
        {articles.map((category, index) => (
          <motion.div
            id={category.name.toLowerCase().replace(/\s+/g, '-')}
            className="articles-row-container"
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            ref={(el) => (categoryRefs.current[category.id] = el)} // 👈 add this
          >
            <motion.h3
              className="articles-container-heading-sub"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {category.name}
            </motion.h3>

            <AnimatedContent>
              <div className="articles-row">
                {category.articles
                  .slice(
                    0,
                    4
                  )
                  .map((article, i) => {
                    const isNewItem = expandedCategories[category.id] && i >= 4;

                    return (
                      <motion.div
                        key={article.id}
                        className="article-column"
                        initial={isNewItem ? { opacity: 0, y: 0 } : false}
                        animate={isNewItem ? { opacity: 1, y: 0 } : false}
                        transition={{ duration: 0.02, delay: isNewItem ? 0.1 : 0.05 }}
                        whileHover={{ translateY: "-1rem" }}
                        style={{ padding: i % 4 === 0 ? "0" : "0px 20px" }}
                      >
                        <ArticleColumn article={article} />
                      </motion.div>
                    );
                  })}
              </div>
            </AnimatedContent>
            {
              expandedCategories[category.id] && (
                <AnimatedContent threshold={0}>
                  <div className="articles-row">
                    {category.articles
                      .slice(
                        4,
                        category.articles.length

                      )
                      .map((article, i) => {
                        const isNewItem = expandedCategories[category.id] && i >= 4;
                        return (
                          <motion.div
                            key={article.id}
                            className="article-column"
                            initial={isNewItem ? { opacity: 0, y: 0 } : false}
                            animate={isNewItem ? { opacity: 1, y: 0 } : false}
                            transition={{ duration: 0.02, delay: isNewItem ? 0.1 : 0.05 }}
                            whileHover={{ translateY: "-1rem" }}
                            style={{ padding: i % 4 === 0 ? "0" : "0px 20px" }}
                          >
                            <ArticleColumn article={article} />
                          </motion.div>
                        );
                      })}
                  </div>

                </AnimatedContent>

              )
            }

            {category.articles.length > 4 && (
              <div
                style={{
                  width: "10vw",
                  cursor: "pointer",
                  margin: "1rem 0 1rem 0",
                  // paddingBottom: "1rem",
                }}
              >
                <HoveredButton onClick={() => toggleCategory(category.id)} text={expandedCategories[category.id] ? "VIEW LESS" : "VIEW ALL"}
                  customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                  borderHeight="4vh" borderWidth="14rem"
                  textStyle={{
                    fontSize: "1.2rem",
                    color: "#C9B083",
                    height: "4vh",
                    marginBottom: 0,

                  }} />
              </div>
              // <motion.p
              //   className="articles-view-all-button"
              //   onClick={() => toggleCategory(category.id)}
              //   whileHover={{
              //     scale: 1.05,
              //     transition: { type: "spring", stiffness: 400 },
              //   }}
              //   whileTap={{ scale: 0.95 }}
              // // onMouseEnter={() => setIsHovering(true)}
              // // onMouseLeave={() => setIsHovering(false)}
              // >
              //   {expandedCategories[category.id] ? "VIEW LESS" : "VIEW ALL"}
              // </motion.p>
            )}
          </motion.div>
        ))}
      </AnimatedContent>
    );
  }, [expandedCategories]);

  return (
    <motion.div
      className="articles-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <SplitText
        text="ARTICLES"
        className="articles-container-heading"
        textAlign="left"
      />

      <div className="articles-column-container">
        {renderArticles}
      </div>
    </motion.div>
  );
};
