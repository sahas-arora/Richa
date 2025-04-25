// import { useMemo } from "react";
// import { articles } from "../data/articles";

// import "../sass/main.scss";
// import { ImageWithBorder } from "../components/Image";



// export const Articles = (): JSX.Element => {
//     const [expandedCategories, setExpandedCategories] = useState<Record<number, boolean>>({});

//     const toggleCategory = (categoryId: number) => {
//         setExpandedCategories(prev => ({
//             ...prev,
//             [categoryId]: !prev[categoryId]
//         }));
//     };


//     const renderArticles = useMemo(() => {
//         return (
//             <>
//                 {articles.map(article => (
//                     <div className="articles-row-container">
//                     <h3 className="articles-container-heading-sub" key={article.id}>
//                         {article.name}
//                     </h3>
//                     <div className="articles-row">
//                     {article.articles.map((article) => {
//                         return (
//                             <div key={article.id} className="article-column">
//                                 <ImageWithBorder img={article.img} />
//                                 <h4>{article.publisher}</h4>
                                
            
//                                 <div className="article-info-container">
//                                     <h3>{article.label}</h3>
//                                     <p>READ MORE</p>
//                                 </div>
//                             </div>
//                         )
//                     })}  
//                     </div>
//                     <p className="articles-view-all-button">VIEW ALL</p>
//                     </div>
//                 ))}
//             </>
//         )
//     }, []);

//     return (
//         <div className="articles-container">
//             <h1 className="articles-container-heading">
//                 ARTICLES
//             </h1>
//             <div className="articles-column-container">
//                 {renderArticles} 
//             </div>
//         </div>
//     )
// }

import { useState, useMemo } from "react";
import { articles } from "../data/articles";
import "../sass/main.scss";
import { ImageWithBorder } from "../components/Image";

export const Articles = (): JSX.Element => {
    const [expandedCategories, setExpandedCategories] = useState<Record<number, boolean>>({});

    const toggleCategory = (categoryId: number) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    };

    const renderArticles = useMemo(() => {
        return (
            <>
                {articles.map(category => (
                    <div className="articles-row-container" key={category.id}>
                        <h3 className="articles-container-heading-sub">
                            {category.name}
                        </h3>
                        <div className="articles-row">
                            {category.articles
                                .slice(0, expandedCategories[category.id] ? category.articles.length : 4)
                                .map((article) => (
                                    <div key={article.id} className="article-column">
                                        <ImageWithBorder img={article.img} height="15vh" />
                                        <h4>{article.publisher}</h4>
                                        <div className="article-info-container">
                                            <h3>{article.label}</h3>
                                            <p>READ MORE</p>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                        {category.articles.length > 4 && (
                            <p 
                                className="articles-view-all-button"
                                onClick={() => toggleCategory(category.id)}
                            >
                                {expandedCategories[category.id] ? 'VIEW LESS' : 'VIEW ALL'}
                            </p>
                        )}
                    </div>
                ))}
            </>
        );
    }, [expandedCategories]);

    return (
        <div className="articles-container">
            <h1 className="articles-container-heading">
                ARTICLES
            </h1>
            <div className="articles-column-container">
                {renderArticles} 
            </div>
        </div>
    );
};