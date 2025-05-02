import React from "react";
import { BookHeader } from "./BookHeader";
import { BookIntro } from "./BookIntro";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro.png";

import "../../sass/pages/book.scss";

export const Book = () => {
    return (
        <div className="book-container">
            <BookHeader />
            <BookIntro />
            <MediaCoverage />
            <img src={book_outro} className="book-container-outro" />
        </div>
    )
}