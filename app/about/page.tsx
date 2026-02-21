"use client";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F9F8] text-gray-800">
      <div className="max-w-5xl mx-auto py-20 px-6">

        <h1 className="text-5xl font-bold text-[#2F5D50] mb-6 text-center">
          About StayNest
        </h1>

        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
          Welcome to <span className="font-semibold">StayNest</span>, your trusted platform to discover the best hotels and accommodations for your travels. 
          We strive to provide comfort, convenience, and seamless booking experiences for every traveler.
        </p>

        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
          Our team carefully curates hotels to ensure quality and value. From cozy boutique stays to luxurious resorts, StayNest helps you find the perfect escape.
        </p>

        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
          With StayNest, you can easily browse hotels, check availability, and book instantly. Our goal is to make every trip memorable and hassle-free.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-2xl font-semibold text-[#1F4037] mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To provide travelers with easy access to the best accommodations while maintaining comfort, reliability, and excellent customer service.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-2xl font-semibold text-[#1F4037] mb-3">Why Choose Us</h3>
            <p className="text-gray-600">
              Our platform offers a wide range of hotels, transparent pricing, verified reviews, and instant booking confirmation for a stress-free travel experience.
            </p>
          </div>
        </div>

        <p className="text-gray-600 text-lg mt-12 leading-relaxed">
          Join thousands of happy travelers who have trusted StayNest to make their trips unforgettable. Whether you're planning a weekend getaway or a long vacation, we have the perfect stay for you.
        </p>

      </div>
    </div>
  );
}