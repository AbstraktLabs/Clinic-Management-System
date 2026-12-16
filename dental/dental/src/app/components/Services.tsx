"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPublicServices } from "@/lib/api";
import { ToothOutline, MirrorOutline } from "./Decor";

/* The file name has a space, so it is URL-encoded. */
const CLEAN_IMAGE = "/clean%20up.jpeg";

function getFallbackImage(name: string, category?: string | null): string {
  const text = `${name} ${category || ""}`.toLowerCase();
  if (text.includes("ortho") || text.includes("brace") || text.includes("align")) return "/images/services/orthodontics.png";
  if (text.includes("implant") || text.includes("surg") || text.includes("extract")) return "/images/services/implantology.png";
  if (text.includes("clean") || text.includes("check") || text.includes("fill")) return CLEAN_IMAGE;
  return "/images/services/aesthetic-dentistry.png";
}

export interface ServiceItem {
  id?: string;
  label: string;
  description?: string;
  category?: string | null;
  image: string;
}

interface PublicTreatment {
  id: string;
  name: string;
  description?: string | null;
  category?: string | null;
  imageUrl?: string | null;
}

export default function Services({ tenantSlug }: { tenantSlug?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [category, setCategory] = useState("");
  const categories = [...new Set(services.map(item => item.category).filter((name): name is string => !!name))];
  const visibleServices = category ? services.filter(item => item.category === category) : services;
  const [loading, setLoading] = useState(true);
  const activeTenantSlug = tenantSlug || process.env.NEXT_PUBLIC_TENANT_SLUG || "chitwan-dental";

  useEffect(() => {
    let isMounted = true;
    async function loadServices() {
      try {
        const res = await getPublicServices({ tenantSlug: activeTenantSlug });
        const items = res?.data?.data?.treatments;
        if (isMounted && Array.isArray(items)) {
          setCategory("");
          setServices(items.map((t: PublicTreatment) => ({
            id: t.id,
            label: t.name,
            description: t.description?.trim(),
            category: t.category?.trim(),
            image: t.imageUrl || getFallbackImage(t.name, t.category),
          })));
        }
      } catch (err) {
        console.error("Failed to load treatments:", err);
      } finally {
        if (isMounted) setLoading(false);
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
      <div className="deco" aria-hidden="true">
        <ToothOutline className="deco-svg" />
        <MirrorOutline className="deco-svg deco-small" />
      </div>
      <div className="site-container section-head">
        <h2 id="services-heading" className="display">Treatments for every stage of your smile</h2>
        {categories.length > 0 && (
          <div className="service-filters" role="group" aria-label="Filter treatments by category">
            {["", ...categories].map(name => (
              <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
                {name || "All treatments"}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="site-container carousel">
        {loading ? (
          <p className="text-center text-sm opacity-70 py-8">Loading treatments...</p>
        ) : services.length === 0 ? (
          <p className="text-center text-sm opacity-70 py-8">No treatments available at the moment.</p>
        ) : (
          <>
            <button type="button" className="arrow-btn carousel-arrow carousel-prev" onClick={() => scroll(-1)} aria-label="Previous treatments"><ArrowLeft size={20} strokeWidth={1.5} /></button>
            <div key={category} ref={trackRef} className="services-track" tabIndex={0} aria-label="Treatments">
              {visibleServices.map((item, i) => (
                <Link key={`${item.id || item.label}-${i}`} href={`/booking?service=${encodeURIComponent(item.label)}`} className="service-card">
                  <div className="service-copy">
                    <h3>{item.label}</h3>
                    {item.category && <p>{item.category}</p>}
                    {item.description && <p>{item.description}</p>}
                  </div>
                  <div className="service-image">
                    <Image src={item.image} alt="" fill sizes="(max-width: 800px) 85vw, 470px" />
                  </div>
                </Link>
              ))}
            </div>
            <button type="button" className="arrow-btn carousel-arrow carousel-next" onClick={() => scroll(1)} aria-label="Next treatments"><ArrowRight size={20} strokeWidth={1.5} /></button>
          </>
        )}
      </div>
      <div className="center-row">
        <Link href="/booking" className="btn btn-dark">Book a treatment</Link>
      </div>
    </section>
  );
}
