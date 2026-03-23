import { Briefcase, CheckCircle, ArrowRight } from 'lucide-react';

export default function Experience() {
  const achievements = [
    'Developed and implemented automated lead generation and follow-up systems to reduce manual tasks and accelerate prospect engagement',
    'Built an automated client onboarding and lead handling processes, ensuring seamless handoffs and timely delivery',
    'Streamlined operational workflows, ensuring that team efforts were focused on high-value activities',
    'Created standardized and streamlined processes for task allocation, tracking, and performance monitoring',
    'Built dashboards and tracking systems to monitor KPIs, generate actionable insights, and drive continuous improvement',
  ];

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-800/50 border-t border-blue-500/10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 animate-fade-in">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Briefcase size={24} className="text-slate-900" />
              </div>
              Experience
            </h2>
            <p className="text-gray-400">Current role and achievements</p>
          </div>

          <div className="relative pl-8 animate-fade-in">
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500"></div>
            <div className="absolute -left-3 top-2 w-6 h-6 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full border-4 border-slate-900 shadow-lg shadow-blue-500/50"></div>

            <div className="mb-8">
              <div className="group">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      Operations & Automation Specialist
                    </h3>
                    <p className="text-xl text-cyan-400 font-semibold mt-1">Ecobroad Agency</p>
                  </div>
                  <span className="px-4 py-1 bg-blue-500/20 border border-blue-400/50 rounded-full text-sm text-blue-300 font-medium whitespace-nowrap">
                    2025 — Present
                  </span>
                </div>
                <p className="text-gray-400 mt-3">Leading automation initiatives and operational transformation</p>
              </div>
            </div>

            <ul className="mt-8 space-y-4">
              {achievements.map((achievement, index) => (
                <li
                  key={index}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle size={16} className="text-slate-900" />
                    </div>
                  </div>
                  <span className="text-gray-300 leading-relaxed group-hover:text-white transition-colors">
                    {achievement}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-12 pt-8 border-t border-blue-500/10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600/20 border border-blue-400/50 hover:border-blue-300 rounded-lg text-blue-300 hover:text-blue-200 transition-all duration-300 group"
              >
                View Featured Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
