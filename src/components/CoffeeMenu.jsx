
function CoffeeMenu() {
  return (
    <section id="menu" className="bg-[#fffaf3] px-5 sm:px-8 lg:px-10 py-12 lg:py-16">

    
      <div className="text-center mb-8 lg:mb-12">

        <p className="text-[#a47752] mb-3">
          Our Collection
        </p>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#5c3825]">
          Our Special Coffee
        </h2>

        <p className="text-gray-600 mt-4">
          Discover your favourite coffee with us.
        </p>

      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

       
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

          <img
            src="/images/expresss.jpg"
            alt="Espresso Coffee"
            className="w-full h-52 sm:h-56 lg:h-64 object-contain"
          />

          <div className="p-5 lg:p-6 text-center">

            <h3 className="text-2xl font-bold text-[#5c3825] mb-3">
              Espresso
            </h3>

            <p className="text-gray-600 mb-4">
              A rich and strong coffee for a perfect start.
            </p>

            <p className="text-[#a47752] font-bold text-xl">
              ₹120
            </p>

          </div>
        </div>

      
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

          <img
            src="/images/coffe.webp"
            alt="Cappuccino Coffee"
            className="w-full h-52 sm:h-56 lg:h-64 object-contain"
          />

          <div className="p-5 lg:p-6 text-center">

            <h3 className="text-2xl font-bold text-[#5c3825] mb-3">
              Cappuccino
            </h3>

            <p className="text-gray-600 mb-4">
              Smooth coffee topped with creamy milk foam.
            </p>

            <p className="text-[#a47752] font-bold text-xl">
              ₹150
            </p>

          </div>
        </div>

       
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

          <img
            src="/images/cafe-lattee.png"
            alt="Cafe Latte"
            className="w-full h-52 sm:h-56 lg:h-64 object-contain"
          />

          <div className="p-5 lg:p-6 text-center">

            <h3 className="text-2xl font-bold text-[#5c3825] mb-3">
              Cafe Latte
            </h3>

            <p className="text-gray-600 mb-4">
              A delicious blend of espresso and steamed milk.
            </p>

            <p className="text-[#a47752] font-bold text-xl">
              ₹140
            </p>

          </div>
        </div>

      </div>

    </section>
  )
}

export default CoffeeMenu
