import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";


import 'swiper/swiper-bundle.css';

export const ImageSlider = ({ images }: { images: string[] }) => {
    const img1 = images[0];
    const img2 = images[1];
    const img3 = images[2];


    return (
        <Swiper
            style={{
                marginBottom: "2rem"
            }}
            loop={true}
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            initialSlide={1}
            coverflowEffect={{
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
            }}
            modules={[EffectCoverflow]}
            className="mySwiper"
        >
            <SwiperSlide>
                <img src={img1} style={{ objectFit: "cover" }} />
            </SwiperSlide>
            <SwiperSlide>
                <img src={img2} style={{ objectFit: "cover" }} />
            </SwiperSlide>
            <SwiperSlide>
                <img src={img3} style={{ objectFit: "cover" }} />
            </SwiperSlide>
        </Swiper>
    )
}