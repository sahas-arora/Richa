import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { articles } from "../data/articles";
import "../sass/main.scss";
import { ImageWithBorder } from "../components/Image";
import SvgButton from "../components/BorderedButton";
import { ArticleColumn } from "../components/ArticleColumn";

export const Articles = (): JSX.Element => {
    const [expandedCategories, setExpandedCategories] = useState<Record<number, boolean>>({});
    const [isHovering, setIsHovering] = useState<boolean>(false);

    const toggleCategory = (categoryId: number) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    };

    const renderReadMore = useMemo(() => {
        return isHovering ? <SvgButton>
            <p style={{ textDecoration: "none", color: "#C9B083", marginTop: "0", fontSize: "1rem" }}>
                READ MORE
            </p>
        </SvgButton> : <p style={{ textDecoration: "none", color: "#cccccc", marginTop: "0", fontSize: "1rem", transition: "0.1s all ease-in" }}>
            READ MORE
        </p>
        // return <p>READ MORE</p>
    }, [isHovering]);

    const renderArticles = useMemo(() => {
        return (
            <>
                {articles.map((category, index) => (
                    <motion.div
                        className="articles-row-container"
                        key={category.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                    >
                        <motion.h3
                            className="articles-container-heading-sub"
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            {category.name}
                        </motion.h3>

                        <div className="articles-row">
                            {category.articles
                                .slice(0, expandedCategories[category.id] ? category.articles.length : 4)
                                .map((article, i) => <ArticleColumn article={article} key={i} />)
                            }
                        </div>

                        {category.articles.length > 4 && (
                            <motion.p
                                className="articles-view-all-button"
                                onClick={() => toggleCategory(category.id)}
                                whileHover={{
                                    scale: 1.05,
                                    transition: { type: "spring", stiffness: 400 }
                                }}
                                whileTap={{ scale: 0.95 }}
                                onMouseEnter={() => setIsHovering(true)}
                                onMouseLeave={() => setIsHovering(false)}
                            >
                                {expandedCategories[category.id] ? 'VIEW LESS' : 'VIEW ALL'}
                            </motion.p>
                        )}
                    </motion.div>
                ))}
            </>
        );
    }, [expandedCategories, renderReadMore]);

    return (
        <motion.div
            className="articles-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <motion.h1
                className="articles-container-heading"
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100 }}
            >
                ARTICLES
                <div className="overlay-heading"></div>
            </motion.h1>

            <div className="articles-column-container">
                <AnimatePresence>
                    {renderArticles}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};