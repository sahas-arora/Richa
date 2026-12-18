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

// Every link goes to the book's own page (ISBN 9781035867844).
// WH Smith's high-street shops became TG Jones in 2025, so that row links there.
export const vendorData: CountryVendors = {
    'India': [
        {
            name: "Amazon India",
            icon: amazonIn,
            link: "https://www.amazon.in/dp/1035867842"
        },
    ],
    'United Kingdom': [
        {
            name: "WH Smith",
            icon: whSmith,
            link: "https://www.tgjonesonline.co.uk/product/richa-goyal-sikri/no-stone-unturned--the-hunt-for-african-gems-true-short-stories/11558225"
        },
        {
            name: "Waterstones",
            icon: waterstones,
            link: "https://www.waterstones.com/book/no-stone-unturned/richa-goyal-sikri/9781035867844"
        },
        {
            name: "Blackwell's",
            icon: blackwells,
            link: "https://blackwells.co.uk/bookshop/product/No-Stone-Unturned-by-Richa-Goyal-Sikri/9781035867844"
        }
    ],
    'Thailand': [
        {
            name: "Kinokuniya",
            icon: kinokuniya,
            link: "https://thailand.kinokuniya.com/bw/9781035867844"
        }
    ],
    'Singapore': [
        {
            name: "Kinokuniya",
            icon: kinokuniya,
            link: "https://singapore.kinokuniya.com/bw/9781035867844"
        }
    ],
    'USA': [
        {
            name: "Barnes & Noble",
            icon: barnesNobel,
            link: "https://www.barnesandnoble.com/w/no-stone-unturned-richa-goyal-sikri/1145638814?ean=9781035867844"
        }
    ],
    'Other Sources': [
        {
            name: "SSEF",
            icon: ssef,
            link: "https://www.ssef-instruments.ch/shop/no-stone-unturned-richi-goyal-sikri/"
        },
        {
            name: "GemA",
            icon: gema,
            link: "https://shop.gem-a.com/"
        },

    ],
};
