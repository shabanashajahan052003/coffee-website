
import { useState } from "react"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <nav className="bg-[#ead8c3] border-b border-[#d6bea5] px-5 sm:px-8 lg:px-10 py-4 md:py-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl sm:text-2xl font-bold text-[#5c3825]">
          Tea & Coffee
        </h1>

       
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[#5c3825]">
          <a href="#home" className="hover:text-[#cda88a]">
            Home
          </a>
          <a href="#about" className="hover:text-[#a47752]">
            About
          </a>
          <a href="#menu" className="hover:text-[#a47752]">
            Menu
          </a>
          <a href="#contact" className="hover:text-[#a47752]">
            Contact
          </a>
        </div>

        <button
          onClick={() => {
            document.getElementById('contact').scrollIntoView({
              behavior: 'smooth'
            })
          }}
          className="hidden md:inline-block bg-[#5c3825] text-white px-5 py-2 rounded-full hover:bg-[#80543a] transition duration-300"
        >
          Order Now
        </button>

   
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-[#5c3825] hover:bg-[#dfd0bc] transition duration-200"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

     
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-[#d6bea5] flex flex-col items-center gap-4 text-[#5c3825]">
          <a href="#home" onClick={handleLinkClick} className="hover:text-[#a47752] py-1">
            Home
          </a>
          <a href="#about" onClick={handleLinkClick} className="hover:text-[#a47752] py-1">
            About
          </a>
          <a href="#menu" onClick={handleLinkClick} className="hover:text-[#a47752] py-1">
            Menu
          </a>
          <a href="#contact" onClick={handleLinkClick} className="hover:text-[#a47752] py-1">
            Contact
          </a>
          <button
            onClick={() => {
              setIsOpen(false)
              document.getElementById('contact').scrollIntoView({
                behavior: 'smooth'
              })
            }}
            className="w-full sm:w-auto bg-[#5c3825] text-white px-5 py-2.5 rounded-full hover:bg-[#80543a] transition duration-300"
          >
            Order Now
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
