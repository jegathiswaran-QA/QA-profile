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
      <h3 className="title">Domain Knowledge</h3>
      <p className="subtitle">
        Business domains I have tested and understand end to end.
      </p>
      <div className="dgrid">
        {DOMAINS.map((domain) => {
          const Icon = DOMAIN_ICONS[domain.id];
          return (
            <article
              key={domain.id}
              className="dcard"
              style={{ "--h": domain.hue } as CSSProperties}
            >
              <div className="dico">
                <Icon />
              </div>
              <h4>{domain.title}</h4>
              <p>{domain.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
