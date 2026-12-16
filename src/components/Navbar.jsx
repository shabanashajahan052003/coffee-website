
function Navbar() {
  return (
    <nav className="flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-10 py-5 bg-[#ead8c3] border-b border-[#d6bea5]">

   
      <h1 className="text-2xl font-bold text-[#5c3825]">
        Tea & Coffee
      </h1>

    
      <div className="flex gap-8 text-[#5c3825]">

        <a href="#home" className="hover:text-[#cda88a] ">
          Home
        </a>

        <a href="#about" className="hover:text-[#a47752] ">
          About
        </a>

        <a href="#menu" className="hover:text-[#a47752] ">
          Menu
        </a>

        <a href="#contact" className="hover:text-[#a47752] ">
          Contact
        </a>

      </div>

        
        <button
      onClick={() => {
        document.getElementById('contact').scrollIntoView({
          behavior: 'smooth'
        })
      }}
      className="bg-[#5c3825] text-white px-5 py-2 rounded-full hover:bg-[#80543a] transition duration-300"
    >
      Order Now
    </button>

    </nav>
  )
}

export default Navbar
