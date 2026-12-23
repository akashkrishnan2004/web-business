import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Palette,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import { services } from "../Data/service";
import { projects } from "../Data/project";

import ServiceCard from "../Components/ServiceCard";
import ProjectCard from "../Components/ProjectCard";

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="stripes text-white" aria-labelledby="hero-title">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <Link to="/services" className="inline-flex -rotate-2 flex-wrap items-center gap-3 rounded-full border-2 border-ink bg-mist py-1.5 pl-1.5 pr-5 font-bold text-ink shadow-[4px_5px_0_#111827]">
            <span className="rounded-full bg-ink px-4 py-1 text-sm text-white">Students</span>
            College projects <ArrowRight size={18} />
          </Link>
          <h1 id="hero-title" className="mt-7 max-w-[15ch] text-5xl font-extrabold leading-[1.15] sm:text-6xl lg:text-7xl">
            The path from your <span className="accent">idea</span> to a <span className="accent">live website.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8"><b>DOUBLE AA STACK</b> turns your ideas into college projects, portfolios and business websites.</p>
          <div className="mt-9 flex flex-wrap gap-5">
            <Link to="/about" className="rounded-lg border-2 border-ink bg-white px-7 py-4 font-bold text-ink shadow-[5px_5px_0_#111827]">Learn more about us</Link>
            <Link to="/contact" className="rounded-lg border-2 border-white bg-brand px-7 py-4 font-bold text-white shadow-[5px_5px_0_rgb(255_255_255/0.4)]">Start a project</Link>
          </div>
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[3px] text-brand">
                What We Do
              </p>

              <h2 className="mt-4 font-heading text-3xl font-bold text-ink sm:text-5xl">
                Our Services
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-ink/80">
                We provide creative and reliable web development solutions
                designed around your needs.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand"
            >
              View All Services
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mx-auto grid max-w-3xl gap-10">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[3px] text-brand">
              Why Choose Us
            </p>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-ink sm:text-5xl">
              We Don't Just Build Websites.
              <span className="text-brand"> We Build Experiences.</span>
            </h2>

            <p className="mt-6 leading-8 text-ink/80">
              Every project deserves attention to detail. We focus on
              understanding your requirements and creating websites that combine
              modern design, performance and functionality.
            </p>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              Know More About Us
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: Palette,
                title: "Modern Design",
                description: "Clean, attractive and user-friendly interfaces.",
              },
              {
                icon: Code2,
                title: "Quality Development",
                description: "Reliable and maintainable development practices.",
              },
              {
                icon: Rocket,
                title: "Fast Performance",
                description: "Optimized websites for better user experience.",
              },
              {
                icon: CheckCircle2,
                title: "Responsive Design",
                description: "Websites that work across all screen sizes.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border-3 border-ink bg-white text-ink shadow-[7px_8px_0_#111827] p-7 transition hover:border-brand/40"
                >
                  <Icon size={30} className="text-brand" />

                  <h3 className="mt-6 font-heading text-lg font-semibold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-ink/80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[3px] text-brand">
                Our Portfolio
              </p>

              <h2 className="mt-4 font-heading text-3xl font-bold text-ink sm:text-5xl">
                Featured Projects
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-ink/80">
                A glimpse of our creativity, ideas and development work.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand"
            >
              Explore All Projects
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* WORKING PROCESS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[3px] text-brand">
              How We Work
            </p>

            <h2 className="mt-5 font-heading text-3xl font-bold text-ink sm:text-5xl">
              Simple Process.
              <span className="text-brand"> Great Results.</span>
            </h2>

            <p className="mt-5 leading-8 text-ink/80">
              From your first idea to the final launch, we keep the process
              simple and transparent.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Discover",
                description: "We understand your ideas and requirements.",
              },
              {
                number: "02",
                title: "Plan & Design",
                description: "We plan the structure and design your website.",
              },
              {
                number: "03",
                title: "Develop",
                description: "We transform the design into a working website.",
              },
              {
                number: "04",
                title: "Deliver",
                description: "We test, launch and deliver your website.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border-l-2 border-brand/40 pl-6"
              >
                <span className="font-heading text-4xl font-bold text-brand">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-ink">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-ink/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-24 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-ink stripes text-white px-7 py-20 text-center sm:px-12">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-red-500/20 blur-[100px]" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[3px] text-white">
              Have a Project in Mind?
            </p>

            <h2 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
              Let's Build Something
              <span className="accent"> Amazing Together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-white">
              Have an idea? We'd love to hear about it. Let's discuss your
              project and bring your vision to life.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand transition hover:bg-mist"
            >
              Let's Talk
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

