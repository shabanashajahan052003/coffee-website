
function Hero() {
  return (
    <section id="home" className="bg-[#f8f3eb] px-5 sm:px-8 lg:px-10 py-10 sm:py-12 lg:py-16">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12">

       
        <div className="w-full md:w-1/2 text-center md:text-left">

          <p className="text-[#a47752] text-base md:text-lg mb-4">
            Welcome to Tea & Coffee
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#5c3825] leading-tight mb-6">
            A Perfect Cup Makes Every Moment Better
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-8 mb-8">
            Enjoy the rich taste of freshly brewed coffee
            and experience the perfect blend of taste and happiness.
          </p>

            <button
            onClick={() => {
                document.getElementById('menu').scrollIntoView({
                behavior: 'smooth'
                })
            }}
            className="w-full sm:w-auto bg-[#5c3825] text-white px-8 py-3 rounded-full hover:bg-[#80543a] transition duration-300"
            >
            Explore Menu
            </button>

        </div>

      
        <div className="w-full md:w-1/2">
          <img
            src="/images/hero.webp"
            alt="Fresh coffee with milk"
            className="w-full h-[260px] sm:h-[340px] lg:h-[420px] object-cover rounded-2xl"
          />
        </div>

      </div>

    </section>
  )
}

export default Hero
