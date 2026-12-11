import React, { useEffect, useState } from 'react';
import { X, Check, Calendar, Users, Clock } from 'lucide-react';
import { PLATES, SushiPlate } from '../data/plates';

interface ReservationModalProps {
  isOpen: boolean;
  initialPlate: SushiPlate | null;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  initialPlate,
  onClose,
}) => {
  const [date, setDate] = useState('2026-12-18');
  const [seating, setSeating] = useState<'18:00' | '20:45'>('20:45');
  const [guests, setGuests] = useState(2);
  const [selectedCourse, setSelectedCourse] = useState<string>(
    initialPlate ? `${initialPlate.id} — ${initialPlate.dishName}` : 'Grand Omakase Tasting'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedCourse(
        initialPlate ? `${initialPlate.id} — ${initialPlate.dishName}` : 'Grand Omakase Tasting'
      );
      setConfirmedRef(null);
    }
  }, [isOpen, initialPlate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `KURO-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(code);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-xl transition-opacity"
      />

      {/* Dark Glassmorphic Card */}
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#0C0C10]/90 p-7 sm:p-10 shadow-[0_35px_120px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        {/* Subtle warm top rim light */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'radial-gradient(ellipse 75% 100% at 50% 0%, rgba(232,194,139,0.14) 0%, transparent 100%)',
          }}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation modal"
          className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedRef ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#E8C28B]/50 bg-[#E8C28B]/15 text-[#E8C28B]">
              <Check className="h-6 w-6" />
            </div>
            <p className="font-mono-tech text-[11px] tracking-[0.34em] text-[#E8C28B] uppercase mb-2">
              RESERVATION CONFIRMED
            </p>
            <h3
              id="reservation-modal-title"
              className="font-serif-editorial text-3xl sm:text-4xl text-[#FBF8F3] mb-3"
            >
              We Await You, {name || 'Guest'}
            </h3>
            <p className="text-sm text-white/65 mb-7 max-w-md mx-auto">
              Your counter seats at KURO TOKYO have been held. A private concierge dossier has been dispatched to{' '}
              <span className="text-white/90">{email || 'your inbox'}</span>.
            </p>

            <div className="mx-auto max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left font-mono-tech text-xs space-y-2.5 mb-8">
              <div className="flex justify-between">
                <span className="text-white/45">REFERENCE</span>
                <span className="text-[#E8C28B] font-bold">{confirmedRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/45">DATE & SEATING</span>
                <span className="text-white">
                  {date} · {seating}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/45">PARTY</span>
                <span className="text-white">
                  {guests} {guests === 1 ? 'Seat' : 'Seats'} (Hinoki Counter)
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-white/45 shrink-0">EXPERIENCE</span>
                <span className="text-white text-right truncate">{selectedCourse}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/25 bg-white px-8 py-3 font-mono-tech text-xs tracking-[0.26em] text-[#070709] uppercase transition-opacity hover:opacity-90 cursor-pointer"
            >
              RETURN TO KURO
            </button>
          </div>
        ) : (
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.36em] text-[#E8C28B]/80 uppercase mb-2">
              KURO TOKYO · NISHIAZABU COUNTER
            </p>
            <h3
              id="reservation-modal-title"
              className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#FBF8F3] mb-6"
            >
              Reserve Your Seat
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Date & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                    <Calendar className="h-3.5 w-3.5 text-[#E8C28B]/80" />
                    DATE
                  </span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 font-mono-tech text-xs text-white focus:border-[#E8C28B]/60 focus:outline-none"
                  />
                </label>

                <div>
                  <span className="mb-1.5 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                    <Users className="h-3.5 w-3.5 text-[#E8C28B]/80" />
                    GUESTS
                  </span>
                  <div className="grid grid-cols-6 gap-1.5">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setGuests(n)}
                        className={`rounded-xl border py-2.5 font-mono-tech text-xs transition-all cursor-pointer ${
                          guests === n
                            ? 'border-[#E8C28B] bg-[#E8C28B]/20 text-[#FBF8F3] font-bold'
                            : 'border-white/12 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Seating Selection */}
              <div>
                <span className="mb-1.5 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                  <Clock className="h-3.5 w-3.5 text-[#E8C28B]/80" />
                  EVENING SEATING
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { time: '18:00', label: 'First Seating · Sunset' },
                      { time: '20:45', label: 'Second Seating · Nocturne' },
                    ] as const
                  ).map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => setSeating(slot.time)}
                      className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        seating === slot.time
                          ? 'border-[#E8C28B] bg-[#E8C28B]/15 text-white'
                          : 'border-white/12 bg-white/[0.03] text-white/60 hover:border-white/30'
                      }`}
                    >
                      <div className="font-mono-tech text-sm font-bold">{slot.time}</div>
                      <div className="text-[11px] text-white/55">{slot.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Course */}
              <label className="block">
                <span className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                  OMAKASE FLIGHT
                </span>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#121218] px-4 py-3 text-xs text-white focus:border-[#E8C28B]/60 focus:outline-none"
                >
                  <option value="Grand Omakase Tasting">
                    Full 6-Course Grand Omakase Tasting (¥38,000)
                  </option>
                  {PLATES.map((p) => (
                    <option key={p.id} value={`${p.id} — ${p.dishName}`}>
                      {p.id} — {p.title}: {p.dishName} ({p.price})
                    </option>
                  ))}
                </select>
              </label>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                    FULL NAME
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Kenji Takahashi"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs text-white placeholder:text-white/25 focus:border-[#E8C28B]/60 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                    EMAIL
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="kenji@example.jp"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs text-white placeholder:text-white/25 focus:border-[#E8C28B]/60 focus:outline-none"
                  />
                </label>
              </div>

              {/* Dietary Notes */}
              <label className="block">
                <span className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.26em] text-white/55 uppercase">
                  DIETARY NOTES (OPTIONAL)
                </span>
                <input
                  type="text"
                  placeholder="Allergies, sake pairing preference, celebration..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs text-white placeholder:text-white/25 focus:border-[#E8C28B]/60 focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#F5D6A7] py-4 font-mono-tech text-xs font-bold tracking-[0.28em] text-[#080706] uppercase transition-all hover:bg-[#FBF8F3] cursor-pointer"
              >
                CONFIRM COUNTER RESERVATION
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
