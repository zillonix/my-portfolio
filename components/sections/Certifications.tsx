"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Award, ZoomIn } from "lucide-react";
import { certifications } from "@/data/certifications";
import type { Certification } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertModal } from "@/components/ui/CertModal";
import { SpotlightOverlay } from "@/components/ui/SpotlightOverlay";
import { trackSpotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

export function Certifications() {
  const [active, setActive] = useState<Certification | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="certifications" className="scroll-mt-20 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Certifications"
          title="Training & credentials"
          description="Click any card to preview the certificate."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => {
            const hasImage = Boolean(cert.certificateImage ?? cert.image);
            const previewSrc = cert.certificateImage ?? cert.image ?? null;
            const previewAlt = cert.certificateImageAlt ?? cert.imageAlt ?? cert.name;
            const isClickable = Boolean(cert.certificateImage);

            const Tag = isClickable ? "button" : "div";

            return (
              <motion.div
                key={cert.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : i * 0.08 }}
              >
                {/* Using a polymorphic approach: button when clickable, div otherwise */}
                <Tag
                  {...(isClickable
                    ? {
                        type: "button" as const,
                        onClick: () => setActive(cert),
                        "aria-label": `View certificate: ${cert.name}`,
                        "aria-haspopup": "dialog" as const,
                      }
                    : {})}
                  onPointerMove={trackSpotlight}
                  className={cn(
                    "group relative w-full overflow-hidden rounded-2xl glass-card text-left",
                    "[--mx:50%] [--my:50%]",
                    "transition-all duration-300",
                    "hover:border-accent/50 hover:shadow-[0_0_0_1px_hsl(var(--accent)/0.3),0_8px_32px_hsl(var(--accent)/0.10)]",
                    isClickable &&
                      "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    // Wide cards (event photo) span full row on sm+
                    cert.image && !cert.certificateImage ? "sm:col-span-2" : "",
                  )}
                >
                  <SpotlightOverlay />

                  {/* ── Certificate / event image thumbnail ── */}
                  {hasImage && previewSrc ? (
                    <div className="relative overflow-hidden">
                      <div
                        className={cn(
                          "relative w-full overflow-hidden",
                          cert.certificateImage
                            ? "aspect-[3/2] bg-slate-950/60" // cert doc — dark glass backdrop
                            : "aspect-[21/9]",               // event photo banner
                        )}
                      >
                        <Image
                          src={previewSrc}
                          alt={previewAlt}
                          fill
                          quality={90}
                          sizes="(max-width: 768px) 100vw, 450px"
                          className={cn(
                            "transition-transform duration-500 ease-out",
                            "motion-safe:group-hover:scale-105",
                            // Cert docs: contain so portrait/landscape both show fully.
                            // Event photos: cover for a full-bleed banner effect.
                            cert.certificateImage
                              ? "object-contain p-2"
                              : "object-cover",
                          )}
                        />

                        {/* ── "View Certificate" hover overlay ── */}
                        {isClickable && (
                          <div
                            aria-hidden="true"
                            className={cn(
                              "absolute inset-0 flex flex-col items-center justify-center gap-2",
                              "bg-black/0 transition-all duration-300",
                              "group-hover:bg-black/55",
                            )}
                          >
                            <ZoomIn
                              className={cn(
                                "h-8 w-8 text-white opacity-0 drop-shadow-lg",
                                "transition-all duration-300",
                                "group-hover:opacity-100 motion-safe:group-hover:scale-110",
                              )}
                            />
                            <span
                              className={cn(
                                "rounded-full border border-white/40 bg-white/15 px-3 py-1",
                                "font-mono text-xs font-semibold tracking-widest text-white opacity-0",
                                "backdrop-blur-sm transition-all duration-300",
                                "group-hover:opacity-100",
                              )}
                            >
                              VIEW CERTIFICATE
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : null}

                  {/* ── Card body ── */}
                  <div className="flex items-start gap-4 p-5">
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                        "bg-accent/15 text-accent",
                        "transition-colors duration-300 group-hover:bg-accent/25",
                      )}
                    >
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground leading-snug">
                        {cert.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {cert.issuer}
                        {cert.year ? (
                          <span className="font-mono"> · {cert.year}</span>
                        ) : null}
                      </p>

                      {cert.description ? (
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {cert.description}
                        </p>
                      ) : null}

                      {cert.focusAreas?.length ? (
                        <ul className="mt-2.5 space-y-1.5">
                          {cert.focusAreas.map((area) => (
                            <li
                              key={area}
                              className="flex gap-2 text-sm text-muted-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              />
                              {area}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {/* "Click to preview" hint on cards with no image */}
                      {isClickable && !hasImage ? (
                        <p className="mt-2 font-mono text-xs text-accent/70">
                          Click to view certificate →
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Tag>
              </motion.div>
            );
          })}
        </div>
      </div>

      <CertModal cert={active} onClose={() => setActive(null)} />
    </section>
  );
}
