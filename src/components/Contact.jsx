
function Contact() {
  return (
    <section id="contact" className="bg-[#f8f3eb] px-5 sm:px-8 lg:px-10 py-12 lg:py-16">

    
      <div className="text-center mb-8 lg:mb-12">

        <p className="text-[#a47752] mb-3">
          Get In Touch
        </p>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#5c3825]">
          Contact Us
        </h2>

        <p className="text-gray-600 mt-4">
          We'd love to hear from you. Visit us or send a message!
        </p>

      </div>

      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

      
        <div className="space-y-6 lg:space-y-8 text-center md:text-left">

          <div>
            <h3 className="text-xl font-bold text-[#5c3825] mb-2">
              Kundara
            </h3>
            <p className="text-gray-600">
              Near Main Street, Kundara, Kollam, Kerala, India
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#5c3825] mb-2">
              Phone Number
            </h3>
            <p className="text-gray-600">
              +91 8932472334
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#5c3825] mb-2">
              Email Address
            </h3>
            <p className="text-gray-600">
              hello@teaandcoffee.com
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#5c3825] mb-2">
              Opening Hours
            </h3>
            <p className="text-gray-600">
              Monday - Sunday: 9:00 AM - 10:00 PM
            </p>
          </div>

        </div>

   
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md">

          <h3 className="text-2xl font-bold text-[#5c3825] mb-6">
            Send Us a Message
          </h3>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#a47752]"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#a47752]"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#a47752]"
            ></textarea>

            <button
              type="submit"
              className="w-full sm:w-auto bg-[#5c3825] text-white px-8 py-3 rounded-full hover:bg-[#80543a] transition duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact
