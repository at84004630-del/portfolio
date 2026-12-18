import type React from "react";
import type { CardTone } from "@/data/portfolio-data";

export function updateSpotlight(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export const TONE_STYLES: Record<
  CardTone,
  {
    canvas: string;
    pill: string;
    accentText: string;
    dot: string;
  }
> = {
  coral: {
    canvas:
      "bg-gradient-to-br from-[#FFF1EB] via-[#FFF9F6] to-[#FDE4D8] dark:from-[#261914] dark:via-[#1C1614] dark:to-[#2B1B15]",
    pill: "bg-[#EA580C]/10 text-[#C2410C] dark:text-[#FDBA74] border-[#EA580C]/20",
    accentText: "text-[#C2410C] dark:text-[#FB923C]",
    dot: "bg-[#EA580C]",
  },
  amber: {
    canvas:
      "bg-gradient-to-br from-[#FFF6E0] via-[#FFFDF7] to-[#FDE8B4]/80 dark:from-[#241F13] dark:via-[#1C1914] dark:to-[#282011]",
    pill: "bg-[#D97706]/10 text-[#B45309] dark:text-[#FCD34D] border-[#D97706]/20",
    accentText: "text-[#B45309] dark:text-[#FBBF24]",
    dot: "bg-[#D97706]",
  },
  emerald: {
    canvas:
      "bg-gradient-to-br from-[#E6FBF1] via-[#F6FEF9] to-[#C6F4DF]/80 dark:from-[#12221B] dark:via-[#141C19] dark:to-[#12291F]",
    pill: "bg-[#059669]/10 text-[#047857] dark:text-[#6EE7B7] border-[#059669]/20",
    accentText: "text-[#047857] dark:text-[#34D399]",
    dot: "bg-[#059669]",
  },
  sky: {
    canvas:
      "bg-gradient-to-br from-[#EAF2FF] via-[#F8FAFF] to-[#D1E3FF]/80 dark:from-[#141D2B] dark:via-[#151921] dark:to-[#142234]",
    pill: "bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#93C5FD] border-[#2563EB]/20",
    accentText: "text-[#1D4ED8] dark:text-[#60A5FA]",
    dot: "bg-[#2563EB]",
  },
  indigo: {
    canvas:
      "bg-gradient-to-br from-[#ECEFFF] via-[#F8F9FF] to-[#D9DFFF]/80 dark:from-[#1B182B] dark:via-[#171621] dark:to-[#1E1A33]",
    pill: "bg-[#4F46E5]/10 text-[#4338CA] dark:text-[#A5B4FC] border-[#4F46E5]/20",
    accentText: "text-[#4338CA] dark:text-[#818CF8]",
    dot: "bg-[#4F46E5]",
  },
  rose: {
    canvas:
      "bg-gradient-to-br from-[#FFECEF] via-[#FFF8F9] to-[#FFD8DF]/80 dark:from-[#28161C] dark:via-[#1D1517] dark:to-[#2C161E]",
    pill: "bg-[#E11D48]/10 text-[#BE123C] dark:text-[#FDA4AF] border-[#E11D48]/20",
    accentText: "text-[#BE123C] dark:text-[#FB7185]",
    dot: "bg-[#E11D48]",
  },
};
