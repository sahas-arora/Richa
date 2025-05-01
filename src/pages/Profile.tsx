import React from "react";

import richa_profile_img from "../assets/images/profile/richa_profile.png";
import richa_profile_short from "../assets/images/profile/richa_profile_shot.png";
import journey_begins_left from "../assets/images/profile/profile_journey_begins_1.webp";
import profile_more_1 from "../assets/images/profile/profile_more_images_1.jpg";
import profile_more_2 from "../assets/images/profile/profile_more_images_2.png";
import profile_last_para from "../assets/images/profile/profile_last_para.png";

import "../sass/main.scss";

const journey_begins_right = new URL("../assets/images/profile/profile_journey_begins_2.jpg", import.meta.url).href;

export const Profile = (): React.JSX.Element => {

    return (
        <div className="profile">
            <h1 className="profile-heading">PROFILE</h1>

            <img src={richa_profile_img} alt="Richa Goyal Sikri" className="profile-image" />

            <h2 className="profile-heading-sub">
                FROM TRAVEL ENTHUSIAST TO GEMSTONE STORYTELLER
            </h2>

            <div className="profile-background-container">
                <h3>BACKGROUND</h3>
                <div className="profile-background-container-row">
                    <p>
                        Richa began her career in the travel and tourism industry, spending over two decades as a
                        second-generation entrepreneur, in one of Asia's largest companies in aviation, and luxury travel, STIC
                        Travel Group. An MBA with a specialisation in marketing, her work involved conceptualising and
                        executing business plans for brands STIC exclusively managed in India, like Virgin Atlantic Airways,
                        Holland America Cruises, United Airlines, Wyndham Hotels & Resorts to name a few.
                    </p>
                    <img src={richa_profile_short} alt="Richa" className="profile-background-container-row-image" />
                </div>
            </div>

            <div className="profile-journey-begins">
                <div className="profile-journey-begins-left">
                    <img src={journey_begins_left} className="profile-journey-begins-left-image" />

                    <div className="profile-journey-begins-left-container">
                        <h3>THE JOURNEY BEGINS</h3>
                        <p>
                            A connoisseur of gems and jewellery (and given her
                            tourism background), Richa started curating and executing 'Gem Journeys' to mines, manufacturing hubs, artist
                            studios, and museums in 2014. The objective: to learn and
                            become a more discerning collector. The success of her
                            first trip led to more with gem-enthusiasts from around the
                            world who joined her adventures.
                        </p>
                    </div>
                </div>
                <div className="profile-journey-begins-right">
                    <img src={journey_begins_right} className="profile-journey-begins-right-image" />
                </div>
            </div>

            <div className="profile-more-images">
                <img src={profile_more_1} className="profile-more-images-1" />
                <img src={profile_more_2} className="profile-more-images-2" />
            </div>

            <div className="profile-last-para">
                <div className="profile-last-para-left">
                    <h3>
                        RESEARCH-LED WRITING, EDUCATION & STORYTELLING
                    </h3>
                    <p>
                        Laterally, she began researching jewellery design history, enrolled in
                        a GIA course, documenting her bespoke experiences and learnings
                        on Instagram in 2017. Her efforts led to organic, content driven
                        growth, fetching high scores on social media audits, and a curated
                        audience of ~64,800 on Insta.
                    </p>

                    <p>
                        Her style of education via storytelling garnered interest, and
                        engagement for content creation with key press and industry
                        stakeholders. Notable ones include, Gemfields, Robb Report, Art
                        Science Museum (Singapore), Rapaport magazine, Vogue, World
                        Emerald Symposium (Colombia), Natural Diamond Council.
                    </p>

                    <p>
                        In 2020, Richa was commissioned by Gemfields to write a
                        collection of short adventure stories based on actual events related
                        to coloured gems from Africa. The book - <b> NO STONE UNTURNED:
                            THE HUNT FOR AFRICA GEMS </b> - is slated for publication in the UK
                        in November 2023.
                    </p>

                    <h3>
                        BUY NOW
                    </h3>
                </div>
                <div className="profile-last-para-right">
                    <img src={profile_last_para} className="profile-last-para-right-image" />
                </div>


            </div>

            <div className="profile-last-row">
                <h2>RICHA GOYAL SIKRI</h2>

            </div>
        </div>
    )
}