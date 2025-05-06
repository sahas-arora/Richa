import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { articles } from "../data/articles";

import { ArticleColumn } from "../components/ArticleColumn";
import AnimatedContent from "../components/AnimatedContent";
import { SplitText } from "../components/SplitText";

import "../sass/pages/articles.scss";

export const Articles = (): JSX.Element => {
    const [expandedCategories, setExpandedCategories] = useState<
        Record<number, boolean>
    >({});
    const [isHovering, setIsHovering] = useState<boolean>(false);
    const [repeatAnimation, setRepeatAnimation] = useState<boolean>(false);

    const toggleCategory = (categoryId: number) => {
        setRepeatAnimation(true);
        setExpandedCategories((prev) => {
            const isCurrentlyExpanded = prev[categoryId];

            // Scroll only when collapsing
            if (isCurrentlyExpanded && categoryRefs.current[categoryId]) {
                categoryRefs.current[categoryId]?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }

            setRepeatAnimation(false);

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
                        className="articles-row-container"
                        key={category.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        ref={(el) => (categoryRefs.current[category.id] = el)}
                    >
                        <motion.h3
                            className="articles-container-heading-sub"
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            {category.name}
                        </motion.h3>

                        <AnimatedContent                        >
                            <div className="articles-row">
                                {category.articles
                                    .slice(
                                        0,
                                        expandedCategories[category.id]
                                            ? category.articles.length
                                            : 4
                                    )
                                    .map((article, i) => {
                                        const isNewItem = expandedCategories[category.id] && i >= 4;

                                        return (
                                            <motion.div
                                                key={article.id}
                                                className="article-column"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.02, delay: 0.05 }}
                                                // initial={{ opacity: 0 }}
                                                // animate={{ opacity: 1 }}
                                                // transition={{ duration: 0.02 }}
                                                whileHover={{ y: -10 }}
                                                style={{ padding: i % 4 === 0 ? "0px 0px" : "0px 20px" }}
                                            >
                                                <ArticleColumn article={article} articleKey={i} />
                                            </motion.div>
                                        );
                                    })}
                            </div>
                        </AnimatedContent>

                        {category.articles.length > 4 && (
                            <motion.p
                                className="articles-view-all-button"
                                onClick={() => toggleCategory(category.id)}
                                whileHover={{
                                    scale: 1.05,
                                    transition: { type: "spring", stiffness: 400 },
                                }}
                                whileTap={{ scale: 0.95 }}
                                onMouseEnter={() => setIsHovering(true)}
                                onMouseLeave={() => setIsHovering(false)}
                            >
                                {expandedCategories[category.id] ? "VIEW LESS" : "VIEW ALL"}
                            </motion.p>
                        )}
                    </motion.div>
                ))}
            </AnimatedContent>
        );
    }, [expandedCategories, repeatAnimation]);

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
            />

            <div className="articles-column-container">
                <AnimatePresence>{renderArticles}</AnimatePresence>
            </div>
        </motion.div>
    );
};
