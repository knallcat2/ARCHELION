import { BookOpen } from "lucide-react";
import { LoreSection } from "../data";

interface SidebarProps {
  sections: LoreSection[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export function Sidebar({ sections, activeId, onSelect }: SidebarProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="p-6 md:p-8 flex flex-col items-center text-center gap-3">
        <BookOpen className="text-rofan-emerald" size={24} />
        <div>
          <div className="flex justify-center items-center space-x-4 mb-1">
            <div className="h-[1px] w-8 bg-rofan-gold"></div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-rofan-gold font-bold">
              Lore Compendium
            </p>
            <div className="h-[1px] w-8 bg-rofan-gold"></div>
          </div>
          <h1 className="font-heading text-2xl font-black text-rofan-emerald uppercase tracking-tighter italic mt-1">
            ARCHELION
          </h1>
        </div>
      </div>
      
      <div className="px-6 pb-4">
        <div className="w-full h-px bg-rofan-gold/30"></div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSelect(section.id)}
            className={`w-full text-left px-4 py-3 rounded-none border transition-all duration-200 group flex items-center ${
              activeId === section.id
                ? "bg-rofan-emerald text-white border-rofan-emerald shadow-sm"
                : "bg-white border-rofan-border text-rofan-text/80 hover:bg-rofan-emerald/5 hover:border-rofan-emerald/30"
            }`}
          >
            <span
              className={`mr-3 text-[10px] font-bold ${
                activeId === section.id ? "text-rofan-gold" : "text-rofan-gold/60 group-hover:text-rofan-emerald"
              }`}
            >
              ◈
            </span>
            <span className="font-medium text-sm">{section.title}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-6 text-center border-t border-rofan-gold/30 mt-auto">
        <p className="text-[10px] opacity-40 font-mono uppercase tracking-widest text-rofan-text">
          // ARCHELION-LORE <br/>
          STABILITY: NOMINAL
        </p>
      </div>
    </div>
  );
}
