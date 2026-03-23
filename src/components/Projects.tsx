import { FolderKanban, ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      role: "Airtable Automation Expert",
      title: "Structured Content Management Workflow Building",
      description:
        "Designed the database structure, relationships between tables, and automation logic to create a scalable content planning system.",
      skills: ["Process mapping", "Dashboard reporting", "Workflow automation"],
      color: "from-yellow-500 to-orange-500",
    },
    {
      role: "Zapier Automation Specialist",
      title: "Real Estate Lead Routing and Document Automation System",
      description:
        "A Zapier automation that categorizes property inquiries, notifies the team, captures leads in the CRM, and automatically organizes client documents.",
      skills: ["API integration", "Workflow automation", "Process mapping"],
      color: "from-orange-500 to-red-500",
    },
    {
      role: "Monday Implementation Expert",
      title: "Cleaning Operation and Payment Automation System",
      description:
        "Built a centralized system to manage day-to-day operations for a cleaning service business, tracking jobs, cleaner performance, incoming payments, and ensuring prompt payment to cleaners.",
      skills: [
        "Process mapping and optimization",
        "Dashboard reporting",
        "Workflow automation",
      ],
      color: "from-red-500 to-pink-500",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <FolderKanban className="text-blue-600" size={32} />
            <h2 className="text-4xl font-bold text-slate-900">
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

                <div className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 mb-4 leading-relaxed line-clamp-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
