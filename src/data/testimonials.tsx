import testimonial_1_desktop from "../assets/images/testimonials/testimonial_alex_popov.png";
import testimonial_2_desktop from "../assets/images/testimonials/testimonial_daniel_nyfeler.png";
import testimonial_3_desktop from "../assets/images/testimonials/testimonial_feriel_zerouki.png";
import testimonial_4_desktop from "../assets/images/testimonials/testimonial_ronny_totah.png";
import useWindowDimensions from "../hooks/useWindowDimensions";

import testimonial_1_mobile from "../assets/images/testimonials/mobile/testimonial_1_mobile.png";
import testimonial_2_mobile from "../assets/images/testimonials/mobile/testimonial_2_mobile.png";
import testimonial_3_mobile from "../assets/images/testimonials/mobile/testimonial_3_mobile.png";
import testimonial_4_mobile from "../assets/images/testimonials/mobile/testimonial_4_mobile.png";


export const useTestimonials = () => {

    const { width } = useWindowDimensions();

    return [
        {
            img: "",
            designations: [
                "Chief Executive Officer, GEMFIELDS",
            ],
            name: "Sean Gilbertson",
            text: [
                <>
                    "I have had the pleasure of knowing Richa Goyal Sikri since 2016 and, over the years, I've witnessed her evolution into <span style={{ color: "white" }}>one of the most thoughtful and influential voices in the world of gemstones and jewellery.</span>Richa possesses that rare ability to unearth the soul of a story —capturing not just facts, but the essential spirit of the people, places and principles that shape our industry.
                </>,
                <>
                    Her <span style={{ color: "white", fontWeight: 300 }}>visit to the Kagem emerald mine in Zambia in 2019 — a site Gemfields co-owns alongside the Zambian Government — was particularly memorable.</span>She approached the experience with curiosity, depth and respect, engaging not only with the operational aspects but also with the community and cultural nuances that define the mine's significance.`,
                </>,
                <>
                    It's this unique blend of <span style={{ color: "white", fontWeight: 300 }}>sensitivity, rigour and storytelling</span> flair that made her the natural choice to author 'No Stone Unturned: The Hunt for African Gems', a project very close to our hearts. Richa's <span style={{ color: "white", fontWeight: "300" }}>voice is both informed and inspiring </span> and we are proud to have had her conjure her magic with these stories. She represents the best of what modern journalism can be: principled, perceptive and powerful."
                </>
            ]
        },
        {
            img: width > 600 ? testimonial_1_desktop : testimonial_1_mobile,
            designations: [
                "Chief Executive Officer, GEMFIELDS",
                "Chairman, Doha International Diamond & Gem Conference",
                "Founder & CEO, The World Diamond Museum",
                "Founder & CEO, AP Diamond Consult",
                "Former President, Moscow Diamond Bourse"
            ],
            name: "Alex Popov",
            text: [
                <>
                    “I first met Richa Goyal Sikri nine years ago, when she was a curious observer at the conference in Mumbai. Since then, I've watched with admiration as she developed from a <span style={{ color: "white", fontWeight: 300 }}>passionate connoisseur into one of the most insightful and influential voices in our industry.</span> Her journey has been <span style={{ color: "white", fontWeight: 300 }}>
                        nothing short of remarkable.
                    </span>
                </>,
                <>
                    At the inaugural Doha International Diamond & Gemstone Conference in January 2025,<span style={{ color: "white", fontWeight: 300 }}>
                        Richa moderated the panel “Coloured Gemstones and Pearls: New Horizons.”
                    </span>
                    &nbsp;Her <span style={{ color: "white", fontWeight: "300" }}>
                        session&nbsp;
                    </span>
                    was a masterclass in <span style={{ color: "white", fontWeight: "300" }}>
                        clarity and engagement,
                    </span>
                    weaving together perspectives on mining, value addition, marketing, and emerging projects with the finesse of a storyteller. She brought out the best in her panellists, creating a dialogue that was both thought-provoking and solutions-oriented.
                </>,
                <>
                    What sets Richa apart is her ability to bridge worlds. Coming from outside the traditional industry, she carries no baggage—only a <span style={{ color: "white", fontWeight: "300" }}>fresh lens and a deep respect for the craft.</span> She challenges us to think differently, to see beyond convention, and to embrace the future with creativity and courage.
                </>,
                <>
                    In my 30+ years in this field, I have rarely met such intellect and dedication. But more importantly, I consider her a friend of the industry—someone who uplifts, questions, and inspires. We are fortunate to have her voice in our global conversation.”            </>
            ]
        },
        {
            img: width > 600 ? testimonial_2_desktop : testimonial_2_mobile,
            designations: [
                "PhD, Managing Director, Gübelin Gem Lab",
            ],
            name: "Dr. Daniel Nyfeler",
            text: [
                <>
                    “It was in 2017 in Jaipur when I first met Richa—then a newcomer to the world of colored gemstones, but clearly a sharp mind, eager to immerse herself in the complexities of our industry. Just a year later, at the Emerald Symposium in Bogotá, she delivered a memorable speech on how our industry can harness the power of social media. Even from the beginning, it was evident that Richa was captivated not only by the beauty of gems, but also by the people and the stories hidden behind every gemstone.”
                </>,
                <>
                    Within just a few years, Richa has become an <span style={{ color: "white", fontWeight: "300" }}>
                        invaluable voice in our field, delivering well-researched articles and presentations,
                    </span>
                    and helping to foster the transparency that is finally taking hold in our industry. She is unafraid to dive into the scientific details inherent in the most advanced technologies, and has a remarkable ability to extract and communicate the essence most relevant to her audience.</>,
                <>Last September in Hong Kong, she graciously accepted the role of moderator for our panel event on the application of AI in the gemstone and jewellery industry. Richa's <span style={{ color: "white", fontWeight: "300" }}>meticulous preparation</span> ensured the event was not only <span style={{ color: "white", fontWeight: "300" }}>relevant and highly informative, </span> but also engaging and relaxed—qualities that made a real difference to both panelists and audience.</>,
                <>Personally, I appreciate her straightforward communication and keep enjoying the privilege of casually exchanging ideas and thoughts with such a well-connected and insightful member of our industry. I look forward to many more collaborations in the future.”</>
            ]
        },
        {
            img: width > 600 ? testimonial_3_desktop : testimonial_3_mobile,
            designations: [
                "Co-founder, GemGenève; Partner, Horovitz & Totah",
            ],
            name: "Ronny Totah",
            text: [
                <>
                    “I have had the pleasure of knowing Richa Goyal Sikri since 2016, and over the years, she has become
                    <span style={{ color: "white", fontWeight: "300" }}> an integral part of the GemGenève family. </span>
                    Her storytelling campaigns for our show have been both imaginative and impactful, capturing the essence of our exhibitors and the spirit of the event. Richa has also delivered insightful talks and
                    <span style={{ color: "white", fontWeight: "300" }}> moderated thought-provoking panel discussions at GemGenève,</span> including sessions on her new book <span style={{ color: "white", fontWeight: "300" }}>(No Stone Unturned) and the historical significance of coloured gemstones.</span>
                </>,

                <>
                    Beyond her professional contributions, Richa's genuine passion for the gem and jewellery community shines through in all she does. Her strong work ethic, coupled with her warm and engaging personality, makes her a cherished collaborator. Her features on our jewels further showcase her deep appreciation for the artistry in our field.
                    Richa's inner light and dedication to our industry are truly inspiring. <span style={{ color: "white", fontWeight: "300" }}>I wholeheartedly endorse her and look forward to her continued contributions to the world of gems and jewellery.”</span>
                </>
            ]
        },

        {
            img: width > 600 ? testimonial_4_desktop : testimonial_4_mobile,
            designations: [
                "Chief trade and Industry officer De Beers and President of World Diamond Council",
            ],
            name: "Feriel Zerouki",
            text: [
                <>
                    “I first met Richa when I launched GemFair, at a time when many were quick to judge and dismiss. She chose curiosity over cynicism, asked the right questions, and offered encouragement grounded in understanding. Years later, her commitment to fairness and her use of storytelling to educate continues to make her a trusted voice in our industry.”
                </>,
            ]
        }
    ]

} 
