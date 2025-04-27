import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { articles } from "../data/articles";
import "../sass/main.scss";
import { ImageWithBorder } from "../components/Image";
import SvgButton from "../components/BorderedButton";

export const Articles = (): JSX.Element => {
    const [expandedCategories, setExpandedCategories] = useState<Record<number, boolean>>({});
    const [isHovering, setIsHovering] = useState<boolean>(false);

    const toggleCategory = (categoryId: number) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    };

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
                                .map((article) => (
                                    <motion.div 
                                        key={article.id} 
                                        className="article-column"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.02 }}
                                        whileHover={{ y: -15 }}
                                    >
                                        <ImageWithBorder 
                                            img={article.img} 
                                            borderHeight="14vh" 
                                            borderWidth="10rem"  
                                            borderRadius="20px"
                                        />
                                        <h4>{article.publisher}</h4>
                                        <motion.div 
                                            className="article-info-container"
                                            whileHover={{ 
                                                transition: { duration: 0.02 }
                                            }}
                                        >
                                            <h3>{article.label}</h3>
                                            <div style={{ marginTop: "2rem"}}>
                                                <SvgButton>
                                                    <p>Read More</p>
                                                </SvgButton>

                                            </div>
                                            {/* <motion.p
                                                className="read-more-button"
                                                whileHover={{ 
                                                    letterSpacing: '1px',
                                                    transition: { duration: 0.2 }
                                                }}
                                            >
                                                READ MORE
                                            </motion.p> */}
                                        </motion.div>
                                    </motion.div>
                                ))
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
                                onMouseLeave={() =>  setIsHovering(false)}
                            >
                                {expandedCategories[category.id] ? 'VIEW LESS' : 'VIEW ALL'}
                            </motion.p>
                        )}
                    </motion.div>
                ))}
            </>
        );
    }, [expandedCategories]);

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
            </motion.h1>
            <div className="articles-column-container">
                <AnimatePresence>
                    {renderArticles} 
                </AnimatePresence>
            </div>
        </motion.div>
    );
};