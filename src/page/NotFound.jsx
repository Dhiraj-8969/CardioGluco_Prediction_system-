import React from 'react'

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      <main className="text-center text-white">
        {/* Big 404 */}
        <h1
          id="title"
          aria-label="404 Error"
          className="glitch text-[20vw] sm:text-[15vw] md:text-[12vw] font-extrabold tracking-widest text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]"
          data-text="404"
        >
          404
        </h1>

        {/* Not Found Text */}
        <h2
          className="glitch text-[8vw] sm:text-[6vw] font-bold uppercase tracking-[0.35em] text-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]"
          data-text="NOT FOUND"
        >
          NOT FOUND
        </h2>

        {/* Message */}
        <p className="mt-6 opacity-80 text-lg text-gray-300 max-w-lg mx-auto">
          The page you’re looking for doesn’t exist or may have been moved.
        </p>

        {/* CTA Button */}
        <a
          href="/"
          className="cosmic-button inline-block mt-8 px-10 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-500 to-pink-500 shadow-lg shadow-blue-500/30 hover:shadow-pink-500/40 transition-transform duration-300 hover:scale-105"
        >
          Back to Home
        </a>
      </main>
    </div>

  )
}

export default NotFound