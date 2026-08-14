import { motion, AnimatePresence } from "motion/react";
import { BookOpen } from "lucide-react";
import { LoreSection } from "../data";

export function LoreDisplay({ section }: { section: LoreSection }) {
  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={section.id}
        initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white p-5 md:p-12 border border-rofan-border shadow-sm flex flex-col relative my-2 md:my-8 mx-0 md:mx-auto min-h-0"
      >
        {/* Decorative corner elements */}
        <div className="absolute top-2 left-2 md:top-4 md:left-4 w-8 h-8 md:w-12 md:h-12 border-t border-l border-rofan-gold/30"></div>
        <div className="absolute top-2 right-2 md:top-4 md:right-4 w-8 h-8 md:w-12 md:h-12 border-t border-r border-rofan-gold/30"></div>
        
        <header className="text-center mb-8 md:mb-10 relative pt-2">
          {section.subtitle && (
            <div className="flex justify-center items-center space-x-4 mb-2">
              <div className="h-[1px] w-12 md:w-24 bg-rofan-gold"></div>
              <span className="text-xs tracking-[0.3em] uppercase text-rofan-gold font-bold">
                {section.subtitle}
              </span>
              <div className="h-[1px] w-12 md:w-24 bg-rofan-gold"></div>
            </div>
          )}
          <h2 className="text-3xl md:text-5xl font-black font-heading text-rofan-emerald uppercase tracking-tight md:tracking-tighter italic leading-tight md:leading-none break-keep">
            {section.title}
          </h2>
        </header>

        {section.quote && (
          <p className="text-center text-sm md:text-base font-heading italic text-rofan-text/70 mb-6 md:mb-8 px-2 md:px-4 leading-relaxed break-keep">
            "{section.quote}"
          </p>
        )}

        <div className="prose prose-rofan max-w-none text-rofan-text/90 leading-loose text-sm md:text-base mb-8 md:mb-10 whitespace-pre-wrap break-keep">
          {section.content}
        </div>

        {section.details && (
          <div className="mt-auto bg-rofan-paper/50 rounded-lg p-5 md:p-8 border border-rofan-border">
            <dl className="grid grid-cols-1 gap-y-3 md:grid-cols-2 md:gap-x-8 md:gap-y-4 text-sm md:text-base">
              {Object.entries(section.details).map(([key, value]) => (
                <div key={key} className="flex flex-col md:flex-row md:justify-between md:items-center bg-rofan-emerald-light p-3 md:p-2 rounded text-sm md:text-base border-b border-transparent gap-1">
                  <span className="font-bold text-rofan-emerald">{key}</span>
                  <span className="font-mono text-xs md:text-sm uppercase text-rofan-text/90 leading-snug">{value}</span>
                </div>
              ))}
            </dl>
          </div>
        )}

        {section.table && (
          <div className="mt-8 bg-rofan-emerald text-white p-5 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <BookOpen size={120} />
            </div>
            <table className="w-full text-xs md:text-sm text-left border-collapse relative z-10">
              <thead>
                <tr className="border-b border-rofan-emerald-light">
                  {section.table.headers.map((header, i) => (
                    <th key={i} className="pb-2 opacity-60 font-bold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-rofan-emerald-light">
                {section.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} className={`py-3 ${j === 0 ? "font-bold" : "opacity-90"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.article>
    </AnimatePresence>
  );
}
