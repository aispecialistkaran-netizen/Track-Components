import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ManufacturingCta() {
  return (
    <section className="py-20 bg-primary/5 dark:bg-primary/10 border-y border-primary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">
              Manufacturing and <span className="text-primary">Assembly</span>
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 font-medium">
              Partner with us for precision-engineered manufacturing and assembly solutions tailored to meet your automotive requirements.
            </p>
          </div>
          
          <div className="shrink-0">
            <Link 
              href="/contact"
              className="group relative overflow-hidden inline-flex h-14 items-center justify-center rounded-full bg-primary px-10 text-lg font-bold text-white shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute left-0 top-0 bottom-0 w-0 bg-red-600 transition-all duration-500 ease-out group-hover:w-full"></span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
