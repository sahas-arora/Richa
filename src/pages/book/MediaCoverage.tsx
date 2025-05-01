import React from "react";
import { articles } from "../../data/articles";
import { ArticleColumn } from "../../components/ArticleColumn";

import "../../sass/layout/book/media-coverage.scss";

export const MediaCoverage = () => {

    const mediaCoverageArticles = articles.filter(category => category.name === "No Stone Unturned")[0];

    console.log("Media ", mediaCoverageArticles);

    return (
        <div className="media-coverage-container">
            <h1>MEDIA COVERAGE</h1>
            <div className="media-coverage-articles-container">
                {
                    mediaCoverageArticles.articles
                        .slice(0, 8)
                        .map((article, index) => {
                            return <ArticleColumn article={article} key={index} />
                        })
                }
            </div>
        </div>
    )
};