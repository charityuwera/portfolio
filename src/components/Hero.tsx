import { ChevronDown } from 'lucide-react';

function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCAxMzAsIDI0NiwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 text-center px-4">
        <div className="mb-8 inline-block">
          <h1 className="text-6xl md:text-8xl font-bold text-blue-500 mb-4 animate-fade-in">
            Charity Uwera
          </h1>
          <div className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        </div>

        <p className="text-xl md:text-2xl text-gray-200 mb-4 animate-fade-in-delay-1">
          Blockchain-Leaning Full-Stack Developer
        </p>

        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 animate-fade-in-delay-2">
          Building decentralized solutions with modern web technologies
        </p>

        <div className="flex gap-4 justify-center animate-fade-in-delay-3">
          <a
            href="#projects"
            className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-purple-700 text-purple-300 rounded-lg hover:bg-purple-700 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-700/50"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-blue-500 transition-colors cursor-pointer animate-bounce"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}

export default Hero;
