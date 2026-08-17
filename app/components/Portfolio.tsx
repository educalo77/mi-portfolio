import { ArrowRight, Code2, Zap, ShieldCheck, Mail } from "lucide-react";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";

export default function Portfolio() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* NAVIGATION */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto border-b border-slate-800/80">
        <span className="text-xl font-bold tracking-tight text-cyan-400">
          Eduardo Calo
        </span>
        <div className="flex items-center gap-6">
          <a
            href="#services"
            className="text-sm text-slate-400 hover:text-slate-200 transition hidden sm:block"
          >
            Services
          </a>
          <a
            href="#experience"
            className="text-sm text-slate-400 hover:text-slate-200 transition hidden sm:block"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Get in Touch
          </a>
        </div>
      </nav>

      {/* MY PIC */}
      <section className="max-w-3xl mx-auto px-6 pb-8 text-center -mb-4">
        <Image
          src="/assets/IMG-20250904-WA0038.jpg"
          alt="Eduardo Calo"
          width={128}
          height={128}
          className="w-32 h-32 rounded-full mx-auto mb-5 border-2 border-cyan-400/40 shadow-lg shadow-cyan-500/10 object-cover"
          priority
        />
        <p className="text-slate-400 italic">
          &quot;I turn complex booking flows into fast, simple interfaces users
          love.&quot;
        </p>
      </section>

      {/* HERO SECTION */}
      <section className="relative max-w-4xl mx-auto px-6 pt-6 pb-20 text-center flex flex-col items-center overflow-hidden">
        {/* GLOW DE FONDO */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse [animation-delay:1.5s]" />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/50 text-cyan-400 text-xs font-semibold mb-6 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          Available for Freelance Projects & Technical Consulting
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-100 mb-6 leading-tight">
          Building{" "}
          <span className="text-transparent bg-clip-text bg-[length:200%_auto] animate-gradient bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400">
            high-performance,
            <br className="hidden sm:block" />
            type-safe
          </span>{" "}
          web applications.
        </h1>

        <p className="text-lg text-slate-400 max-w-2xl mb-8 leading-relaxed">
          Senior Front-End Developer with 5+ years of experience engineering
          scalable booking flows and web platforms for global brands like{" "}
          <strong className="text-slate-200">Expedia</strong> and{" "}
          <strong className="text-slate-200">British Airways</strong>.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href="#contact"
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition"
          >
            Let&apos;s Talk About Your Project <ArrowRight size={18} />
          </a>
          <a
            href="#experience"
            className="border border-slate-700 hover:bg-slate-900 text-slate-300 font-medium px-8 py-3.5 rounded-xl transition flex items-center justify-center"
          >
            View Experience
          </a>
        </div>
      </section>

      {/* SOCIAL PROOF / BRAND BANNER */}
      <section className="border-y border-slate-800/60 bg-slate-900/30 py-8 mb-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-6">
            Trusted by global enterprises with millions of active users
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 opacity-70 grayscale hover:grayscale-0 transition">
            <span className="text-xl sm:text-2xl font-bold tracking-wider text-slate-300">
              BRITISH AIRWAYS
            </span>
            <span className="text-xl sm:text-2xl font-bold tracking-wider text-slate-300">
              EXPEDIA
            </span>
            <span className="text-xl sm:text-2xl font-bold tracking-wider text-slate-300">
              GLOBANT
            </span>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-200 mb-8 text-center">
          How I Can Help Your Business
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {/* CARD 1 */}
          <div
            className="group bg-slate-900/50 border border-slate-800 p-6 rounded-2xl 
                    hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10
                    transition-all duration-300 ease-out backdrop-blur-sm"
          >
            <Code2
              className="text-cyan-400 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              size={32}
            />
            <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition">
              React & Next.js Architecture
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Building maintainable, type-safe front-end applications with
              TypeScript, Next.js, and modern state management (Zustand/Redux).
            </p>
          </div>

          {/* CARD 2 */}
          <div
            className="group bg-slate-900/50 border border-slate-800 p-6 rounded-2xl 
                    hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10
                    transition-all duration-300 ease-out backdrop-blur-sm"
          >
            <Zap
              className="text-cyan-400 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              size={32}
            />
            <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition">
              API & GraphQL Optimization
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Streamlining data fetching, reducing page load times, and
              integrating complex GraphQL schemas and RESTful workflows.
            </p>
          </div>

          {/* CARD 3 */}
          <div
            className="group bg-slate-900/50 border border-slate-800 p-6 rounded-2xl 
                    hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10
                    transition-all duration-300 ease-out backdrop-blur-sm"
          >
            <ShieldCheck
              className="text-cyan-400 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              size={32}
            />
            <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition">
              Quality & Automated Testing
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Ensuring 90%+ code coverage with Jest, Cypress, and Playwright to
              deliver rock-solid, production-ready interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED EXPERIENCE */}
      <section id="experience" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-slate-200 mb-8 text-center">
          Selected Work & Impact
        </h2>

        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-slate-100">
                Expedia TAAP — Travel Agent Affiliate Platform
              </h3>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded">
                Front-End Lead
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Led front-end development for a high-traffic booking platform used
              by thousands of travel agents globally. Optimized GraphQL
              workflows and enforced strict testing standards using Cypress and
              Playwright.
            </p>
            <div className="flex flex-wrap gap-2">
              {["React", "TypeScript", "GraphQL", "Playwright", "Jest"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-xs font-mono bg-slate-800 text-slate-300 px-2.5 py-1 rounded"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-slate-100">
                British Airways — Core Passenger Web Platform
              </h3>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded">
                Web UI Developer
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Architected responsive, accessible UI components for millions of
              passengers. Collaborated across international time zones to
              deliver business-critical features under strict production
              deadlines.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "TypeScript",
                "Design Systems",
                "Next.js",
                "Redux",
              ].map((item) => (
                <span
                  key={item}
                  className="text-xs font-mono bg-slate-800 text-slate-300 px-2.5 py-1 rounded"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="max-w-4xl mx-auto px-6 py-12 text-center">
        <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-4">
          Technical Stack
        </h2>
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {[
            "React.js",
            "Next.js",
            "TypeScript",
            "JavaScript (ES6+)",
            "Node.js",
            "GraphQL",
            "Apollo",
            "Redux",
            "Zustand",
            "Tailwind CSS",
            "SASS",
            "Jest",
            "Cypress",
            "Playwright",
            "CI/CD",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-sm px-3.5 py-1.5 rounded-lg font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* CONTACT / CALL TO ACTION */}
      <section
        id="contact"
        className="max-w-3xl mx-auto px-6 py-20 text-center"
      >
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-10 rounded-3xl">
          <Mail className="mx-auto text-cyan-400 mb-4" size={40} />
          <h2 className="text-3xl font-bold text-slate-100 mb-4">
            Have a project in mind?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            I am currently available for freelance engagements, frontend
            consulting, or MVP development. Let&apos;s build something great
            together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="mailto:educalo386@gmail.com"
              className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl transition w-full sm:w-auto justify-center"
            >
              Send an Email
            </a>
            <a
              href="https://www.linkedin.com/in/eduardo-calo-0a362456/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-700 hover:bg-slate-900 text-slate-300 font-medium px-8 py-3.5 rounded-xl transition w-full sm:w-auto justify-center"
            >
              <FaLinkedin size={18} /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center max-w-6xl mx-auto px-6 gap-4">
        <div>
          © {new Date().getFullYear()} Eduardo Calo. Senior Front-End Developer.
        </div>
        <div className="flex gap-4">
          <span className="text-slate-400">English (C1 Professional)</span>
          <span>•</span>
          <span className="text-slate-400">Spanish (Native)</span>
        </div>
      </footer>
    </div>
  );
}
