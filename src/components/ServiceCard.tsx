'use client';

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  priceInPence: number;
}

interface ServiceCardProps {
  service: Service;
  selected: boolean;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({ service, selected, onSelect }: ServiceCardProps) {
  return (
    <button
      onClick={() => onSelect(service)}
      className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 ${
        selected
          ? 'border-indigo-600 bg-indigo-50 shadow-md'
          : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className={`font-semibold text-base ${selected ? 'text-indigo-700' : 'text-slate-800'}`}>
            {service.name}
          </h3>
          <p className="text-slate-500 text-sm mt-1">{service.description}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {service.duration}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`text-xl font-bold ${selected ? 'text-indigo-600' : 'text-slate-800'}`}>
            {service.price}
          </span>
          {selected && (
            <span className="inline-flex items-center gap-1 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Selected
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
