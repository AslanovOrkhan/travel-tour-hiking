import { Link } from "react-router-dom";
import { useId, useState } from "react";
import textImageOne from "../../../../public/assets/images/hiking-slider-text-1.png";
import textImageTwo from "../../../../public/assets/images/hiking-slider-text-2-1.png";
import TourSearch from "../../../components/client/TourSearch";
import FeatureCard from "../../../components/client/FeatureCard";
import binocular from "../../../../public/assets/icons/binoculars.png";
import { FaArrowRightLong } from "react-icons/fa6";
import climbingIcon from "../../../../public/assets/icons/clibing.png";
import knifeIcon from "../../../../public/assets/icons/knife.png";
import mapIcon from "../../../../public/assets/icons/map.png";
import backpackIcon from "../../../../public/assets/icons/backpack.png";
import mountainBg from "../../../../public/assets/images/mountain-bg-2-2.jpg";
import backpacktwo from "../../../../public/assets/icons/backpacktwo.png";
import mountainBgTwo from "../../../../public/assets/images/mountian-2.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { FaArrowLeftLong } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/pagination";
import TourCard from "../../../components/client/TourCard";
import CustomerReviewCard from "../../../components/client/CustomerReviewCard";
import type { TourCardProps } from "../../../types/tour-card";
import type { CustomerReviewCardProps } from "../../../types/customer-review-card";
import tourImageOne from "../../../../public/assets/images/cardimage2.jpg";
import tourImageTwo from "../../../../public/assets/images/cardimage3.jpg";
import tourImageThree from "../../../../public/assets/images/cardimage4.jpg";
import { useCountUp } from "react-countup";
import reviewAvatarOne from "../../../../public/assets/images/users1.jpg";
import reviewAvatarTwo from "../../../../public/assets/images/users2.jpg";
import reviewAvatarThree from "../../../../public/assets/images/personnel-1-550x500.jpg";

const popularTours: TourCardProps[] = [
  {
    image: tourImageOne,
    title: "Switzerland Hiking the Matterhorn",
    duration: "5 Days / 4 Nights",
    rating: 5,
    reviewCount: 1,
    originalPrice: "$2,200",
    price: "$1,600",
  },
  {
    image: tourImageTwo,
    title: "Slovenia Hiking – The Julian Alps",
    duration: "9 Days / 8 Nights",
    rating: 4.5,
    reviewCount: 1,
    originalPrice: "$2,000",
    price: "$1,700",
    badge: "Hot Trip",
  },
  {
    image: tourImageThree,
    title: "Montenegro Hiking – Via Dinarica",
    duration: "5 Days / 4 Nights",
    rating: 4.5,
    reviewCount: 2,
    originalPrice: "$2,000",
    price: "$1,700",
    badge: "Hot Trip",
  },
];

const customerReviewQuote =
  "Donec ullamcorper nulla non metus auctor fringilla. Sed posuere consectetur est at lobortis. Nullam id dolor id nibh ultricies vehicula ut id elit. Praesent commodo cursus magna, vel scelerisq.";

const customerReviews: CustomerReviewCardProps[] = [
  {
    quote: customerReviewQuote,
    name: "Jane Smith",
    role: "Journalist",
    rating: 4.5,
    avatar: reviewAvatarOne,
  },
  {
    quote: customerReviewQuote,
    name: "John Smith",
    role: "Blogger",
    rating: 5,
    avatar: reviewAvatarTwo,
  },
  {
    quote: customerReviewQuote,
    name: "Jane Doe",
    role: "Solo Traveler",
    rating: 4.5,
    avatar: reviewAvatarThree,
  },
];

type CounterNumberProps = {
  end: number;
};

const CounterNumber = ({ end }: CounterNumberProps) => {
  const counterId = useId();

  useCountUp({
    ref: counterId,
    end,
    duration: 4,
    suffix: "+",
    separator: "",
  });

  return <span id={counterId} className="text-5xl font-extrabold text-[#193555]" />;
};

const Home = () => {
  const [tourSwiper, setTourSwiper] = useState<SwiperInstance | null>(null);

  return (
    <>
      <section className="w-full lg:h-screen h-[60vh] flex items-center justify-center overflow-hidden bg-[url('/assets/images/hiking-slider.jpg')] bg-center bg-cover bg-no-repeat">
        <div className="flex items-center justify-center flex-col mt-15">
          <div className="flex items-start justify-center gap-10 mb-2 lg:mb-10">
            <img
              src={textImageOne}
              alt="slider text 1"
              className="w-35 lg:w-64"
              data-aos="fade-up"
            />
            <img
              src={textImageTwo}
              alt="slider text 2"
              className="w-40 lg:w-72"
              data-aos="fade-down"
            />
          </div>
          <div className="flex flex-wrap justify-center"></div>
          <div className="mt-10">
            <Link
              to="/tourlist"
              className="uppercase hover:bg-[#234076] hover:text-white bg-white text-blue-950 transition duration-500 px-6 py-5 rounded-4xl font-bold"
            >
              view all tours
            </Link>
          </div>
        </div>
      </section>
      <TourSearch />
      <section className="w-full grid lg:grid-cols-2 grid-row-2 gap-4 lg:mt-20 mt:16 min-h-[80vh] overflow-hidden bg-[url('/assets/images/bgmountain.jpg')] bg-[length:100%_auto] bg-center bg-no-repeat">
        <div className="left-about-content flex flex-col items-start justify-center gap-2 lg:px-24 px-6 py-6">
          <img src={binocular} alt="" />
          <h3 className="relative w-full py-6 lg:text-4xl text-3xl font-bold uppercase text-[#193555] after:absolute after:bottom-1 after:left-0 after:h-2 lg:after:w-[10%] after:w-[20%] after:bg-[#FFA019] after:content-['']">
            why choose us ?
          </h3>
          <span className="text-[#687D8e]">
            We know the trails and the towns inside and out. We know the
            hoteliers and their rooms, and restauranteurs and their menus. We
            don’t guide on any route we haven’t done many times before. Our
            expertise gives you a richer, more enjoyable experience, and we will
            makes better use of your time.
            <br />
            <br />
            We provide a thorough and complete orientation, so you are fully
            prepared to make the most of your Swiss vacation or Alps hiking
            adventure. Your expert trip leader is with you for the entire trip.
          </span>
          <button className="flex items-center justify-center gap-3 mt-4 cursor-pointer py-3 px-6 rounded-4xl bg-[#234076]">
            <span className="capitalize text-lg font-semibold text-white">
              learn more
            </span>
            <FaArrowRightLong className="mt-1 text-white text-base" />
          </button>
        </div>
        <div>
          <img src={mountainBg} alt="" className="h-full" />
        </div>
      </section>
      <section className="features-section my-9 bg-[url('/assets/images/bgmountain.jpg')] bg-cover bg-center bg-no-repeat py-8">
        <div className="m-auto grid w-[86%] grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            title="20 Years Experiences"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={
              <img
                src={climbingIcon}
                alt=""
                className="h-full w-full object-contain"
              />
            }
          />
          <FeatureCard
            title="Lots of gears"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={
              <img
                src={knifeIcon}
                alt=""
                className="h-full w-full object-contain"
              />
            }
          />
          <FeatureCard
            title="Most completed map"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={
              <img
                src={mapIcon}
                alt=""
                className="h-full w-full object-contain"
              />
            }
          />
          <FeatureCard
            title="Packing Advise"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={
              <img
                src={backpackIcon}
                alt=""
                className="h-full w-full object-contain"
              />
            }
          />
        </div>
      </section>
      <section className="w-full grid lg:grid-cols-2 grid-row-2 gap-4 lg:mt-20 mt:16 min-h-[80vh]  overflow-hidden">
        <div>
          <img src={mountainBgTwo} alt="" className="h-full" />
        </div>
        <div className="left-about-content flex flex-col items-start justify-center gap-2 lg:px-24 px-6 py-6">
          <img src={backpacktwo} alt="" />

          <h3 className="relative w-full py-6 lg:text-4xl text-3xl font-bold uppercase text-[#193555] after:absolute after:bottom-1 after:left-0 after:h-2 lg:after:w-[10%] after:w-[20%] after:bg-[#FFA019] after:content-['']">
            ABout Alps
          </h3>
          <span className="text-[#687D8e]">
            The Alps are the highest and most extensive mountain range system
            that lies entirely in Europe, separating Southern from Central and
            Western Europe and stretching approximately 1,200 kilometres across
            eight Alpine countries: France, Switzerland, Italy, Monaco,
            Liechtenstein, Austria, Germany, and Slovenia.
            <br />
            <br />
            To make the most of your vacation experience, you’ll want to plan
            your itinerary and activities to take advantage of the best weather
            and optimal conditions. Remember, the Alps is located at a latitude
            between 46° and 47° north.
          </span>
          <button className="flex items-center justify-center gap-3 mt-4 cursor-pointer py-3 px-6 rounded-4xl bg-[#234076]">
            <span className="capitalize text-lg font-semibold text-white">
              learn more
            </span>
            <FaArrowRightLong className="mt-1 text-white text-base" />
          </button>
        </div>
      </section>
      <section className="tour-carousel my-6 bg-[url('/assets/images/tour-item-bg.jpg')] bg-center bg-cover bg-no-repeat py-20 lg:my-20">
        <div className="lg:w-[86%] w-[90%] m-auto">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold uppercase tracking-[1px] text-[#193555]">
              find our popular tours
            </h3>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous tours"
                onClick={() => tourSwiper?.slidePrev()}
                className="cursor-pointer text-[#193555] transition hover:text-[#ffa11a]"
              >
                <FaArrowLeftLong />
              </button>
              <button
                type="button"
                aria-label="Next tours"
                onClick={() => tourSwiper?.slideNext()}
                className="cursor-pointer text-[#193555] transition hover:text-[#ffa11a]"
              >
                <FaArrowRightLong />
              </button>
            </div>
          </div>
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            slidesPerView={1}
            onSwiper={(swiper) => setTourSwiper(swiper)}
            spaceBetween={24}
            className="mySwiper mt-6"
            breakpoints={{
              690: {
                slidesPerView: 2,
              },
              991: {
                slidesPerView: 3,
              },
            }}
          >
            {popularTours.map((tour) => (
              <SwiperSlide key={tour.title}>
                <TourCard {...tour} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="mt-10 flex justify-center">
            <Link
              to="/tourlist"
              className="rounded-3xl bg-[#193555] px-7 py-3 text-xs font-bold uppercase text-white transition hover:bg-[#234076]"
            >
              view all tours
            </Link>
          </div>
        </div>
      </section>
      <section className="counter flex flex-col items-center justify-center gap-2 overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between w-[90%] lg:w-[86%] m-auto my-24 gap-14 lg:gap-5 overflow-hidden">
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CounterNumber end={2000} />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CounterNumber end={30} />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CounterNumber end={1000} />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CounterNumber end={2500} />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
        </div>
        <span className="text-center text-xl font-semibold text-[#96A2B0]">
          Donec ullamcorper nulla non metus auctor fringilla. Sed posuere
          consectetur est at lobortis.
        </span>
      </section>
      <section className="customer-slider my-28 bg-[url('/assets/images/testimonial-bg-1.jpg')] bg-cover bg-center bg-no-repeat py-10 lg:py-14">
        <div className="lg:w-[86%] w-[90%] m-auto">
          <h3 className="title relative pb-8 text-center text-2xl font-bold uppercase tracking-[3px] text-[#193555] after:absolute after:bottom-0 after:left-1/2 after:h-2 after:w-11 after:-translate-x-1/2 after:bg-[#ffa11a] after:content-[''] lg:text-3xl">
            Customer Review
          </h3>
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            slidesPerView={1}
            spaceBetween={40}
            className="mySwiper mt-12 lg:mt-14 [&_.swiper-pagination]:!static [&_.swiper-pagination]:!mt-8 [&_.swiper-pagination-bullet]:!mx-1 [&_.swiper-pagination-bullet]:!h-3 [&_.swiper-pagination-bullet]:!w-3 [&_.swiper-pagination-bullet]:!border [&_.swiper-pagination-bullet]:!border-[#a3a3a3] [&_.swiper-pagination-bullet]:!bg-transparent [&_.swiper-pagination-bullet]:!opacity-100 [&_.swiper-pagination-bullet-active]:!bg-[#a3a3a3]"
            breakpoints={{
              690: {
                slidesPerView: 2,
              },
              991: {
                slidesPerView: 3,
              },
            }}
          >
            {customerReviews.map((review) => (
              <SwiperSlide key={review.name} className="overflow-hidden">
                <CustomerReviewCard {...review} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      
    </>
  );
};

export default Home;
