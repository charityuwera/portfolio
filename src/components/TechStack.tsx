import { Code2, Database, Blocks, Smartphone, Server} from 'lucide-react';

const technologies = [
  {
    name: 'Solidity',
    icon: Blocks,
    color: 'from-blue-500 to-blue-600',
    borderColor: 'border-blue-500',
    shadowColor: 'hover:shadow-blue-500/50',
    description: 'Smart Contracts & DApps'
  },
  {
    name: 'Python',
    icon: Code2,
    color: 'from-yellow-400 to-teal-500',
    borderColor: 'border-yellow-400',
    shadowColor: 'hover:shadow-yellow-400/50',
    description: 'Backend & Data Science'
  },
  {
    name: 'JavaScript',
    icon: Code2,
    color: 'from-blue-500 to-purple-700',
    borderColor: 'border-blue-500',
    shadowColor: 'hover:shadow-blue-500/50',
    description: 'React, Node.js & Full-Stack'
  },
  {
    name: 'Flutter',
    icon: Smartphone,
    color: 'from-sky-400 to-blue-300',
    borderColor: 'border-sky-400',
    shadowColor: 'hover:shadow-sky-400/50',
    description: 'Cross-Platform Mobile'
  },
  {
    name: 'Laravel/PHP',
    icon: Server,
    color: 'from-red-500 to-red-600',
    borderColor: 'border-red-500',
    shadowColor: 'hover:shadow-red-500/50',
    description: 'Enterprise Web Applications'
  },
  {
    name: 'Databases',
    icon: Database,
    color: 'from-gray-600 to-slate-800',
    borderColor: 'border-gray-600',
    shadowColor: 'hover:shadow-gray-600/50',
    description: 'SQL, NoSQL & Data Architecture'
  }
];

function TechStack() {
  return (
    <section className="min-h-screen bg-gray-900 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-blue-500 mb-4 text-center">
          Tech Stack
        </h2>
        <p className="text-gray-400 text-center mb-16 text-lg">
          Technologies I work with to build amazing products
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className={`bg-gray-800 rounded-2xl p-8 border-2 ${tech.borderColor} ${tech.shadowColor} hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">
                  {tech.name}
                </h3>

                <p className="text-gray-400">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
