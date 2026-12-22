import { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  Clock,
  Calendar,
  Check,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Phone,
} from 'lucide-react';
import {
  AGENCIES,
  BOOKING_SERVICES,
  BOOKING_TIME_SLOTS,
  INSURANCE_PARTNERS,
  CONTACT_INFO,
  buildWhatsAppUrl,
} from '../data/siteData';
import { BOOKING_SERVICES_EN, AGENCY_HOURS_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface AppointmentSectionProps {
  selectedModel?: string;
}

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  monthShort: string;
  fullLabel: string;
}

function getUpcomingDays(count = 6, isEn = false): DayOption[] {
  const days: DayOption[] = [];
  const today = new Date();
  const locale = isEn ? 'en-US' : 'fr-FR';
  const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const monthFmt = new Intl.DateTimeFormat(locale, { month: 'short' });
  const fullFmt = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  let offset = 0;
  while (days.length < count) {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    const currentOffset = offset;
    offset += 1;
    // Agencies are closed on Sundays
    if (d.getDay() === 0) continue;
    const iso = d.toISOString().split('T')[0];
    days.push({
      iso,
      weekday:
        currentOffset === 0
          ? isEn
            ? 'Today'
            : 'Auj.'
          : currentOffset === 1
            ? isEn
              ? 'Tom.'
              : 'Dem.'
            : weekdayFmt.format(d).replace('.', ''),
      dayNum: String(d.getDate()).padStart(2, '0'),
      monthShort: monthFmt.format(d).replace('.', ''),
      fullLabel: fullFmt.format(d),
    });
  }
  return days;
}

const STEPS = [
  { id: 0, labelFr: 'Agence', labelEn: 'Agency' },
  { id: 1, labelFr: 'Prestation', labelEn: 'Service' },
  { id: 2, labelFr: 'Date & heure', labelEn: 'Date & time' },
  { id: 3, labelFr: 'Coordonnées', labelEn: 'Details' },
];

