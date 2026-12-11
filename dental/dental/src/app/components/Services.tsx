"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPublicServices } from "@/lib/api";

const DEFAULT_SERVICES: ServiceItem[] = [
  { label: "Check-up and clean", description: "Pearly whites in need of a buff and polish? Healthy, fresh smiles are made here.", image: "/images/hero-tooth.png" },
  { label: "Teeth whitening", description: "Take your teeth from dull to dazzling with our whitening treatments.", image: "/images/services/aesthetic-dentistry.png" },
  { label: "Emergency dental", description: "Sudden toothache or a chipped tooth? Get seen and out of pain today.", image: "/images/hero-tooth1.png" },
  { label: "Dental implants", description: "Goodbye gaps. Natural-looking, long-lasting replacements for missing teeth.", image: "/images/services/implantology.png" },
  { label: "Teeth straightening", description: "Braces and clear aligners for a straighter smile, at a pace that suits you.", image: "/images/services/orthodontics.png" },
  { label: "Aesthetic dentistry", description: "Veneers, bonding and smile makeovers tailored to your face.", image: "/images/services/aesthetic-dentistry.png" },
];

function getFallbackImage(name: string, category?: string | null): string {
  const text = `${name} ${category || ""}`.toLowerCase();
  if (text.includes("ortho") || text.includes("brace") || text.includes("align")) return "/images/services/orthodontics.png";
  if (text.includes("implant") || text.includes("surg") || text.includes("extract")) return "/images/services/implantology.png";
  if (text.includes("clean") || text.includes("check") || text.includes("fill")) return "/images/hero-tooth.png";
  return "/images/services/aesthetic-dentistry.png";
}

function describe(category?: string | null, durationMinutes?: number | null): string {
  const parts = [category, durationMinutes ? `${durationMinutes} min appointment` : null].filter(Boolean);
  return parts.length ? parts.join(" · ") : "Ask our team how this treatment can help your smile.";
}

export interface ServiceItem {
  id?: string;
  label: string;
  description: string;
  image: string;
}

interface PublicTreatment {
  id: string;
  name: string;
  description?: string | null;
  category?: string | null;
  durationMinutes?: number | null;
  imageUrl?: string | null;
}

export default function Services({ tenantSlug }: { tenantSlug?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const activeTenantSlug = tenantSlug || process.env.NEXT_PUBLIC_TENANT_SLUG || "chitwan-dental";

  useEffect(() => {
    let isMounted = true;
    async function loadServices() {
      try {
        const res = await getPublicServices({ tenantSlug: activeTenantSlug });
        const items = res?.data?.data?.treatments;
        if (isMounted && Array.isArray(items) && items.length > 0) {
          setServices(items.map((t: PublicTreatment) => ({
            id: t.id,
            label: t.name,
            description: t.description || describe(t.category, t.durationMinutes),
            image: t.imageUrl || getFallbackImage(t.name, t.category),
          })));
        }
      } catch (err) {
        console.error("Failed to load treatments:", err);
      }
    }
    loadServices();
    return () => { isMounted = false; };
  }, [activeTenantSlug]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".service-card");
    const step = card ? card.offsetWidth + 16 : 480;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section id="services" className="services-section section-space" aria-labelledby="services-heading">
      <div className="site-container section-head">
        <h2 id="services-heading" className="display">All the dental care you need, right when you need it</h2>
        <div className="arrow-group">
          <button type="button" className="arrow-btn" onClick={() => scroll(-1)} aria-label="Previous treatments"><ArrowLeft size={20} strokeWidth={1.5} /></button>
          <button type="button" className="arrow-btn" onClick={() => scroll(1)} aria-label="Next treatments"><ArrowRight size={20} strokeWidth={1.5} /></button>
        </div>
      </div>
      <div ref={trackRef} className="services-track" tabIndex={0} aria-label="Treatments">
        {services.map((item, i) => (
          <Link key={`${item.id || item.label}-${i}`} href={`/booking?service=${encodeURIComponent(item.label)}`} className="service-card">
            <div className="service-copy">
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </div>
            <div className="service-image">
              <Image src={item.image} alt="" fill sizes="(max-width: 800px) 85vw, 470px" />
            </div>
          </Link>
        ))}
      </div>
      <div className="center-row">
        <Link href="/booking" className="btn btn-dark">Book a treatment</Link>
      </div>
    </section>
  );
}
