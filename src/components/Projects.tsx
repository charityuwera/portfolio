import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'DeFi Trading Platform',
    description: 'A decentralized exchange built with Solidity smart contracts, featuring automated market making and yield farming capabilities.',
    tech: ['Solidity', 'React', 'Node.js'],
    gradient: 'from-blue-500 to-purple-700',
    accentColor: 'bg-blue-500',
    link: '#',
    github: '#'
  },
  {
    title: 'AI-Powered Analytics Dashboard',
    description: 'Real-time data visualization platform using Python for machine learning models and React for the frontend interface.',
    tech: ['Python', 'React', 'PostgreSQL'],
    gradient: 'from-yellow-400 to-teal-500',
    accentColor: 'bg-yellow-400',
    link: 'https://ai-analytics-dashboa-txwr.bolt.host',
    github: '#'
  },
  {
    title: 'Cross-Platform Fitness App',
    description: 'Beautiful mobile application built with Flutter, featuring workout tracking, nutrition planning, and social features.',
    tech: ['Flutter', 'Firebase'],
    gradient: 'from-sky-400 to-blue-300',
    accentColor: 'bg-sky-400',
    link: '#',
    github: '#'
  },
  {
    title: 'Enterprise CRM System',
    description: 'Robust customer relationship management system built with Laravel, handling complex business workflows and integrations.',
    tech: ['Laravel', 'PHP', 'MySQL'],
    gradient: 'from-red-500 to-red-600',
    accentColor: 'bg-red-500',
    link: '#',
    github: '#'
  },
  {
    title: 'NFT Marketplace',
    description: 'Full-stack NFT marketplace with minting, trading, and auction features powered by Ethereum smart contracts.',
    tech: ['Solidity', 'React', 'IPFS'],
    gradient: 'from-blue-500 to-purple-700',
    accentColor: 'bg-blue-500',
    link: '#',
    github: '#'
  },
  {
    title: 'Real-Time Collaboration Tool',
    description: 'WebSocket-based collaboration platform built with Node.js, enabling real-time document editing and team communication.',
    tech: ['Node.js', 'React', 'MongoDB'],
    gradient: 'from-blue-500 to-blue-600',
    accentColor: 'bg-blue-500',
    link: '#',
    github: '#'
  }
];

function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-gray-900 mb-4 text-center">
          Featured Projects
        </h2>
        <p className="text-gray-600 text-center mb-16 text-lg">
          A selection of my recent work across different technologies
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 hover:scale-105 hover:-translate-y-2 group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 ${project.accentColor} text-white text-sm rounded-full`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
