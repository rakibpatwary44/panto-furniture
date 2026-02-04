import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import 'swiper/css/navigation';
import { Pagination } from "swiper/modules";
import { reviews } from "../../Utils/Review";
import Rating from "../../Components/Rating";
import { Navigation } from "swiper/modules";

const Testimonials = () => {
  return (
    <section className="max-w-screen-3xl container mx-auto py-6 px-4 ">
      <div className="text-center">
        <h3 className="uppercase text-lg font-semibold text-amber-400 mb-3">
          T e s t i m o n i a l s
        </h3>
        <h1 className="text-3xl capitalize font-bold mb-4 ">
          Our Client Reviews
        </h1>
      </div>
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        breakpoints={{
          "@0.75": {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          "@1.00": {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          "@1.50": {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        {reviews.map((review, index) => (
          <SwiperSlide
            className="bg-no-repeat bg-cover rounded-lg"
            key={index}
            style={{ backgroundImage: `url(${review.coverImg})` }}
          >
            <div className="md:h-[450px] h-screen flex items-center justify-center mb-4">
              <div className="mt-16 mb-5 bg-white border rounded-xl md:w-4/5 w-full p-4 relative">
                <img
                  src={review.image}
                  alt=""
                  className="size-20 absolute -top-8 left-1/2 -translate-x-1/2 ring-1  ring-amber-500 rounded-full object-cover  "
                />
                <div className="mt-16 text-center">
                  <h3 className="text-lg font-semibold dark:text-black">
                    {review.name}
                  </h3>
                  <p className="mb-3 dark:text-black">Verified Customer</p>
                  <p className="text-gray-500 dark:text-black mb-2">
                    {review.review}
                  </p>
                  <div className="w-full mx-auto mb-2 flex items-center justify-center text-center">
                    <Rating rating={review.rating} />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
