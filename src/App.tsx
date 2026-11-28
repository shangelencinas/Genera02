import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Cog,
  Disc,
  Droplets,
  Gauge,
  Handshake,
  Laptop,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Search,
  ShieldCheck,
  Star,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { GeneraLogo } from './components/Logo';
import { MecanicaArtwork, SuspensionArtwork, WhatsAppIcon } from './components/ServiceArtworks';
import { HermosilloMap } from './components/HermosilloMap';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_TEAM_FALLBACK_IMAGE,
  ABOUT_TEAM_IMAGE,
  HERO_FALLBACK_IMAGE,
  HERO_IMAGE,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROCESS_STEPS,
  SERVICES,
  TESTIMONIALS,
  VALUE_PROPS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  type ProcessStep,
  type ServiceItem,
  type ValueProp,
} from './data/siteData';

function ValuePropIcon({ icon }: { icon: ValueProp['icon'] }) {
  const cls = 'w-7 h-7 text-[#1D6FE8] stroke-[1.75]';
  switch (icon) {
    case 'laptop':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'technician':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
  }
}

function ProcessStepIcon({ icon }: { icon: ProcessStep['icon'] }) {
  const cls = 'w-7 h-7 text-[#1D6FE8] stroke-[1.75]';
  switch (icon) {
    case 'search-gear':
      return <Search className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 text-white stroke-[2]';
  switch (icon) {
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'gear':
      return <Cog className={cls} aria-hidden="true" />;
    case 'brake':
      return <Disc className={cls} aria-hidden="true" />;
    case 'alignment':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'oil':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'suspension':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Appointment Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [failedServiceImages, setFailedServiceImages] = useState<Record<string, boolean>>({});

  const rootRef = useRef<HTMLDivElement>(null);
  const [isEmbedded, setIsEmbedded] = useState(false);

  // Close modal or mobile menu on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Notify parent window of exact content height when embedded inside an iframe (e.g. WordPress/Elementor)
  useEffect(() => {
    let embedded = false;
    try {
      embedded = window.self !== window.top;
    } catch {
      embedded = true;
    }
    setIsEmbedded(embedded);
    if (!embedded) return;

    const sendHeight = () => {
      const el = rootRef.current;
      if (!el) return;
      const height = Math.ceil(el.getBoundingClientRect().height);
      if (height > 0) {
        window.parent.postMessage({ type: 'GENERA_IFRAME_HEIGHT', height }, '*');
      }
    };

    sendHeight();
    const observer = new ResizeObserver(() => sendHeight());
    if (rootRef.current) {
      observer.observe(rootRef.current);
    }
    window.addEventListener('load', sendHeight);
    window.addEventListener('resize', sendHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('load', sendHeight);
      window.removeEventListener('resize', sendHeight);
    };
  }, []);

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visibleTestimonials = [
    TESTIMONIALS[testimonialIndex],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
  ];

  const handleSelectServiceForForm = (serviceTitle: string) => {
    setServiceInterest(serviceTitle);
    setSelectedService(null);
    setSubmittedWhatsAppUrl(null);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (cleanPhone.length < 10) {
      setFormError('Por favor ingresa un número de teléfono válido a 10 dígitos.');
      return;
    }
    if (!serviceInterest) {
      setFormError('Por favor selecciona el servicio de tu interés.');
      return;
    }

    setFormError(null);
    const composed = [
      `Hola Genera Automotriz, quiero agendar una cita:`,
      `• Nombre: ${cleanName}`,
      `• Teléfono: ${phone.trim()}`,
      `• Servicio: ${serviceInterest}`,
      message.trim() ? `• Mensaje: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedWhatsAppUrl(buildWhatsAppUrl(composed));
  };

  return (
    <div
      ref={rootRef}
      className={`${isEmbedded ? '' : 'min-h-screen'} flex flex-col bg-[#F4F7FB] text-[#0F2440]`}
    >
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6EEF7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[68px] sm:h-[74px] flex items-center justify-between gap-4">
          <a
            href="#inicio"
            aria-label="Genera Automotriz - Inicio"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D6FE8] rounded-md"
          >
            <GeneraLogo variant="dark" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[14px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D6FE8] rounded ${
                  idx === 0
                    ? 'font-bold text-[#0F2440] hover:text-[#1D6FE8]'
                    : 'font-medium text-[#3C5270] hover:text-[#1D6FE8]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={PHONE_HREF}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#D4E0EE] bg-white hover:bg-[#F4F7FB] text-[#1D6FE8] font-display font-bold text-[13.5px] whitespace-nowrap shrink-0 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 fill-[#1D6FE8]/10 shrink-0" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-[#17B554] hover:bg-[#139B47] active:scale-[0.99] text-white font-display font-bold text-[13px] sm:text-[13.5px] whitespace-nowrap shrink-0 shadow-sm transition-all min-h-[40px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Agenda tu cita</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE5F2] bg-white text-[#0F2440] hover:bg-[#F4F7FB] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6EEF7] bg-white px-4 py-4 shadow-lg">
            <nav className="flex flex-col gap-1" aria-label="Menú móvil">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-lg text-[15px] font-semibold text-[#0F2440] hover:bg-[#F4F7FB] hover:text-[#1D6FE8] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-[#E6EEF7] flex flex-col gap-2.5">
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-[#D4E0EE] text-[#1D6FE8] font-display font-bold text-[15px] tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Llamar: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="inicio"
          className="relative bg-[#071934] overflow-hidden"
        >
          {/* Background Image positioned cleanly on the right, masked seamlessly on the left */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={HERO_IMAGE}
              alt="Vehículo moderno en elevador dentro del taller Genera Automotriz"
              referrerPolicy="no-referrer"
              onError={(e) => {
                if (e.currentTarget.src !== HERO_FALLBACK_IMAGE) {
                  e.currentTarget.src = HERO_FALLBACK_IMAGE;
                }
              }}
              className="w-full h-full object-cover object-center lg:object-right opacity-95"
            />
            {/* Multi-stop navy mask: ensures crisp Spanish headline legibility */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#071934]/95 via-[#071934]/80 via-44% to-[#071934]/15 hidden lg:block"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#071934]/92 via-[#071934]/85 to-[#071934]/92 lg:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
            <div className="max-w-[560px]">
              {/* Kicker */}
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-6 h-[2.5px] bg-[#2EA3FF] rounded-full" aria-hidden="true" />
                <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#86C8FF]">
                  TALLER AUTOMOTRIZ EN HERMOSILLO
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display font-extrabold text-[2rem] sm:text-[2.7rem] lg:text-[3.2rem] leading-[1.09] tracking-tight text-white [text-wrap:balance]">
                Diagnóstico preciso y{' '}
                <span className="text-[#2EA3FF]">soluciones confiables</span> para tu vehículo
              </h1>

              {/* Description */}
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-relaxed text-[#D4E1F0] max-w-[495px]">
                Mantenimiento, diagnóstico y reparación automotriz con equipo profesional,
                refacciones de calidad y un equipo experto que cuida tu seguridad en el camino.
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#17B554] hover:bg-[#139E48] text-white font-display font-bold text-[14.5px] shadow-lg shadow-emerald-950/30 transition-all whitespace-nowrap min-h-[48px]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Agenda tu cita por WhatsApp</span>
                </a>

                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/30 text-white font-display font-semibold text-[14.5px] backdrop-blur-xs transition-all whitespace-nowrap min-h-[48px]"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ver servicios</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FLOATING 5-COLUMN VALUE PROPOSITIONS BAR */}
        <section aria-label="Ventajas de servicio" className="relative z-20 -mt-12 sm:-mt-14 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto bg-white rounded-2xl border border-[#E5EDF7] shadow-[0_14px_34px_-12px_rgba(11,34,65,0.12)] overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E8EFF7]">
              {VALUE_PROPS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`px-5 py-5 sm:py-6 flex flex-col items-center text-center ${
                    idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="mb-2.5">
                    <ValuePropIcon icon={item.icon} />
                  </div>
                  <h2 className="font-display font-bold text-[14.5px] text-[#0F2440]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[12.5px] text-[#5B708B] leading-snug max-w-[190px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: ASÍ TRABAJAMOS */}
        <section className="pt-14 sm:pt-20 pb-14 sm:pb-16 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block bg-[#E4EFFD] text-[#1D6FE8] font-display font-bold text-[11px] tracking-[0.09em] uppercase px-3.5 py-1 rounded-full">
                ASÍ TRABAJAMOS
              </span>
              <h2 className="mt-3 font-display font-extrabold text-[1.75rem] sm:text-[2.25rem] text-[#0F2440] leading-[1.15] tracking-tight [text-wrap:balance]">
                Un proceso simple,{' '}
                <span className="text-[#1D6FE8]">claro y confiable</span>
              </h2>
              <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#526782]">
                En Genera Automotriz hacemos que el mantenimiento de tu auto sea fácil y sin sorpresas.
              </p>
            </div>

            <div className="mt-10 flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-3">
              {PROCESS_STEPS.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className="flex-1 bg-white rounded-2xl border border-[#E5EDF6] shadow-[0_10px_28px_-14px_rgba(11,34,65,0.10)] p-5 sm:p-6 flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#EDF4FF] flex items-center justify-center shrink-0">
                      <ProcessStepIcon icon={step.icon} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-start gap-2.5">
                        <span className="w-5 h-5 mt-0.5 rounded bg-[#1D6FE8] text-white font-display font-bold text-[12px] inline-flex items-center justify-center shrink-0 tabular-nums">
                          {step.number}
                        </span>
                        <h3 className="font-display font-bold text-[16px] text-[#0F2440] leading-snug">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[13.5px] text-[#556A84] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {index < PROCESS_STEPS.length - 1 && (
                    <div
                      className="hidden lg:flex items-center justify-center text-[#1D6FE8] shrink-0 px-0.5"
                      aria-hidden="true"
                    >
                      <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: NUESTROS SERVICIOS */}
        <section
          id="servicios"
          className="py-14 sm:py-20 px-4 sm:px-6 bg-[#EDF2F9] border-y border-[#E2EAF4]"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block bg-[#DCE9FC] text-[#1D6FE8] font-display font-bold text-[11px] tracking-[0.09em] uppercase px-3.5 py-1 rounded-full">
                NUESTROS SERVICIOS
              </span>
              <h2 className="mt-3 font-display font-extrabold text-[1.75rem] sm:text-[2.25rem] text-[#0F2440] leading-[1.15] tracking-tight [text-wrap:balance]">
                Servicios especializados{' '}
                <span className="text-[#1D6FE8]">para tu vehículo</span>
              </h2>
              <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#526782]">
                Soluciones integrales de mantenimiento, diagnóstico y reparación, con la experiencia
                y el equipo que tu auto necesita.
              </p>
            </div>

            {/* 6 Service Cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="group text-left bg-white rounded-2xl overflow-hidden border border-[#E3ECF7] shadow-[0_10px_28px_-12px_rgba(11,34,65,0.12)] hover:shadow-[0_16px_36px_-12px_rgba(29,111,232,0.20)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6FE8] cursor-pointer"
                >
                  {/* Top Media Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1E33]">
                    {service.image && !failedServiceImages[service.id] ? (
                      <img
                        src={service.image}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          if (service.fallbackImage && e.currentTarget.src !== service.fallbackImage) {
                            e.currentTarget.src = service.fallbackImage;
                          } else {
                            setFailedServiceImages((prev) => ({ ...prev, [service.id]: true }));
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : service.artwork === 'mecanica' ? (
                      <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                        <MecanicaArtwork />
                      </div>
                    ) : (
                      <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                        <SuspensionArtwork />
                      </div>
                    )}
                    <div
                      className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Overlapping White Bottom Footer Bar */}
                  <div className="relative -mt-4 mx-2.5 mb-2.5 bg-white rounded-xl px-3.5 py-3 shadow-[0_6px_18px_-6px_rgba(11,34,65,0.12)] border border-[#EDF2F9] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-lg bg-[#1D6FE8] group-hover:bg-[#155CC7] flex items-center justify-center shrink-0 transition-colors">
                        <ServiceIcon icon={service.icon} />
                      </span>
                      <span className="font-display font-bold text-[14.5px] sm:text-[15px] text-[#0F2440] leading-tight">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[#1D6FE8] shrink-0 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: SOBRE GENERA AUTOMOTRIZ */}
        <section id="nosotros" className="relative py-14 sm:py-20 px-4 sm:px-6 bg-[#F4F7FB] overflow-hidden">
          {/* Decorative Right Diagonal Blue Accent Bars (visible on wide desktop, matching reference) */}
          <div
            className="hidden xl:flex flex-col gap-3 absolute -right-10 bottom-8 rotate-[-42deg] pointer-events-none"
            aria-hidden="true"
          >
            <div className="w-48 h-6 bg-[#1D6FE8] rounded-sm" />
            <div className="w-48 h-4 bg-[#8CC0FA] rounded-sm" />
          </div>

          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Team Photo */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-[0_16px_36px_-14px_rgba(11,34,65,0.20)] border-4 border-white bg-[#13294B] aspect-[16/10]">
                <img
                  src={ABOUT_TEAM_IMAGE}
                  alt="Equipo de técnicos especializados de Genera Automotriz en Hermosillo"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (e.currentTarget.src !== ABOUT_TEAM_FALLBACK_IMAGE) {
                      e.currentTarget.src = ABOUT_TEAM_FALLBACK_IMAGE;
                    }
                  }}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* About Copy & Highlights */}
            <div className="lg:col-span-6">
              <span className="inline-block bg-[#E4EFFD] text-[#1D6FE8] font-display font-bold text-[11px] tracking-[0.09em] uppercase px-3.5 py-1 rounded-full">
                SOBRE GENERA AUTOMOTRIZ
              </span>
              <h2 className="mt-3 font-display font-extrabold text-[1.75rem] sm:text-[2.25rem] text-[#0F2440] leading-[1.13] tracking-tight [text-wrap:balance]">
                Tu taller de confianza en Hermosillo
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] text-[#526782] leading-relaxed">
                Somos un equipo de profesionales apasionados por la mecánica automotriz,
                comprometidos con brindarte un servicio honesto, seguro y de alta calidad.
              </p>

              <ul className="mt-6 space-y-3.5">
                {ABOUT_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1D6FE8] text-white inline-flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="font-display font-bold text-[15px] text-[#0F2440]">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION: OPINIONES DE NUESTROS CLIENTES */}
        <section
          id="opiniones"
          className="py-14 sm:py-16 px-4 sm:px-6 bg-white border-y border-[#E6EEF7]"
        >
          <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
            {/* Heading Column */}
            <div className="lg:w-[275px] shrink-0">
              <span className="inline-block bg-[#E4EFFD] text-[#1D6FE8] font-display font-bold text-[11px] tracking-[0.09em] uppercase px-3.5 py-1 rounded-full">
                OPINIONES DE NUESTROS CLIENTES
              </span>
              <h2 className="mt-3 font-display font-extrabold text-[1.65rem] sm:text-[2rem] text-[#0F2440] leading-[1.15] tracking-tight">
                Lo que dicen nuestros clientes
              </h2>
            </div>

            {/* Carousel Controls + 2 Cards */}
            <div className="flex-1 flex items-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Opinión anterior"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#DCE5F2] bg-white hover:bg-[#F4F7FB] text-[#1D6FE8] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleTestimonials.map((item, idx) => (
                  <article
                    key={`${item.id}-${idx}`}
                    className={`bg-[#F8FAFD] rounded-2xl border border-[#E6EEF7] p-5 sm:p-6 shadow-xs ${
                      idx === 1 ? 'hidden md:block' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-full ${item.avatarBg} text-white font-display font-bold text-[13px] inline-flex items-center justify-center shrink-0`}
                        >
                          {item.initial}
                        </span>
                        <h3 className="font-display font-bold text-[14.5px] text-[#0F2440] truncate">
                          {item.name}
                        </h3>
                      </div>
                      <div
                        className="flex items-center gap-0.5 text-[#F59E0B] shrink-0"
                        aria-label={`${item.rating} de 5 estrellas`}
                      >
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-[13.5px] text-[#4E637E] leading-relaxed">
                      {item.quote}
                    </p>
                  </article>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Siguiente opinión"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#DCE5F2] bg-white hover:bg-[#F4F7FB] text-[#1D6FE8] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION: VISÍTANOS + AGENDA TU CITA HOY */}
        <section id="ubicacion" className="py-14 sm:py-20 px-4 sm:px-6 bg-[#F4F7FB]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Column 1: Visit Info */}
            <div className="lg:col-span-3 flex flex-col justify-center">
              <div>
                <span className="inline-block bg-[#E4EFFD] text-[#1D6FE8] font-display font-bold text-[11px] tracking-[0.09em] uppercase px-3.5 py-1 rounded-full">
                  VISÍTANOS
                </span>
                <h2 className="mt-3 font-display font-extrabold text-[1.55rem] sm:text-[1.75rem] text-[#0F2440] leading-[1.15] tracking-tight">
                  Estamos en Hermosillo, Sonora
                </h2>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1D6FE8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[13.5px] leading-snug text-[#4E637E]">
                    <p className="font-display font-bold text-[#0F2440]">Genera Automotriz</p>
                    <p>Blvd. Solidaridad #1234</p>
                    <p>Hermosillo, Sonora</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#1D6FE8] shrink-0" aria-hidden="true" />
                  <a
                    href={PHONE_HREF}
                    className="font-display font-bold text-[14.5px] text-[#0F2440] hover:text-[#1D6FE8] transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#1D6FE8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[13px] leading-snug text-[#4E637E]">
                    <p>
                      <strong className="font-semibold text-[#0F2440]">Lunes a Viernes:</strong>{' '}
                      8:00 a.m. – 6:00 p.m.
                    </p>
                    <p className="mt-0.5">
                      <strong className="font-semibold text-[#0F2440]">Sábados:</strong>{' '}
                      8:00 a.m. – 2:00 p.m.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Interactive Map */}
            <div className="lg:col-span-4">
              <HermosilloMap />
            </div>

            {/* Column 3: Appointment Form Card */}
            <div id="contacto" className="lg:col-span-5">
              <div className="relative h-full rounded-2xl bg-[#0A2244] p-6 sm:p-7 text-white shadow-[0_18px_40px_-14px_rgba(7,23,46,0.38)] overflow-hidden">
                {/* Subtle atmospheric radial light */}
                <div
                  className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#1D6FE8]/25 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="inline-block bg-[#1D6FE8] text-white font-display font-bold text-[10.5px] tracking-[0.09em] uppercase px-3 py-1 rounded-full">
                    AGENDA TU CITA HOY
                  </span>
                  <h3 className="mt-3 font-display font-extrabold text-[1.4rem] sm:text-[1.6rem] text-white leading-tight">
                    ¿Tu auto necesita servicio?
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#CBD5E1] leading-snug">
                    Escríbenos por WhatsApp o déjanos tus datos y te contactamos para agendar tu cita.
                  </p>

                  {submittedWhatsAppUrl ? (
                    <div className="mt-6 rounded-xl bg-white/10 border border-white/20 p-5 space-y-4">
                      <div className="flex items-start gap-3">
                        <span className="w-8 h-8 rounded-full bg-[#17B554] text-white inline-flex items-center justify-center shrink-0">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </span>
                        <div>
                          <p className="font-display font-bold text-[15px] text-white">
                            ¡Solicitud lista para enviar!
                          </p>
                          <p className="mt-1 text-[13px] text-[#D4E1F0] leading-relaxed">
                            Haz clic abajo para abrir WhatsApp ({WHATSAPP_DISPLAY}) con tus datos
                            precargados y confirmar tu horario con nuestro equipo.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <a
                          href={submittedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#17B554] hover:bg-[#139E48] text-white font-display font-bold text-[14px] py-3 px-4 rounded-xl transition-colors min-h-[46px]"
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>Enviar por WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmittedWhatsAppUrl(null)}
                          className="px-4 py-3 rounded-xl border border-white/25 hover:bg-white/10 text-white font-display font-semibold text-[13px] transition-colors cursor-pointer"
                        >
                          Editar datos
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="mt-5 space-y-3" noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="nombre" className="sr-only">
                            Nombre completo *
                          </label>
                          <input
                            id="nombre"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Nombre completo *"
                            autoComplete="name"
                            className="w-full rounded-lg bg-white text-[#0F2440] placeholder:text-[#64748B] px-3.5 py-2.5 text-[16px] sm:text-[13.5px] focus:outline-2 focus:outline-[#38A3FF] min-h-[44px]"
                          />
                        </div>
                        <div>
                          <label htmlFor="telefono" className="sr-only">
                            Teléfono *
                          </label>
                          <input
                            id="telefono"
                            type="tel"
                            inputMode="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Teléfono *"
                            autoComplete="tel"
                            className="w-full rounded-lg bg-white text-[#0F2440] placeholder:text-[#64748B] px-3.5 py-2.5 text-[16px] sm:text-[13.5px] focus:outline-2 focus:outline-[#38A3FF] min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="servicio" className="sr-only">
                          Servicio de interés *
                        </label>
                        <select
                          id="servicio"
                          required
                          value={serviceInterest}
                          onChange={(e) => setServiceInterest(e.target.value)}
                          className={`w-full rounded-lg bg-white px-3.5 py-2.5 text-[16px] sm:text-[13.5px] focus:outline-2 focus:outline-[#38A3FF] min-h-[44px] ${
                            serviceInterest ? 'text-[#0F2440]' : 'text-[#64748B]'
                          }`}
                        >
                          <option value="">Servicio de interés *</option>
                          {SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.title}>
                              {svc.title}
                            </option>
                          ))}
                          <option value="Otro servicio">Otro servicio / Revisión general</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="mensaje" className="sr-only">
                          Mensaje (opcional)
                        </label>
                        <textarea
                          id="mensaje"
                          rows={2}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Mensaje (opcional)"
                          className="w-full rounded-lg bg-white text-[#0F2440] placeholder:text-[#64748B] px-3.5 py-2.5 text-[16px] sm:text-[13.5px] focus:outline-2 focus:outline-[#38A3FF] resize-none"
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="text-[12.5px] font-medium text-[#FCA5A5] bg-red-950/50 border border-red-400/30 rounded-lg px-3 py-2"
                        >
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#17B554] hover:bg-[#139E48] active:scale-[0.99] text-white font-display font-bold text-[14.5px] py-3.5 px-5 shadow-lg shadow-emerald-950/30 transition-all min-h-[48px] cursor-pointer"
                      >
                        <WhatsAppIcon className="w-5 h-5 shrink-0" />
                        <span>Agendar mi cita por WhatsApp</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#06152B] text-white border-t border-white/10 py-10 sm:py-12 px-4 sm:px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-7 sm:gap-8 items-start lg:items-center">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <a href="#inicio" aria-label="Genera Automotriz - Volver arriba">
              <GeneraLogo variant="light" />
            </a>
          </div>

          {/* Tagline */}
          <div className="col-span-2 md:col-span-1 lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-7">
            <p className="font-display font-bold text-[14px] text-white">
              Taller automotriz en Hermosillo.
            </p>
            <p className="mt-1 text-[13px] text-[#9FB3CC] leading-relaxed max-w-[280px]">
              Diagnóstico, mantenimiento y reparación con soluciones confiables.
            </p>
          </div>

          {/* Links */}
          <div className="col-span-1 lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-7">
            <p className="font-display font-bold text-[13px] text-white mb-2.5">Enlaces</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 md:gap-y-1.5 text-[13px] text-[#9FB3CC]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right Phone & CTA */}
          <div className="col-span-1 lg:col-span-2 flex flex-col items-start lg:items-end gap-3">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 sm:gap-2 font-display font-bold text-[13.5px] sm:text-[14.5px] text-white hover:text-[#60A5FA] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#9FB3CC] shrink-0" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg bg-[#17B554] hover:bg-[#139E48] text-white font-display font-bold text-[13px] sm:text-[13.5px] whitespace-nowrap transition-colors min-h-[42px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Agenda tu cita</span>
            </a>
          </div>
        </div>
      </footer>

      {/* SERVICE DETAILS MODAL */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071934]/70 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-[#E3ECF7] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-52 bg-[#0F1E33]">
              {selectedService.image && !failedServiceImages[selectedService.id] ? (
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (
                      selectedService.fallbackImage &&
                      e.currentTarget.src !== selectedService.fallbackImage
                    ) {
                      e.currentTarget.src = selectedService.fallbackImage;
                    } else {
                      setFailedServiceImages((prev) => ({ ...prev, [selectedService.id]: true }));
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              ) : selectedService.artwork === 'mecanica' ? (
                <MecanicaArtwork />
              ) : (
                <SuspensionArtwork />
              )}
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Cerrar detalle de servicio"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-[#1D6FE8] inline-flex items-center justify-center shrink-0">
                  <ServiceIcon icon={selectedService.icon} />
                </span>
                <h3
                  id="service-modal-title"
                  className="font-display font-extrabold text-[1.25rem] text-[#0F2440]"
                >
                  {selectedService.title}
                </h3>
              </div>

              <p className="mt-3 text-[14.5px] text-[#526782] leading-relaxed">
                {selectedService.shortDescription}
              </p>

              <div className="mt-5">
                <p className="font-display font-bold text-[13px] text-[#0F2440] uppercase tracking-wider">
                  ¿Qué incluye este servicio?
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedService.includes.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[13.5px] text-[#475D7A]">
                      <Check
                        className="w-4 h-4 text-[#1D6FE8] shrink-0 mt-0.5 stroke-[2.5]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hola Genera Automotriz, me interesa cotizar el servicio de ${selectedService.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#17B554] hover:bg-[#139E48] text-white font-display font-bold text-[14px] py-3 px-4 transition-colors min-h-[46px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Cotizar por WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectServiceForForm(selectedService.title)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4E0EE] hover:bg-[#F4F7FB] text-[#0F2440] font-display font-bold text-[14px] py-3 px-4 transition-colors min-h-[46px] cursor-pointer"
                >
                  <span>Agendar en formulario</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
