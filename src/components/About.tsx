function About() {
  return (
    <section id="about" className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-gray-900 mb-12 text-center">
          About Me
        </h2>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I'm a passionate full-stack developer with a strong focus on blockchain technology
            and decentralized applications. My journey in tech spans across multiple ecosystems,
            from building smart contracts with Solidity to crafting beautiful mobile experiences
            with Flutter.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            With expertise in both modern web frameworks and traditional server-side technologies,
            I bring a versatile approach to problem-solving. Whether it's architecting scalable
            Node.js backends, developing elegant Laravel applications, or optimizing database
            performance, I thrive on creating efficient, maintainable solutions.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            I believe in writing clean code, embracing new technologies, and building products
            that make a real impact. When I'm not coding, you'll find me exploring the latest
            developments in Web3, contributing to open-source projects, or experimenting with
            emerging tech trends.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
