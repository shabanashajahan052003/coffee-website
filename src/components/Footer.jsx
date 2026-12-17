
function Footer() {
  return (
    <footer className="bg-[#5c3825] text-[#ead8c3] px-5 sm:px-6 py-8 sm:py-10 text-center">

      <h2 className="text-2xl font-bold text-white mb-3">
        Tea & Coffee
      </h2>

      <p className="text-sm mb-5">
        Good coffee, good moments, good memories.
      </p>

      <div className="w-16 h-[1px] bg-[#a47752] mx-auto mb-5"></div>

            <p className="text-sm mb-2">
        Kundara, Kollam |{" "}
        <a
          href="mailto:hello@teaandcoffee.com"
          className="hover:text-amber-400 transition-colors"
        >
          hello@teaandcoffee.com
        </a>
      </p>

      <p className="text-xs text-[#cbb49e] mt-5">
        © 2026 Tea & Coffee.
      </p>

    </footer>
  )
}

export default Footer
