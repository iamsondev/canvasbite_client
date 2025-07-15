import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useNavigate } from "react-router";

const Banner = () => {
  const navigate = useNavigate();

  const slides = [
    {
      image: "https://i.ibb.co/LhsvPfmr/10.jpg",
      title: "Experience Gourmet Delights",
      description: "Taste the finest dishes crafted by our expert chefs at CanvasBite.",
    },
    {
      image: "https://i.ibb.co/VcQ8zRV6/9.jpg",
      title: "Fresh Ingredients, Every Day",
      description: "We use only the freshest ingredients for an unforgettable dining experience.",
    },
    {
      image: "https://i.ibb.co/fYx5Cy3H/8.jpg",
      title: "Order Online with Ease",
      description: "Conveniently browse and order your favorite meals from anywhere.",
    },
    {
      image: "https://i.ibb.co/vxbwR2Zd/7.jpg",
      title: "Seamless Table Booking",
      description: "Reserve your table ahead and enjoy a hassle-free dining experience.",
    },
    {
      image: "https://i.ibb.co/CKJWrtDr/6.jpg",
      title: "Delicious Desserts Await",
      description: "Indulge your sweet tooth with our selection of handcrafted desserts.",
    },
    {
      image: "https://i.ibb.co/N6mxzpWk/1.jpg",
      title: "Fast and Friendly Service",
      description: "Our staff is dedicated to providing top-notch service every time.",
    },
    {
      image: "https://i.ibb.co/Vc3QghTj/5.jpg",
      title: "Catering for Every Event",
      description: "From small gatherings to large parties, we've got your catering needs covered.",
    },
    {
      image: "https://i.ibb.co/b5gQn9cR/4.jpg",
      title: "Cozy Ambiance to Relax",
      description: "Enjoy your meal in our warm and welcoming atmosphere.",
    },
    {
      image: "https://i.ibb.co/Q7pMKJp6/3.jpg",
      title: "Exclusive Chef’s Specials",
      description: "Discover our rotating menu of exclusive dishes from our head chef.",
    },
    {
      image: "https://i.ibb.co/NdM8NXn9/2.jpg",
      title: "Your Favorite Drinks",
      description: "Pair your meal with refreshing drinks and cocktails from our bar.",
    },
  ];

  const handleExploreClick = () => {
    navigate("/allFoodPage");
  };

  return (
    <div className="w-full h-[70vh] md:h-[75vh] lg:h-[80vh]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop={true}
        className="h-full"
      >
        {slides.map(({ image, title, description }, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-full w-full bg-cover bg-center bg-no-repeat relative"
              style={{ backgroundImage: `url(${image})` }}
              role="img"
              aria-label={title}
            >
              {/* Gradient overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 flex items-center justify-center px-6">
                <div className="text-white text-center max-w-3xl">
                  <h1
                    className="font-extrabold mb-5 drop-shadow-md"
                    style={{
                      fontSize: "clamp(2rem, 5vw, 3.5rem)",
                    }}
                  >
                    {title}
                  </h1>
                  <p
                    className="mb-8 leading-relaxed text-lg drop-shadow-sm"
                    style={{
                      fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
                    }}
                  >
                    {description}
                  </p>
                  <button
                    onClick={handleExploreClick}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 md:px-10 rounded-full shadow-lg transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
                    aria-label="Explore all foods"
                  >
                    Explore All Foods
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
