import { Mail, Linkedin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Send className="text-blue-500" size={32} />
            <h2 className="text-4xl font-bold">Get In Touch</h2>
          </div>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how I can help optimize your operations and automate
            your workflows.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a
              href="mailto:victorymonday618@gmail.com"
              className="flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl w-full sm:w-auto justify-center"
            >
              <Mail size={20} />
              <span>victorymonday618@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/victory-monday"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl w-full sm:w-auto justify-center"
            >
              <Linkedin size={20} />
              <span>LinkedIn Profile</span>
            </a>
          </div>

          <div className="pt-8 border-t border-slate-700">
            <p className="text-slate-400">
              © 2025 Victory Monday. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
