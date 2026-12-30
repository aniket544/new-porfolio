import { motion, useReducedMotion } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "Ovin",
    category: "Company website",
    description:
      "The main Ovin company website: a home for the company profile, services, team, pricing and business information, with bid information extraction.",
    image: "/tech/ovin.png",
    imageAlt: "Ovin company website preview",
    accent: "#22c5c7",
    tags: ["Company platform", "Business services", "Bid insights"],
  },
  {
    number: "02",
    name: "Tedo",
    category: "AI bid generator",
    description:
      "An AI-powered bidding platform that helps prepare bids, fill tender forms and check eligibility—making the submission process more efficient.",
    image: "/tech/tedo.png",
    imageAlt: "Tedo AI bid platform preview",
    accent: "#27c4c0",
    tags: ["AI assistance", "Bid generation", "Eligibility checks"],
  },
  {
    number: "03",
    name: "OvinCodex",
    category: "IT solutions",
    description:
      "Ovin’s technology division, building websites and digital products, maintaining existing platforms and helping clients solve technical problems.",
    image: "/tech/ovincodex1.png",
    imageAlt: "OvinCodex IT solutions website preview",
    accent: "#7c83f6",
    tags: ["Web development", "Digital products", "IT support"],
  },
  {
    number: "04",
    name: "OvinCodex CRM",
    category: "Sales management",
    description:
      "An internal CRM for the sales team to organize customer information, manage clients, track leads and keep sales work moving in a clear workflow.",
    image: "/tech/ovincodexcrm.png",
    imageAlt: "OvinCodex CRM dashboard preview",
    accent: "#54c9a5",
    tags: ["Lead tracking", "Client management", "Sales workflow"],
  },
];

const Work = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#08090b] px-5 py-24 sm:px-8 md:px-12 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(78,91,130,0.12),transparent_68%)] blur-3xl"
      />

      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
              03 <span className="mx-2 text-zinc-700">/</span> Selected work
            </p>
            <h2 className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl">
              Projects with
              <span className="block text-zinc-500">a purpose.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
            A closer look at the company platforms and tools I work on—from
            business websites to bid preparation and sales workflows.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-7">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0.15 : 0.65,
                delay: reduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -5, borderColor: `${project.accent}66` }}
              className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#0d0e11] transition-colors duration-300"
            >
              <div
                className="relative aspect-[2.15/1] overflow-hidden border-b border-white/[0.06] bg-[#101216] p-2 sm:p-3"
                style={{
                  backgroundImage: `radial-gradient(ellipse at 50% 45%, ${project.accent}1a, transparent 70%)`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.16]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
                    backgroundSize: "34px 34px",
                    maskImage: "linear-gradient(to bottom, black, transparent 85%)",
                  }}
                />
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="relative h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
                <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-wider text-zinc-300 backdrop-blur-md sm:left-6 sm:top-6">
                  PROJECT {project.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.16em]"
                    style={{ color: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-600">
                    {project.number} / 04
                  </span>
                </div>

                <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-zinc-200 sm:text-[28px]">
                  {project.name}
                </h3>
                <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-[15px]">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] tracking-wide text-zinc-400 sm:text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
