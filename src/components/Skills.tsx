import { Code2, Wrench, CheckCircle } from "lucide-react";

export default function Skills() {
  const skills = [
    { name: "Workflow Automation", level: 95 },
    { name: "Process Mapping & Optimization", level: 92 },
    { name: "Process Integration", level: 90 },
    { name: "Dashboard Reporting", level: 94 },
    { name: "API Integration", level: 88 },
  ];

  const tools = [
    { name: "Airtable", desc: "Database & Automation" },
    { name: "Monday", desc: "Project Management" },
    { name: "Zapier", desc: "Workflow Automation" },
    { name: "Make", desc: "Advanced Integrations" },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-t border-blue-500/10"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 animate-fade-in">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Code2 size={24} className="text-slate-900" />
              </div>
              Skills & Tools
            </h2>
            <p className="text-gray-400">
              Comprehensive expertise in modern automation platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-fade-in">
              <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-2">
                <CheckCircle size={24} className="text-cyan-400" />
                Core Competencies
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index} className="group">
                    <div className="mb-2">
                      <span className="text-gray-300 font-medium">
                        {skill.name}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden border border-blue-500/20">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50"
                        style={{ width: "100%" }}
                        aria-label={`${skill.name} proficiency`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-in">
              <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-2">
                <Wrench size={24} className="text-blue-400" />
                Platforms & Tools
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tools.map((tool, index) => (
                  <div
                    key={index}
                    className="group bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-blue-500/30 hover:border-cyan-400/50 rounded-lg p-5 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 card-hover cursor-default"
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <p className="text-white font-semibold group-hover:text-cyan-300 transition-colors">
                        {tool.name}
                      </p>
                    </div>
                    <p className="text-gray-400 text-sm ml-4">{tool.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