export function AppointmentSection({ selectedModel = '' }: AppointmentSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const upcomingDays = useMemo(() => getUpcomingDays(6, isEn), [isEn]);

  const [step, setStep] = useState(0);
  const [agencyId, setAgencyId] = useState(AGENCIES[0].id);
  const [serviceId, setServiceId] = useState(BOOKING_SERVICES[0].id);
  const [dateIso, setDateIso] = useState(upcomingDays[1]?.iso || upcomingDays[0].iso);
  const [timeSlot, setTimeSlot] = useState(BOOKING_TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [insurance, setInsurance] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmationUrl, setConfirmationUrl] = useState('');
  const [confirmationText, setConfirmationText] = useState('');

  useEffect(() => {
    if (selectedModel) {
      setServiceId('essayage');
      setNotes(
        isEn
          ? `Model requested for fitting: ${selectedModel}`
          : `Modèle souhaité à l'essayage : ${selectedModel}`
      );
      setConfirmationUrl('');
    }
  }, [selectedModel, isEn]);

  const selectedAgency = AGENCIES.find((a) => a.id === agencyId) || AGENCIES[0];
  const selectedService =
    BOOKING_SERVICES.find((s) => s.id === serviceId) || BOOKING_SERVICES[0];
  const selectedServiceLabel = isEn
    ? BOOKING_SERVICES_EN[selectedService.id] || selectedService.label
    : selectedService.label;

  const readableDate = useMemo(() => {
    const matched = upcomingDays.find((d) => d.iso === dateIso);
    if (matched) return matched.fullLabel;
    if (!dateIso) return isEn ? 'To be confirmed' : 'À convenir';
    try {
      const d = new Date(`${dateIso}T12:00:00`);
      return new Intl.DateTimeFormat(isEn ? 'en-US' : 'fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(d);
    } catch {
      return dateIso;
    }
  }, [dateIso, upcomingDays, isEn]);

  const handleConfirm = () => {
    setErrorMsg('');
    if (fullName.trim().length < 2) {
      setErrorMsg(isEn ? 'Please enter your full name.' : 'Veuillez renseigner votre nom complet.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setErrorMsg(
        isEn
          ? 'Please enter a valid WhatsApp phone number.'
          : 'Veuillez saisir un numéro de téléphone WhatsApp valide.'
      );
      return;
    }

    const selectedAgencyLabel = selectedAgency.title.includes(selectedAgency.city)
      ? selectedAgency.title
      : `${selectedAgency.title} (${selectedAgency.city})`;

    const lines = (
      isEn
        ? [
            'Hello Cristalys Optic, I would like to confirm my appointment request:',
            '',
            `• Agency: ${selectedAgencyLabel}`,
            `• Service: ${selectedServiceLabel} (${selectedService.duration})`,
            `• Date: ${readableDate}`,
            `• Time: ${timeSlot}`,
            `• Name: ${fullName.trim()}`,
            `• Phone: ${phone.trim()}`,
            insurance ? `• Insurance / Mutual fund: ${insurance}` : null,
            notes.trim() ? `• Notes: ${notes.trim()}` : null,
            '',
            'Please confirm availability.',
          ]
        : [
            'Bonjour Cristalys Optic, je confirme ma demande de rendez-vous :',
            '',
            `• Agence : ${selectedAgencyLabel}`,
            `• Prestation : ${selectedServiceLabel} (${selectedService.duration})`,
            `• Date : ${readableDate}`,
            `• Heure : ${timeSlot}`,
            `• Nom : ${fullName.trim()}`,
            `• Téléphone : ${phone.trim()}`,
            insurance ? `• Assurance / Mutuelle : ${insurance}` : null,
            notes.trim() ? `• Précisions : ${notes.trim()}` : null,
            '',
            'Merci de me confirmer la disponibilité.',
          ]
    ).filter(Boolean);

    const message = lines.join('\n');
    const url = buildWhatsAppUrl(
      selectedAgency.whatsappDigits || CONTACT_INFO.mainWhatsAppDigits,
      message
    );

    setConfirmationText(message);
    setConfirmationUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="rendez-vous"
      className="bg-[#F6F6F8] ambient-soft py-10 lg:py-14 border-t border-[#E4E4E9]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase mb-3">
              {isEn ? 'Online booking' : 'Réservation en ligne'}
            </p>
            <h2 className="font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-semibold leading-[1.06] text-[#0E0E11] text-balance">
              {isEn
                ? 'Schedule your appointment in 4 steps'
                : 'Planifiez votre rendez-vous en 4 étapes'}
            </h2>
          </div>
          <p className="text-sm text-[#4A4A52] max-w-sm">
            {isEn
              ? 'Choose your agency and preferred time slot, then receive your booking summary instantly on WhatsApp.'
              : 'Sélectionnez votre agence, votre créneau et recevez votre ticket de rendez-vous instantanément sur WhatsApp.'}
          </p>
        </div>

        {/* Elevated Scheduler Shell */}
        <div className="glass-card-light rounded-[10px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Interactive Stepper */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Step Progress Tabs */}
            <div className="grid grid-cols-4 border-b border-[#E6E6EC] bg-[#FAFAFC]">
              {STEPS.map((item) => {
                const active = step === item.id;
                const completed = step > item.id || Boolean(confirmationUrl);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id <= step || completed) setStep(item.id);
                    }}
                    className={`px-2 sm:px-5 py-4 text-left border-b-2 transition-colors flex items-center gap-2 sm:gap-3 ${
                      active
                        ? 'border-[#E30613] bg-white text-[#0E0E11]'
                        : completed
                          ? 'border-transparent text-[#0E0E11] hover:bg-white/70'
                          : 'border-transparent text-[#8E8E98] cursor-default'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 shrink-0 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums ${
                        active
                          ? 'bg-[#E30613] text-white'
                          : completed
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#E6E6EC] text-[#6E6E77]'
                      }`}
                    >
                      {completed && !active ? <Check className="w-3.5 h-3.5" /> : item.id + 1}
                    </span>
                    <span className="hidden sm:inline text-xs font-semibold truncate">
                      {isEn ? item.labelEn : item.labelFr}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Step Content */}
            <div key={step} className="panel-transition p-6 sm:p-8 flex-1">
              {/* STEP 0: Agency Selector */}
              {step === 0 && (
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E0E11] mb-5">
                    {isEn
                      ? 'Which agency would you like to visit?'
                      : 'Dans quelle agence souhaitez-vous venir ?'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {AGENCIES.map((agency) => {
                      const active = agency.id === agencyId;
                      return (
                        <button
                          key={agency.id}
                          type="button"
                          onClick={() => setAgencyId(agency.id)}
                          className={`text-left border p-3.5 flex items-center gap-3.5 transition-all duration-200 ${
                            active
                              ? 'border-[#E30613] bg-[#FFF5F5] shadow-sm'
                              : 'border-[#E2E2E8] hover:border-[#0E0E11]'
                          }`}
                        >
                          <div className="w-24 aspect-[4/3] shrink-0 overflow-hidden bg-[#EFEFF2] border border-black/10 rounded-[4px]">
                            <SafeImage
                              src={agency.image}
                              alt={agency.imageAlt}
                              className={`w-full h-full object-cover ${
                                agency.imageClassName || 'object-center'
                              }`}
                              fallbackTitle={agency.title}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-[#E30613] uppercase tracking-wider">
                              {agency.city}
                            </p>
                            <p className="text-sm font-semibold text-[#0E0E11] leading-snug">
                              {agency.title}
                            </p>
                            <p className="text-[11px] text-[#64646E] line-clamp-1 mt-0.5">
                              {agency.address}
                            </p>
                          </div>
                          {active && (
                            <span className="w-6 h-6 shrink-0 rounded-full bg-[#E30613] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 1: Service Selector */}
              {step === 1 && (
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E0E11] mb-5">
                    {isEn ? 'What is the purpose of your visit?' : "Quel est l'objet de votre visite ?"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {BOOKING_SERVICES.map((item) => {
                      const active = item.id === serviceId;
                      const label = isEn
                        ? BOOKING_SERVICES_EN[item.id] || item.label
                        : item.label;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setServiceId(item.id)}
                          className={`text-left border px-4 py-4 flex items-center justify-between gap-3 transition-all duration-200 ${
                            active
                              ? 'border-[#E30613] bg-[#FFF5F5]'
                              : 'border-[#E2E2E8] hover:border-[#0E0E11]'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#0E0E11]">{label}</p>
                            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#64646E] tabular-nums">
                              <Clock className="w-3 h-3" />
                              <span>
                                {isEn ? 'Estimated duration:' : 'Durée estimée :'} {item.duration}
                              </span>
                            </p>
                          </div>
                          {active && (
                            <span className="w-6 h-6 shrink-0 rounded-full bg-[#E30613] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Time Picker */}
              {step === 2 && (
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E0E11] mb-5">
                    {isEn ? 'Choose your date and time' : 'Choisissez votre date et votre heure'}
                  </h3>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-[#4A4A52] mb-2.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#E30613]" />
                      <span>{isEn ? 'Upcoming available days' : 'Prochains jours disponibles'}</span>
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {upcomingDays.map((day) => {
                        const active = dateIso === day.iso;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setDateIso(day.iso)}
                            className={`border py-3 px-2 text-center transition-colors ${
                              active
                                ? 'border-[#E30613] bg-[#E30613] text-white'
                                : 'border-[#DCDCE2] bg-white text-[#0E0E11] hover:border-[#0E0E11]'
                            }`}
                          >
                            <span className="block text-[11px] uppercase tracking-wider opacity-80">
                              {day.weekday}
                            </span>
                            <span className="block text-xl font-bold tabular-nums leading-tight my-0.5">
                              {day.dayNum}
                            </span>
                            <span className="block text-[11px] opacity-80">{day.monthShort}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <label htmlFor="custom-date" className="text-xs text-[#64646E] shrink-0">
                        {isEn ? 'Or another date:' : 'Ou autre date :'}
                      </label>
                      <input
                        id="custom-date"
                        type="date"
                        value={dateIso}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (!val) return;
                          const [y, m, d] = val.split('-').map(Number);
                          const picked = new Date(y, m - 1, d);
                          if (picked.getDay() === 0) {
                            setErrorMsg(
                              isEn
                                ? 'Our agencies are closed on Sundays. Please choose Monday to Saturday.'
                                : 'Nos agences sont fermées le dimanche. Veuillez choisir un jour du lundi au samedi.'
                            );
                            return;
                          }
                          setErrorMsg('');
                          setDateIso(val);
                        }}
                        className="px-3 py-1.5 text-xs border border-[#DCDCE2] rounded-sm tabular-nums focus:outline-none focus:border-[#E30613]"
                      />
                      <span className="text-[11px] text-[#64646E]">
                        {isEn ? 'Closed on Sundays' : 'Fermé le dimanche'}
                      </span>
                    </div>
                    {errorMsg && step === 2 && (
                      <p className="mt-2 text-xs font-medium text-[#E30613]" role="alert">
                        {errorMsg}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#4A4A52] mb-2.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E30613]" />
                      <span>{isEn ? 'Time slots' : 'Créneaux horaires'}</span>
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                      {BOOKING_TIME_SLOTS.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`border py-2.5 text-sm font-semibold tabular-nums transition-colors ${
                              active
                                ? 'border-[#0E0E11] bg-[#0E0E11] text-white'
                                : 'border-[#DCDCE2] bg-white text-[#0E0E11] hover:border-[#E30613]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact Details */}
              {step === 3 && (
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E0E11] mb-5">
                    {isEn ? 'Your contact details' : 'Vos coordonnées pour confirmer'}
                  </h3>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="rdv-name"
                          className="block text-xs font-semibold text-[#0E0E11] mb-1.5"
                        >
                          {isEn ? 'Full name *' : 'Nom complet *'}
                        </label>
                        <input
                          id="rdv-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={isEn ? 'e.g. Marie Nguemo' : 'Ex. Marie Nguemo'}
                          className="w-full px-3.5 py-2.5 text-sm border border-[#D4D4DC] rounded-sm focus:outline-none focus:border-[#E30613]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rdv-phone"
                          className="block text-xs font-semibold text-[#0E0E11] mb-1.5"
                        >
                          {isEn ? 'Phone / WhatsApp *' : 'Téléphone / WhatsApp *'}
                        </label>
                        <input
                          id="rdv-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={isEn ? 'e.g. +237 6 77 00 00 00' : 'Ex. +237 6 77 00 00 00'}
                          className="w-full px-3.5 py-2.5 text-sm border border-[#D4D4DC] rounded-sm tabular-nums focus:outline-none focus:border-[#E30613]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rdv-insurance"
                        className="block text-xs font-semibold text-[#0E0E11] mb-1.5"
                      >
                        {isEn
                          ? 'Insurance or mutual fund (optional)'
                          : 'Assurance ou mutuelle (optionnel)'}
                      </label>
                      <select
                        id="rdv-insurance"
                        value={insurance}
                        onChange={(e) => setInsurance(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4DC] rounded-sm focus:outline-none focus:border-[#E30613]"
                      >
                        <option value="">
                          {isEn ? 'None / direct payment' : 'Aucune / paiement direct'}
                        </option>
                        {INSURANCE_PARTNERS.map((ins) => (
                          <option key={ins.name} value={ins.name}>
                            {isEn && ins.name === 'Mutuelles & Entreprises'
                              ? 'Mutual Funds & Corporate'
                              : ins.name}
                          </option>
                        ))}
                        <option
                          value={
                            isEn ? 'Other insurance / mutual fund' : 'Autre assurance / mutuelle'
                          }
                        >
                          {isEn ? 'Other insurance / mutual fund' : 'Autre assurance / mutuelle'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rdv-notes"
                        className="block text-xs font-semibold text-[#0E0E11] mb-1.5"
                      >
                        {isEn
                          ? 'Preferred model or notes (optional)'
                          : 'Modèle repéré ou précisions (optionnel)'}
                      </label>
                      <textarea
                        id="rdv-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isEn
                            ? 'e.g. recent prescription, blue-light lenses request…'
                            : 'Ex. ordonnance récente, demande de verres anti-lumière bleue…'
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D4D4DC] rounded-sm focus:outline-none focus:border-[#E30613] resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-sm font-medium text-[#B8040E]">
                        {errorMsg}
                      </p>
                    )}

                    {confirmationUrl && (
                      <div className="bg-[#F0FDF4] border border-[#BBF7D0] p-4 flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0E0E11]">
                            {isEn
                              ? `Appointment prepared for ${selectedAgency.title}`
                              : `Rendez-vous préparé pour ${selectedAgency.title}`}
                          </p>
                          <p className="mt-1 text-xs text-[#44444C] whitespace-pre-line break-words">
                            {confirmationText}
                          </p>
                          <a
                            href={confirmationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] underline underline-offset-4"
                          >
                            <span>
                              {isEn
                                ? 'Open WhatsApp if it did not launch automatically'
                                : "Ouvrir WhatsApp si la fenêtre ne s'est pas lancée"}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Step Navigation */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#E6E6EC] bg-[#FAFAFC] flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                  step === 0
                    ? 'text-[#A8A8B2] cursor-not-allowed'
                    : 'text-[#0E0E11] hover:text-[#E30613]'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isEn ? 'Back' : 'Retour'}</span>
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold bg-[#E30613] hover:bg-[#B8040E] text-white rounded-sm transition-colors"
                >
                  <span>{isEn ? 'Continue' : 'Continuer'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold bg-[#15803D] hover:bg-[#166534] text-white rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isEn ? 'Confirm on WhatsApp' : 'Confirmer sur WhatsApp'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Live Recap Panel */}
          <aside className="lg:col-span-4 bg-[#0E0E12] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FF4D57] uppercase mb-2">
                {isEn ? 'Summary' : 'Récapitulatif'}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white mb-6">
                {isEn ? 'Your appointment' : 'Votre rendez-vous'}
              </h3>

              <dl className="space-y-4 text-sm border-t border-white/15 pt-5">
                <div>
                  <dt className="text-[11px] text-white/55 uppercase tracking-wider mb-1">
                    {isEn ? 'Agency' : 'Agence'}
                  </dt>
                  <dd className="font-semibold text-white flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#FF4D57] shrink-0 mt-0.5" />
                    <span>
                      {selectedAgency.title.includes(selectedAgency.city)
                        ? selectedAgency.title
                        : `${selectedAgency.title} (${selectedAgency.city})`}
                    </span>
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] text-white/55 uppercase tracking-wider mb-1">
                    {isEn ? 'Service' : 'Prestation'}
                  </dt>
                  <dd className="font-semibold text-white">
                    {selectedServiceLabel}{' '}
                    <span className="text-white/60 font-normal">({selectedService.duration})</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] text-white/55 uppercase tracking-wider mb-1">
                    {isEn ? 'Date & time' : 'Date & heure'}
                  </dt>
                  <dd className="font-semibold text-white capitalize tabular-nums">
                    {readableDate} · {timeSlot}
                  </dd>
                </div>

                {insurance && (
                  <div>
                    <dt className="text-[11px] text-white/55 uppercase tracking-wider mb-1">
                      {isEn ? 'Insurance' : 'Assurance'}
                    </dt>
                    <dd className="font-semibold text-white">{insurance}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 text-xs text-white/70 space-y-2">
              <p className="flex items-center gap-2 text-white font-medium tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#FF4D57]" />
                <span>{selectedAgency.phones}</span>
              </p>
              <p>
                {isEn
                  ? AGENCY_HOURS_EN[selectedAgency.id] || selectedAgency.hours
                  : selectedAgency.hours}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
