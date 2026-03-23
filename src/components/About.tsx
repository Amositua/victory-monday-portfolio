import { User, Zap, Target, Award } from 'lucide-react';

export default function About() {
  const expertise = [
    { icon: Zap, label: 'Workflow Automation', desc: 'End-to-end automation solutions' },
    { icon: Target, label: 'Process Optimization', desc: 'Streamlined operations & efficiency' },
    { icon: Award, label: 'Dashboard Reporting', desc: 'Data-driven insights & KPI tracking' },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-800/50 border-t border-blue-500/10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 animate-fade-in">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
                <User size={24} className="text-slate-900" />
              </div>
              About Me
            </h2>
            <p className="text-gray-400">Specialized AI Automation Solutions for Modern Business</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6 animate-fade-in">
              <p className="text-lg text-gray-300 leading-relaxed">
                I specialize in optimizing operations for startups and business owners using cutting-edge automation tools. I streamline workflows, eliminate repetitive tasks, and build scalable systems that drive measurable results.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                As an AI Automation specialist, I bring extensive expertise in workflow building, process integration, and business process management. My track record includes delivering complex automation solutions that have transformed how businesses operate.
              </p>

              <div className="pt-4">
                <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">Education</h3>
                <div className="bg-slate-800/50 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-medium">Bachelor of Science</p>
                  <p className="text-gray-400 text-sm">Chemistry Education</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {expertise.map((item) => (
                <div
                  key={item.label}
                  className="group bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-blue-500/20 hover:border-blue-400/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 card-hover cursor-default"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                      <item.icon size={20} className="text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.label}</h3>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
