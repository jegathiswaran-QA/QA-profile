"use client";

import { Maximize2, ZoomIn } from "lucide-react";
import { AWARD, BASE_PATH } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

interface AwardsProps {
  onOpenCert: () => void;
}

export function Awards({ onOpenCert }: AwardsProps) {
  return (
    <section id="awards" className="reveal">
      <SectionHead
        index="05"
        eyebrow="Recognition"
        title="Awards & Recognition"
        subtitle="Honoured for quality precision, ownership and attention to detail."
      />

      <article className="award-card" data-spotlight>
        <div className="award-media">
          <button
            type="button"
            className="award-frame"
            data-open-cert
            aria-label="View full Certificate of Appreciation"
            onClick={onOpenCert}
          >
            <img
              src={`${BASE_PATH}/award-certificate.jpg`}
              width={1024}
              height={733}
              loading="lazy"
              alt={AWARD.imageAlt}
            />
            <span className="award-zoom">
              <ZoomIn aria-hidden="true" />
              View Certificate
            </span>
          </button>
        </div>

        <div className="award-info">
          <h4>{AWARD.title}</h4>
          <p className="award-org">{AWARD.organization}</p>
          <blockquote className="award-quote">{AWARD.quote}</blockquote>
          <p className="award-desc">
            Presented to <strong>{AWARD.recipient}</strong>{" "}
            {AWARD.descriptionSuffix}
          </p>
          <div className="award-actions">
            <button
              type="button"
              className="btn award-btn"
              data-open-cert
              onClick={onOpenCert}
            >
              <Maximize2 aria-hidden="true" />
              Inspect Full Certificate
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
