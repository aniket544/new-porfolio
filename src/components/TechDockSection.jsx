import { ToolDock, ToolDockTile } from "./ui/techstack";

function logo(label, src, tile, fit = "size-[58%]") {
  return {
    label,
    icon: (
      <ToolDockTile className={tile}>
        <img
          src={src}
          alt=""
          draggable={false}
          className={`${fit} object-contain`}
        />
      </ToolDockTile>
    ),
  };
}

const techItems = [
  logo("Python", "/tech/python.svg", "bg-[#1e1e1e]"),
  logo("React", "/tech/react.svg", "bg-[#1e1e1e]"),
  logo("Django", "/tech/django.svg", "bg-[#092e20]", "size-[52%]"),
  logo("PostgreSQL", "/tech/postgresql.svg", "bg-white"),
  logo("MongoDB", "/tech/mongodb.svg", "bg-[#0f1f18]"),
  logo("JavaScript", "/tech/javascript.svg", "bg-[#f7df1e]", "size-[62%]"),
  logo("HTML", "/tech/html.svg", "bg-[#1e1e1e]"),
  logo("Bootstrap", "/tech/bootstrap.svg", "bg-[#5a32a3]"),
  logo("Jupyter", "/tech/jupyter.svg", "bg-white"),
  logo("Render", "/tech/render.svg", "!bg-[#111827]"),
  logo("GitHub", "/tech/github.svg", "bg-[#f4f4f5]", "size-[54%]"),
  logo("Tailwind CSS", "/tech/tailwindcss.svg", "bg-[#17202a]"),
  logo("Vite", "/tech/vite.svg", "bg-[#242424]"),
  logo("Vercel", "/tech/vercel.svg", "!bg-black", "size-[46%]"),
  logo("Supabase", "/tech/supabase.svg", "bg-[#171717]", "size-[54%]"),
];

export default function TechDockSection() {
  return (
    <section
      aria-label="Technology stack"
      className="relative z-30 -mt-[72px] mb-[-72px] h-[144px] sm:-mt-[80px] sm:mb-[-80px] sm:h-[160px] md:-mt-[90px] md:mb-[-90px] md:h-[180px] flex items-center justify-center overflow-visible px-1 sm:px-4 pointer-events-auto"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120px] w-[min(94%,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(70,120,220,0.26)_0%,rgba(75,85,180,0.13)_34%,rgba(12,12,12,0)_72%)] blur-xl" />
      <ToolDock
        items={techItems}
        label="Technology stack"
        size={66}
        overlap={0.12}
      />
    </section>
  );
}
