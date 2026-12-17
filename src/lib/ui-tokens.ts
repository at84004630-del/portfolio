import type { CardTone } from "@/data/portfolio-data";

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
    canvas: "bg-gradient-to-br from-[#FFF4EF] via-[#FFF9F6] to-[#FDECE4] dark:from-[#241915] dark:via-[#1C1614] dark:to-[#281A15]",
    pill: "bg-[#EA580C]/10 text-[#C2410C] dark:text-[#FDBA74] border-[#EA580C]/20",
    accentText: "text-[#C2410C] dark:text-[#FB923C]",
    dot: "bg-[#EA580C]",
  },
  amber: {
    canvas: "bg-gradient-to-br from-[#FFF9EB] via-[#FFFDF7] to-[#FEF3C7]/70 dark:from-[#241F14] dark:via-[#1C1914] dark:to-[#261F12]",
    pill: "bg-[#D97706]/10 text-[#B45309] dark:text-[#FCD34D] border-[#D97706]/20",
    accentText: "text-[#B45309] dark:text-[#FBBF24]",
    dot: "bg-[#D97706]",
  },
  emerald: {
    canvas: "bg-gradient-to-br from-[#ECFDF5] via-[#F6FEF9] to-[#D1FAE5]/70 dark:from-[#12221C] dark:via-[#141C19] dark:to-[#13261E]",
    pill: "bg-[#059669]/10 text-[#047857] dark:text-[#6EE7B7] border-[#059669]/20",
    accentText: "text-[#047857] dark:text-[#34D399]",
    dot: "bg-[#059669]",
  },
  sky: {
    canvas: "bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFF] to-[#DBEAFE]/70 dark:from-[#141D29] dark:via-[#151921] dark:to-[#141F2E]",
    pill: "bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#93C5FD] border-[#2563EB]/20",
    accentText: "text-[#1D4ED8] dark:text-[#60A5FA]",
    dot: "bg-[#2563EB]",
  },
  indigo: {
    canvas: "bg-gradient-to-br from-[#EEF2FF] via-[#F8F9FF] to-[#E0E7FF]/75 dark:from-[#1A1829] dark:via-[#171621] dark:to-[#1C192E]",
    pill: "bg-[#4F46E5]/10 text-[#4338CA] dark:text-[#A5B4FC] border-[#4F46E5]/20",
    accentText: "text-[#4338CA] dark:text-[#818CF8]",
    dot: "bg-[#4F46E5]",
  },
  rose: {
    canvas: "bg-gradient-to-br from-[#FFF1F2] via-[#FFF8F9] to-[#FFE4E6]/75 dark:from-[#26161B] dark:via-[#1D1517] dark:to-[#29171D]",
    pill: "bg-[#E11D48]/10 text-[#BE123C] dark:text-[#FDA4AF] border-[#E11D48]/20",
    accentText: "text-[#BE123C] dark:text-[#FB7185]",
    dot: "bg-[#E11D48]",
  },
};
