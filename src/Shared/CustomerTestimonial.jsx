import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const CustomerTestimonial = () => {
  const testimonials = [
    { name: "Arif Hasan", image: "https://i.ibb.co/tWQCsgY/male.jpg", quote: "Absolutely love the food quality! Fresh, tasty, and delivered on time every time." },
    { name: "Meherun Nisa", image: "https://i.ibb.co/5hzyWP9K/female-2.jpg", quote: "Ordering from here was the best decision! The meals are flavorful and satisfying." },
    { name: "Tanvir Alam", image: "https://i.ibb.co/DgpfvbC6/profile-photo.jpg", quote: "Highly recommend! The service is quick and the dishes are just like home cooking." },
    { name: "Jannatul Ferdous", image: "https://i.ibb.co/tWQCsgY/male.jpg", quote: "Great flavors and timely delivery every time!" },
    { name: "Rafiq Ahmed", image: "https://i.ibb.co/5hzyWP9K/female-2.jpg", quote: "Amazing customer service and delicious meals." },
    { name: "Sabina Akter", image: "https://i.ibb.co/DgpfvbC6/profile-photo.jpg", quote: "The food tastes just like homemade. Love it!" },
    { name: "Sajid Khan", image: "https://i.ibb.co/tWQCsgY/male.jpg", quote: "Very happy with the quality and portion sizes." },
    { name: "Nusrat Jahan", image: "https://i.ibb.co/5hzyWP9K/female-2.jpg", quote: "Quick delivery and the food is always fresh." },
    { name: "Fahim Rahman", image: "https://i.ibb.co/DgpfvbC6/profile-photo.jpg", quote: "I always recommend this place to my friends." },
    { name: "Sabrina Sultana", image: "https://i.ibb.co/tWQCsgY/male.jpg", quote: "Affordable prices with great taste and quality." },
  ];

  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const displayedTestimonials = testimonials.slice(page * perPage, (page + 1) * perPage);

  return (
    <section className="bg-gradient-to-br from-green-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-primary">What Our Customers Say</h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto text-lg">
            Real feedback from real food lovers — hear what makes us their favorite!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {displayedTestimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-green-500"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-green-200 mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">{t.name}</h3>
                <p className="mt-3 text-gray-600 text-sm italic leading-relaxed">“{t.quote}”</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center items-center gap-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
            className={`btn btn-outline btn-sm rounded-full ${
              page === 0 ? 'btn-disabled opacity-50' : 'hover:bg-primary hover:text-white'
            }`}
            aria-label="Previous testimonials"
          >
            <FaChevronLeft />
          </button>

          <span className="text-sm text-gray-600">
            Page <strong>{page + 1}</strong> of <strong>{totalPages}</strong>
          </span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages - 1}
            className={`btn btn-outline btn-sm rounded-full ${
              page === totalPages - 1 ? 'btn-disabled opacity-50' : 'hover:bg-primary hover:text-white'
            }`}
            aria-label="Next testimonials"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonial;
