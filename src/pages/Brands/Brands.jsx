import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

import amazon from "../../assets/brands/amazon.png";
import casio from "../../assets/brands/casio.png";
import moonstar from "../../assets/brands/moonstar.png";
import randstad from "../../assets/brands/randstad.png";
import star from "../../assets/brands/star.png";
import start_people from "../../assets/brands/start_people.png";
import { Autoplay } from "swiper/modules";

const BrandsLogos = [amazon, casio, moonstar, randstad, star, start_people];

const Brands = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-center mt-15">
        We've helped thousands of, sales teams
      </h2>
      <Swiper
        loop={true}
        slidesPerView={4}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      >
        {BrandsLogos.map((logo, index) => (
          <SwiperSlide key={index}>
            <img src={logo} alt={""} className="mt-5 mb-10" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Brands;
