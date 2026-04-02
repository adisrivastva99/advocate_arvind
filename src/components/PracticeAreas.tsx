"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { services } from '@/data/services';

interface PracticeAreasProps {
  featuredSlugs?: string[];
  hideViewAll?: boolean;
}

const serviceImages: Record<string, string> = {
  "criminal-defense": "/images/criminal-defence.jpg",
  "corporate-law": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
  "family-disputes": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200",
  "property-litigation": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200",
  "contract-law": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200", // Business/Hands/Contract
  "cyber-crime": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
};

export default function PracticeAreas({ featuredSlugs, hideViewAll = false }: PracticeAreasProps) {
  const displayServices = featuredSlugs 
    ? services.filter(s => featuredSlugs.includes(s.slug))
    : services;

  const [activeSlug, setActiveSlug] = useState(displayServices[0]?.slug || "");

  return (
    <section id="practice-areas" className="practice-areas section bg-alt">
      <div className="container">
        <div className="section-header flex-between">
          <div>
            <span className="section-subtitle">PRACTICE AREAS</span>
            <h2 className="section-title">
              Comprehensive Legal Solutions <br />
              Tailored to Your Needs
            </h2>
          </div>
          {!hideViewAll && (
            <Link href="/services" className="view-all-link">
              View All Services <i className="ph-bold ph-arrow-right"></i>
            </Link>
          )}
        </div>

        <div className="practice-areas-split">
          <div className="practice-areas-visual">
            {displayServices.map((service) => (
              <img 
                key={service.slug}
                src={serviceImages[service.slug] || "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200"} 
                alt={service.title}
                className={activeSlug === service.slug ? 'active-image' : ''}
              />
            ))}
          </div>
          
          <div className="practice-areas-list">
            {displayServices.map((service) => (
              <Link 
                href={`/services/${service.slug}`} 
                key={service.slug} 
                className={`feature-card ${activeSlug === service.slug ? 'active' : ''}`}
                onMouseEnter={() => setActiveSlug(service.slug)}
              >
                <div className="feature-icon"><i className={`ph ${service.icon}`}></i></div>
                <div className="feature-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
