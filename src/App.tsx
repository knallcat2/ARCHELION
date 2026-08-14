import { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { loreData } from "./data";
import { LoreDisplay } from "./components/LoreDisplay";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeSection = loreData.find((s) => s.id === activeSectionId);

  return (
    <div className="h-screen w-full flex flex-col bg-rofan-bg text-rofan-text md:p-6 font-serif box-border overflow-hidden">
      <div className="flex-1 flex flex-col md:flex-row border-[4px] md:border-[12px] border-double border-rofan-emerald relative overflow-hidden bg-rofan-bg box-border">
        {/* Inner floating border */}
        <div className="absolute top-1 left-1 right-1 bottom-1 md:top-4 md:left-4 md:right-4 md:bottom-4 border border-rofan-gold pointer-events-none opacity-40 z-50"></div>
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-rofan-border z-40 relative">
        <div className="flex items-center gap-2 text-rofan-emerald">
          <BookOpen size={20} />
          <span className="font-heading font-semibold">아르켈리온 기록관</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="text-rofan-emerald hover:text-rofan-gold transition-colors"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-10 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-rofan-border z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          sections={loreData}
          activeId={activeSectionId}
          onSelect={(id) => {
            setActiveSectionId(id);
            setIsSidebarOpen(false);
          }}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden bg-transparent flex items-center justify-center p-4 md:p-12 z-10">
        {!activeSectionId ? (
          <div className="text-center max-w-md mx-auto space-y-4 md:space-y-6 px-2 break-keep">
            <div className="w-16 h-16 mx-auto bg-rofan-emerald/5 rounded-full flex items-center justify-center mb-4 md:mb-6">
              <BookOpen className="text-rofan-gold w-8 h-8" />
            </div>
            <h1 className="font-heading text-3xl md:text-5xl font-black text-rofan-emerald uppercase tracking-tight md:tracking-tighter italic leading-tight">
              아르켈리온 안내서
            </h1>
            <p className="text-sm md:text-base italic opacity-70 mt-2 text-rofan-text leading-relaxed">
              마법과 혈통, 귀족의 권력이 교차하는 대륙.<br />
              에델바르 왕국과 발렌하르트 가문의 기록을 열어보십시오.
            </p>
            <div className="pt-4 border-t border-rofan-gold/20 w-32 mx-auto"></div>
          </div>
        ) : (
          <div className="w-full h-full max-w-4xl mx-auto overflow-y-auto custom-scrollbar">
            <LoreDisplay section={activeSection!} />
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
