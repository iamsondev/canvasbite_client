import React from 'react';

const CustomerTestimonial = () => {
  const testimonials = [
    {
      name: "Arif Hasan",
      image: "https://i.ibb.co/tWQCsgY/male.jpg",
      quote: "Absolutely love the food quality! Fresh, tasty, and delivered on time every time.",
    },
    {
      name: "Meherun Nisa",
      image: "https://i.ibb.co/5hzyWP9K/female-2.jpg",
      quote: "Ordering from here was the best decision! The meals are flavorful and satisfying.",
    },
    {
      name: "Tanvir Alam",
      image: "https://i.ibb.co/DgpfvbC6/profile-photo.jpg",
      quote: "Highly recommend! The service is quick and the dishes are just like home cooking.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-12">What Our Customers Say</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-20 h-20 mx-auto rounded-full object-cover border-4 border-green-200 mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800">{t.name}</h3>
              <p className="text-gray-600 mt-4 text-sm italic">“{t.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonial;
