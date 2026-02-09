import { cn } from "@/lib/utils";
import type { ResumeData } from "@/store/useResumeStore";

interface BaseTemplateProps {
  data: ResumeData;
  className?: string;
  children?: React.ReactNode;
}

export function BaseTemplate({
  className,
  children,
}: Readonly<BaseTemplateProps>) {
  return (
    <div
      className={cn(
        "min-h-280.75 w-198.5 bg-white text-black mx-auto overflow-hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  title,
  children,
  className,
}: Readonly<{
  title: string;
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <section className={cn("space-y-4", className)}>
      <h2 className="text-lg font-semibold border-b pb-2">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
