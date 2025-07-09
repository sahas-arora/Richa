import whSmith from "../assets/images/book/shop/WHSmith_logo 3.png";
import blackwells from "../assets/images/book/shop/blackwells.png";
import waterstones from "../assets/images/book/shop/waterstones-logo-vector.png";
import amazonIn from "../assets/images/book/shop/amazonin.png";
import kinokuniya from "../assets/images/book/shop/logo_kinokuniya-Mami-Funahashi-scaled.png";
import ssef from "../assets/images/book/shop/ssef.png";
import gema from "../assets/images/book/shop/gem-a-instruments.png";
import barnesNobel from "../assets/images/book/shop/barnesNoble.png";

interface Vendor {
    name: string;
    icon: string; // path to SVG or image file
    link: string;
}

interface CountryVendors {
    [country: string]: Vendor[];
}

export const vendorData: CountryVendors = {
    'India': [
        {
            name: "Amazon India",
            icon: amazonIn,
            link: "https://www.amazon.in/"
        },
    ],
    'United Kingdom': [
        {
            name: "WH Smith",
            icon: whSmith,
            link: "https://www.whsmith.co.uk/"
        },
        {
            name: "Waterstones",
            icon: waterstones,
            link: "https://www.waterstones.com/"
        },
        {
            name: "Blackwell's",
            icon: blackwells,
            link: "https://blackwells.co.uk/"
        }
    ],
    'Thailand': [
        {
            name: "Kinokuniya",
            icon: kinokuniya,
            link: "https://www.asiabooks.com/"
        }
    ],
    'Singapore': [
        {
            name: "Kinokuniya",
            icon: kinokuniya,
            link: "https://www.asiabooks.com/"
        }
    ],
    'USA': [
        {
            name: "Barnes & Noble",
            icon: barnesNobel,
            link: "https://www.asiabooks.com/"
        }
    ],
    'Other Sources': [
        {
            name: "SSEF",
            icon: ssef,
            link: "https://www.whsmith.co.uk/"
        },
        {
            name: "GemA",
            icon: gema,
            link: "https://www.waterstones.com/"
        },

    ],
};
