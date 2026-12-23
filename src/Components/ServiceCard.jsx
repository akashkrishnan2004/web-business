import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <div className="group rounded-2xl border-3 border-ink bg-white text-ink shadow-[7px_8px_0_#111827] p-7 transition duration-300 hover:-translate-y-2 hover:border-brand/50">

      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-mist text-brand">
        <Icon size={28} />
      </div>

      <h3 className="mt-7 font-heading text-xl font-semibold text-ink">
        {service.title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-ink/80">
        {service.description}
      </p>

      <div className="mt-6 flex flex-col gap-3 rounded-3xl border-2 border-ink bg-brand p-6">
        {service.features.map((feature) => (
          <div key={feature} className="flex items-center gap-3 text-sm text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {feature}
          </div>
        ))}
      </div>

      <Link
        to="/contact"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand transition group-hover:gap-3"
      >
        Get Started <span className="sr-only">with {service.title}</span> <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}
