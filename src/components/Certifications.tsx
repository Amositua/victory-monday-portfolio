import { Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "Airtable project Managers complete guide",
      provider: "Udemy",
      icon: "📊",
    },
    {
      title: "Automate your work",
      provider: "Zapier Academy",
      icon: "⚡",
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Award className="text-blue-600" size={32} />
            <h2 className="text-4xl font-bold text-slate-900">
              Certifications
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{cert.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-blue-600 font-medium">{cert.provider}</p>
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
