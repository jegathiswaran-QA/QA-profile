import type { CSSProperties } from "react";
import {
  BadgePercent,
  Briefcase,
  Car,
  FileText,
  Home,
  Layers,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { DOMAINS, type DomainItem } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

const DOMAIN_ICONS: Record<DomainItem["id"], typeof ShoppingCart> = {
  ecommerce: ShoppingCart,
  taxi: Car,
  jobs: Briefcase,
  tax: FileText,
  erp: Layers,
  crm: Users,
  realestate: Home,
  subscription: BadgePercent,
  ads: TrendingUp,
};

export function Domains() {
  return (
    <section id="domain" className="reveal">
      <SectionHead
        index="06"
        eyebrow="Domains"
        title="Domain Knowledge"
        subtitle="Business domains I have tested and understand end to end."
      />

      <div className="dgrid">
        {DOMAINS.map((domain, idx) => {
          const Icon = DOMAIN_ICONS[domain.id];
          return (
            <article
              key={domain.id}
              className="dcard"
              data-spotlight
              style={{ "--h": domain.hue } as CSSProperties}
            >
              <div className="dhead">
                <div className="dico">
                  <Icon />
                </div>
                <span className="dnum">{String(idx + 1).padStart(2, "0")}</span>
              </div>
              <div className="dcopy">
                <h4>{domain.title}</h4>
                <p>{domain.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
