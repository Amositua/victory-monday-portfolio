import { ChevronDown, Mail, Linkedin, ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 -right-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-600/20 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="animate-fade-in-up mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              <span className="text-sm text-blue-300 font-medium">AI Automation Specialist</span>
            </div>
          </div>

          <div className="animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
              <span className="bg-gradient-to-r from-blue-200 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Victory Monday
              </span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 mb-8 font-light max-w-3xl mx-auto leading-relaxed">
              Transforming operations for startups and business owners through intelligent automation. Expert in workflow optimization, process integration, and dashboard reporting.
            </p>
          </div>

          <div className="animate-fade-in-up-delay flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <a
              href="mailto:victorymonday618@gmail.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/50 font-semibold group"
            >
              <Mail size={20} />
              Get in Touch
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/victory-monday"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800/80 border border-slate-700 hover:bg-slate-700 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold group"
            >
              <Linkedin size={20} />
              LinkedIn
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-16 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-1">3+</div>
              <p className="text-sm text-gray-400">Projects Delivered</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-1">5</div>
              <p className="text-sm text-gray-400">Tools Mastered</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-300 mb-1">2</div>
              <p className="text-sm text-gray-400">Certifications</p>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer text-blue-400 hover:text-blue-300 transition-colors p-3"
        aria-label="Scroll to next section"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
