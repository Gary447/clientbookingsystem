'use client';

import type { Service } from '@/lib/catalog';

interface ServiceCardProps {
  service: Service;
  selected: boolean;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({ service, selected, onSelect }: ServiceCardProps) {
  return (
    <button
      onClick={() => onSelect(service)}
      className={`w-full rounded-xl border p-5 text-left transition-colors ${
        selected ? 'border-accent bg-accent-soft' : 'border-line bg-raised hover:border-white/30'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-white">{service.name}</h3>
          <p className="mt-1 text-sm text-muted">{service.description}</p>
          <p className="mt-2 text-xs text-muted">{service.duration}</p>
        </div>
        <span className={`font-display text-xl font-bold ${selected ? 'text-accent' : 'text-white'}`}>
          {service.price}
        </span>
      </div>
    </button>
  );
}
