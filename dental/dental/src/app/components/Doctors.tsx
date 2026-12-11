"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, User } from "lucide-react";
import { getPublicDoctors } from "@/lib/api";

const DEFAULT_DOCTORS: DoctorItem[] = [
  { name: "Dr. Anisha Rai", role: "Lead Dentist · Aesthetic Dentistry", image: "/images/services/aesthetic-dentistry.png", qualification: "BDS, MDS", experience: 8 },
  { name: "Dr. Bikash Shrestha", role: "Orthodontist", image: "/images/services/orthodontics.png", qualification: "MDS Orthodontics", experience: 6 },
  { name: "Dr. Priya Gurung", role: "Oral & Maxillofacial Surgeon", image: "/images/services/implantology.png", qualification: "MDS, Oral Surgery", experience: 10 },
  { name: "Dr. Suman Adhikari", role: "General & Preventive Care", image: "/images/hero-tooth.png", qualification: "BDS", experience: 5 },
];

function formatSpecialization(spec?: string | null): string {
  if (!spec) return "Dental Specialist";
  return spec.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

export interface DoctorItem {
  id?: string;
  name: string;
  role: string;
  image?: string | null;
  qualification?: string | null;
  experience?: number | null;
}

interface PublicDoctor {
  id: string;
  name: string;
  specialization?: string | null;
  imageUrl?: string | null;
  photoUrl?: string | null;
  qualification?: string | null;
  yearsOfExperience?: number | null;
  experience?: number | null;
}

export default function Doctors({ tenantSlug }: { tenantSlug?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [doctors, setDoctors] = useState<DoctorItem[]>(DEFAULT_DOCTORS);
  const activeTenantSlug = tenantSlug || process.env.NEXT_PUBLIC_TENANT_SLUG || "chitwan-dental";

  useEffect(() => {
    let isMounted = true;
    async function loadDoctors() {
      try {
        const res = await getPublicDoctors({ tenantSlug: activeTenantSlug });
        const items = res?.data?.data?.doctors;
        if (isMounted && Array.isArray(items) && items.length > 0) {
          setDoctors(items.map((d: PublicDoctor) => ({
            id: d.id,
            name: d.name,
            role: formatSpecialization(d.specialization),
            image: d.imageUrl || d.photoUrl || null,
            qualification: d.qualification,
            experience: d.yearsOfExperience ?? d.experience ?? null,
          })));
        }
      } catch (err) {
        console.error("Failed to load doctors:", err);
      }
    }
    loadDoctors();
    return () => { isMounted = false; };
  }, [activeTenantSlug]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".doctor-card");
    const step = card ? card.offsetWidth + 16 : 320;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section id="dentist" className="doctors-section section-space" aria-labelledby="doctors-heading">
      <div className="site-container section-head">
        <h2 id="doctors-heading" className="display">Meet the team looking after <span className="mark">your smile</span></h2>
        <div className="arrow-group">
          <button type="button" className="arrow-btn" onClick={() => scroll(-1)} aria-label="Previous dentists"><ArrowLeft size={20} strokeWidth={1.5} /></button>
          <button type="button" className="arrow-btn" onClick={() => scroll(1)} aria-label="Next dentists"><ArrowRight size={20} strokeWidth={1.5} /></button>
        </div>
      </div>
      <div ref={trackRef} className="doctors-track" tabIndex={0} aria-label="Our dentists">
        {doctors.map((doc, i) => (
          <article key={`${doc.id || doc.name}-${i}`} className="doctor-card">
            <div className="doctor-photo">
              {doc.image ? (
                <Image src={doc.image} alt={doc.name} fill sizes="(max-width: 800px) 80vw, 320px" />
              ) : (
                <span className="doctor-placeholder"><User size={44} strokeWidth={1.5} /></span>
              )}
              {doc.qualification && <span className="doctor-badge">{doc.qualification}</span>}
            </div>
            <div className="doctor-body">
              <h3>{doc.name}</h3>
              <p>{doc.role}</p>
              {typeof doc.experience === "number" && doc.experience > 0 && (
                <p className="doctor-meta">{doc.experience} {doc.experience === 1 ? "year" : "years"} experience</p>
              )}
              <Link href={`/booking?dentist=${encodeURIComponent(doc.name)}`} className="doctor-link">
                Book with {doc.name.split(" ").slice(0, 2).join(" ")} <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
