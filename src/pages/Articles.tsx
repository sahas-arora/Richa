import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { articles } from "../data/articles";

import { ArticleColumn } from "../components/ArticleColumn";
import AnimatedContent from "../components/AnimatedContent";
import { SplitText } from "../components/SplitText";
import { useLocation } from "react-router-dom";
import { HoveredButton } from "../components/HoveredButton";
import useWindowDimensions from "../hooks/useWindowDimensions";

const articleCategories = ["Diamonds", "Gemstones", "Jewellery", "No Stone Unturned"];

enum ArticleCategories {
  diamonds = "Diamonds",
  gemstones = "gemstones",
  jewellery = "jewellery",
  NoStoneUnturned = "No Stone Unturned"
}

export const Articles = (): JSX.Element => {
  const { width } = useWindowDimensions();
  const [expandedCategories, setExpandedCategories] = useState<
    Record<number, boolean>
  >({});
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const [currentTab, setCurrentTab] = useState<ArticleCategories>(ArticleCategories.diamonds);

  const formatHash = useCallback((hash: string) => {
    return hash
      .replace("#", "")
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }, []);

  useEffect(() => {
    if (currentTab && width < 600) {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      })
    }
  }, [currentTab, width]);

  console.log("Format hash!! ", currentTab);

  // useEffect(() => {
  //   if (currentTab && width > 600 && categoryRefs.current[]) {

  //   }
  // }, [currentTab, location.hash, width]);



  // useEffect(() => {
  //   if (location.hash) {
  //     // Give time for components to render
  //     setCurrentTab(formatHash(location.hash) as typeof currentTab);
  //   }
  // }, [formatHash, location, setCurrentTab]);
  useEffect(() => {
    if (location.hash) {
      const formatted = formatHash(location.hash) as typeof currentTab;
      setCurrentTab(formatted);

      // ⏳ wait for articles to render before scrolling
      setTimeout(() => {
        const targetId = location.hash.replace("#", "");
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }, 300); // small delay to allow render
    }
  }, [location, formatHash]);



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
        threshold={width > 600 ? 0.2 : 0}
      >
        {articles.map((category, index) => {
          return width > 600 || category.name === currentTab
            ?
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
                        >
                          <ArticleColumn article={article} />
                          {/* <ArticleColumnUpdated article={article} /> */}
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
                            // style={{ padding: i % 4 === 0 ? "0" : "0px 20px" }}
                            >
                              {/* <ArticleColumnUpdated article={article} /> */}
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
              )}
            </motion.div>
            : null
        })}
      </AnimatedContent>
    );
  }, [currentTab, expandedCategories, width]);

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
      {width < 600 && <div className="book-nav-wrapper-2"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        style={{
          position: "sticky",
          width: "90vw",
          top: "2.5%",
          flexDirection: width > 600 ? "row" : "column"
        }}>
        <div className="book-nav-text-container"
        >
          <div className="book-nav-text-wrapper"
            style={{
              display: "flex",
              flexDirection: width > 600 ? "row" : "column",
              justifyContent: "center",
              width: "100%",
              padding: isOpen && width < 600 && "1rem"

            }}>

            {width < 600 && !isOpen
              ?
              <h2>{currentTab}</h2>
              :
              articleCategories.map((article, index) => {
                return (
                  <h2 onClick={() => {
                    setCurrentTab(article as typeof currentTab);
                    setIsOpen(false);
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth"
                    })
                  }} key={index}>
                    <a
                      style={{
                        fontFamily: "azo-sans-web, sans-serif",
                        fontWeight: currentTab === article ? "700" : "400",
                        color: currentTab === article ? "#C9B083" : "inherit",
                      }}
                    >
                      {article}
                    </a>
                  </h2>
                );
              })}

          </div>
          {/* <svg style={{
                            display: "none"
                        }}></svg> */}
        </div>
      </div>}
      {/* {isOpen && <div style={{ height: "3rem" }} />} */}

      <div className="articles-column-container">
        {renderArticles}
      </div>
    </motion.div>
  );
};
