import Image from "next/image";
import { ExternalLink, FileText } from "lucide-react";
import type { Achievement } from "@/types";
import { IssuerLogo } from "@/components/ui/IssuerLogo";
import { cn, isValidExternalUrl } from "@/lib/utils";

interface AchievementCardProps {
  achievement: Achievement;
  className?: string;
}

export function AchievementCard({
  achievement,
  className,
}: AchievementCardProps) {
  const showImage = Boolean(
    achievement.certificateImage && achievement.imageAvailable
  );
  const showPdf = Boolean(
    achievement.certificatePdf && achievement.pdfAvailable
  );
  const showVerification = isValidExternalUrl(achievement.verificationUrl);

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-blue-100 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-md",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 min-w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white px-2 transition-colors group-hover:border-blue-300">
          <IssuerLogo logo={achievement.issuerLogo} />
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[11px] font-medium text-blue-700">
          {achievement.badge}
        </span>
      </div>

      {showImage && achievement.certificateImage ? (
        <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <Image
            src={achievement.certificateImage}
            alt={`${achievement.title} certificate`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized={achievement.certificateImage.toLowerCase().endsWith(".svg")}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="mt-5 flex-1">
        <h3 className="text-lg font-semibold tracking-tight text-slate-950">
          {achievement.title}
        </h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-slate-600">
          <span>{achievement.issuer}</span>
          {achievement.year ? (
            <>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="font-mono text-xs text-slate-500">
                {achievement.year}
              </span>
            </>
          ) : null}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {achievement.description}
        </p>
      </div>

      {showPdf || showVerification ? (
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4">
          {showPdf && achievement.certificatePdf ? (
            <a
              href={achievement.certificatePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 transition-colors hover:text-blue-800"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Certificate PDF
            </a>
          ) : null}

          {showVerification ? (
            <a
              href={achievement.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
            >
              Verify
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
