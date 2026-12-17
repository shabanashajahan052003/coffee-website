
function About() {
  return (
    <section id="about" className="bg-[#ead8c3] px-5 sm:px-8 lg:px-10 py-12 lg:py-16">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <img
            src="/images/coffee-shop.jpg"
            alt="Our Coffee Shop"
            className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>
        <div className="text-center md:text-left">

          <p className="text-[#a47752] font-semibold mb-3">
            About Us
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#5c3825] leading-tight mb-5 lg:mb-6">
            A Place for Coffee & Happiness
          </h2>

          <p className="text-gray-700 text-sm sm:text-base leading-7 sm:leading-8 mb-4 lg:mb-5">
            Welcome to Tea & Coffee, where every cup brings
            a little happiness to your day.
          </p>

          <p className="text-gray-700 text-sm sm:text-base leading-7 sm:leading-8 mb-6 lg:mb-8">
            We love serving freshly prepared coffee made with
            quality ingredients. Whether you are starting your
            morning or taking a relaxing break, we make every
            moment special with a perfect cup of coffee.
          </p>

          <button className="w-full sm:w-auto bg-[#5c3825] text-white px-8 py-3 rounded-full hover:bg-[#80543a] transition duration-300">
            Discover More
          </button>

        </div>

      </div>

    </section>
  )
}

export default About
