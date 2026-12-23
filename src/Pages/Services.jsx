import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

import { services } from "../Data/service";
import ServiceCard from "../Components/ServiceCard";

export default function Services() {
  return (
    <main>

      {/* PAGE HERO */}
      <section className="relative overflow-hidden stripes text-white py-24">

        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-4xl px-5 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[3px] text-white">
            What We Offer
          </p>

          <h1 className="mt-6 font-heading text-4xl font-bold text-white sm:text-6xl">
            Services Designed
            <span className="accent"> Around You.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white">
            From student projects to professional business websites,
            we provide solutions that bring your ideas to life.
          </p>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <h2 className="sr-only">Our services</h2>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="grid items-center gap-12 md:grid-cols-2">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[3px] text-brand">
                Our Commitment
              </p>

              <h2 className="mt-5 font-heading text-3xl font-bold text-ink sm:text-4xl">
                Quality Work.
                <span className="text-brand"> Every Time.</span>
              </h2>

              <p className="mt-5 leading-8 text-ink/80">
                We focus on understanding your requirements and providing
                solutions that match your goals.
              </p>
            </div>

            <div className="space-y-5">
              {[
                "Modern and responsive websites",
                "Clean and maintainable code",
                "User-friendly interfaces",
                "Clear project communication",
                "Reliable delivery and support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <CheckCircle2 className="shrink-0 text-brand" size={22} />
                  <p className="text-ink/80">{item}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">

        <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
          Have Something in Mind?
        </h2>

        <p className="mt-5 text-ink/80">
          Let's discuss your next project.
        </p>

        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white transition hover:bg-ink"
        >
          Start a Project
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}
