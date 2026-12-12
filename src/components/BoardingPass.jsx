import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import confetti from 'canvas-confetti';
import { Download, Share2, Check, RefreshCw, ShieldAlert, Sparkles } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';
import { PETTY_SINS, RELIGION_TRACKS, ROUTE_TIERS, WING_OPTIONS } from '../data/hellData';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import Rupee from './Rupee';

gsap.registerPlugin(Draggable);

export default function BoardingPass() {
  const ticket = useHellStore((s) => s.ticket);
  const selectDestination = useHellStore((s) => s.selectDestination);
  const selectRouteTier = useHellStore((s) => s.selectRouteTier);
  const updateTicket = useHellStore((s) => s.updateTicket);
  const regenerateTicketId = useHellStore((s) => s.regenerateTicketId);

  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const isParadise = ticket.realm === 'paradise';
  const activeRouteList = ROUTE_TIERS[ticket.realm] || ROUTE_TIERS.underworld;
  const activeWingList = isParadise ? WING_OPTIONS.paradise : WING_OPTIONS.underworld;
  const activeSinText =
    ticket.pettySin === 'Custom Sin'
      ? ticket.customSin.trim() || 'Unspecified Minor Mischief'
      : ticket.pettySin;

  const currentTrack = RELIGION_TRACKS.find((r) => r.id === ticket.religion) || RELIGION_TRACKS[0];
  const currentPkg = isParadise ? currentTrack.paradise : currentTrack.underworld;
  const destImage =
    currentPkg?.image || (isParadise ? SITE_IMAGES.paradiseLuxuryTour : SITE_IMAGES.hellKhatraMahal);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !cardRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      Draggable.create(cardRef.current, {
        type: 'x,y',
        bounds: stageRef.current,
        inertia: false,
        onDragEnd: function () {
          gsap.to(cardRef.current, {
            x: 0,
            y: 0,
            duration: 0.55,
            ease: 'elastic.out(1, 0.55)',
          });
        },
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const triggerCelebration = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: isParadise
        ? ['#C99A3E', '#F5F0E6', '#FFD98E', '#18140E']
        : ['#FF4522', '#E5A93C', '#C8FF2E', '#EDEAE2'],
    });
  };

  const downloadPassImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = isParadise ? '#F5F0E6' : '#09090B';
    ctx.fillRect(0, 0, 1400, 700);

    ctx.strokeStyle = isParadise ? '#C99A3E' : '#FF4522';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 1352, 652);

    ctx.fillStyle = isParadise ? '#18140E' : '#FF4522';
    ctx.fillRect(24, 24, 1352, 82);
    ctx.fillStyle = isParadise ? '#C99A3E' : '#09090B';
    ctx.font = 'bold 28px "Noto Sans", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `LETS GO HELL // ${ticket.religionLabel} · ${ticket.destination.toUpperCase()} (${ticket.routeCode.toUpperCase()})`,
      56,
      74
    );
    ctx.font = 'bold 22px "Noto Sans", sans-serif';
    ctx.fillText(ticket.ticketId, 1140, 74);

    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = isParadise ? 'rgba(24, 20, 14, 0.28)' : 'rgba(237, 234, 226, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(960, 106);
    ctx.lineTo(960, 676);
    ctx.stroke();
    ctx.restore();

    const fgMain = isParadise ? '#18140E' : '#EDEAE2';
    const fgMuted = isParadise ? 'rgba(24,20,14,0.6)' : 'rgba(237,234,226,0.58)';
    const accentCol = isParadise ? '#8A6118' : '#C8FF2E';

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 16px "Noto Sans", sans-serif';
    ctx.fillText('PRE-BOOKED TRAVELER', 58, 160);
    ctx.fillStyle = fgMain;
    ctx.font = 'bold 48px "Noto Sans", sans-serif';
    ctx.fillText((ticket.passengerName || 'TRAVELER').toUpperCase().slice(0, 24), 58, 214);

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 16px "Noto Sans", sans-serif';
    ctx.fillText('SELECTED ROUTE TIER', 58, 266);
    ctx.fillStyle = accentCol;
    ctx.font = 'bold 24px "Noto Sans", sans-serif';
    ctx.fillText(`${ticket.routeCode} — ${ticket.routeName}`, 58, 300);

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 16px "Noto Sans", sans-serif';
    ctx.fillText('EN-ROUTE STOPS', 58, 350);
    ctx.fillStyle = fgMain;
    ctx.font = 'bold 18px "Noto Sans", sans-serif';
    ctx.fillText((ticket.stops || []).join('  →  ').slice(0, 72), 58, 380);

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 15px "Noto Sans", sans-serif';
    ctx.fillText('FAITH', 58, 435);
    ctx.fillText('CONFESSED HABIT', 320, 435);
    ctx.fillText('ARRIVAL SUITE', 660, 435);

    ctx.fillStyle = fgMain;
    ctx.font = 'bold 20px "Noto Sans", sans-serif';
    ctx.fillText(`${ticket.religionLabel} (${ticket.destination.toUpperCase()})`, 58, 466);
    ctx.fillText(activeSinText.slice(0, 24), 320, 466);
    ctx.fillText(ticket.preferredWing.slice(0, 20), 660, 466);

    ctx.strokeStyle = isParadise ? '#C99A3E' : '#FF4522';
    ctx.lineWidth = 3;
    ctx.strokeRect(58, 504, 860, 72);
    ctx.fillStyle = isParadise ? '#8A6118' : '#FF4522';
    ctx.font = 'bold 19px "Noto Sans", sans-serif';
    ctx.fillText(
      isParadise
        ? `PRE-PAID ROYAL SKY TOUR // ${ticket.routePerks.slice(0, 54)}`
        : 'RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE',
      78,
      547
    );

    ctx.fillStyle = fgMuted;
    ctx.font = '15px "Noto Sans", sans-serif';
    ctx.fillText('AGENCY: LETS GO HELL // SAITAN GALI, KHATRA MAHAL, SAMSAN KE SAAMNE', 58, 628);

    // Right Ticket Stub — Noto Sans renders ₹ cleanly
    ctx.fillStyle = isParadise ? '#8A6118' : '#C8FF2E';
    ctx.font = 'bold 19px "Noto Sans", sans-serif';
    ctx.fillText(isParadise ? 'ROUTE COST (PAY)' : 'ROUTE PAYOUT (GET)', 1000, 175);
    ctx.font = 'bold 52px "Noto Sans", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(ticket.fare, 1000, 242);
    ctx.fillStyle = fgMain;
    ctx.font = 'bold 17px "Noto Sans", sans-serif';
    ctx.fillText(ticket.fareAction, 1000, 290);
    ctx.fillText(ticket.departureDate || '2099-10-31', 1000, 322);

    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = fgMain;
      ctx.fillRect(1000 + i * 9, 455, i % 3 === 0 ? 6 : 3, 95);
    }
    ctx.font = '15px "Noto Sans", sans-serif';
    ctx.fillText('SATIRICAL PRE-BOOKING PASS', 1000, 592);

    const a = document.createElement('a');
    a.download = `${ticket.ticketId}-${ticket.destination.toUpperCase()}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();

    setDownloaded(true);
    triggerCelebration();
    setTimeout(() => setDownloaded(false), 2600);
  };

  const whatsappText = isParadise
    ? `✨ LETS GO HELL — PARADISE PASS PRE-BOOKED!\n\n🎫 Pass: ${ticket.ticketId}\n🕌 Faith: ${ticket.religionLabel} → ${ticket.destination}\n🛫 Route: ${ticket.routeCode} — ${ticket.routeName}\n👤 Passenger: ${(ticket.passengerName || 'Traveler').toUpperCase()}\n💳 Route Cost: ${ticket.fare} (${ticket.fareAction})\n🍽️ Stops: ${(ticket.stops || []).join(' → ')}\n\n(100% satirical afterlife travel agency project!)`
    : `🔥 LETS GO HELL — UNDERWORLD PASS LOCKED!\n\n🎫 Pass: ${ticket.ticketId}\n😈 Faith: ${ticket.religionLabel} → ${ticket.destination}\n🛫 Route: ${ticket.routeCode} — ${ticket.routeName}\n👤 Passenger: ${(ticket.passengerName || 'Sinner').toUpperCase()}\n💸 Arrival Payout: ${ticket.fare} (${ticket.fareAction})\n🏰 Stops: ${(ticket.stops || []).join(' → ')}\n🚫 RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE!\n\n(100% satirical comedy project!)`;

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = whatsappText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    triggerCelebration();
    setTimeout(() => setCopied(false), 2600);
  };

  const panelClasses = isParadise
    ? 'border-[#18140E]/20 bg-[#EAE2D3] text-[#18140E]'
    : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]';

  const inputClasses = isParadise
    ? 'bg-[#F5F0E6] border-[#18140E]/25 focus:border-[#18140E] text-[#18140E]'
    : 'bg-[#09090B] border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2]';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Configuration Form */}
      <div className={`lg:col-span-5 border p-6 sm:p-8 space-y-5 ${panelClasses}`}>
        <div
          className={`flex items-center justify-between border-b pb-4 ${
            isParadise ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
          }`}
        >
          <span
            className={`font-mono-tech text-xs tracking-[0.2em] font-bold uppercase ${
              isParadise ? 'text-[#8A6118]' : 'text-[#C99A3E]'
            }`}
          >
            {isParadise ? 'MODE 01 // PARADISE DESK' : 'MODE 02 // HELL DESK'}
          </span>
          <button
            type="button"
            onClick={regenerateTicketId}
            className="font-mono-tech text-[11px] opacity-75 hover:opacity-100 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>NEW ID</span>
          </button>
        </div>

        {/* 01 // Select Faith (Muslim, Hindu, Christianity) */}
        <div className="space-y-2">
          <div className="font-mono-tech text-xs uppercase tracking-wider opacity-80">
            01 // Select Faith Track
          </div>
          <div className="grid grid-cols-3 gap-2">
            {RELIGION_TRACKS.map((r) => {
              const active = ticket.religion === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => selectDestination(r.id, ticket.realm, ticket.routeId)}
                  className={`min-h-[44px] px-2 border font-mono-tech text-[11px] uppercase transition-colors ${
                    active
                      ? isParadise
                        ? 'border-[#18140E] bg-[#18140E] text-[#C99A3E] font-bold'
                        : 'border-[#C8FF2E] bg-[#C8FF2E] text-[#09090B] font-bold'
                      : isParadise
                        ? 'border-[#18140E]/20 bg-[#F5F0E6] text-[#18140E]/80'
                        : 'border-[var(--hairline-border)] bg-[#09090B] text-[#EDEAE2]/75'
                  }`}
                >
                  {r.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 02 // ROUTE-WISE COSTING CALCULATOR */}
        <div className="space-y-2.5">
          <div className="font-mono-tech text-xs uppercase tracking-wider opacity-80">
            02 // Select Route &amp; Costing Tier
          </div>
          <div className="space-y-2">
            {activeRouteList.map((route) => {
              const active = ticket.routeId === route.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => selectRouteTier(route.id)}
                  className={`w-full p-3.5 border text-left transition-all ${
                    active
                      ? isParadise
                        ? 'border-[#18140E] bg-[#18140E] text-[#F5F0E6]'
                        : 'border-[#C8FF2E] bg-[#C8FF2E]/12 text-[#EDEAE2]'
                      : isParadise
                        ? 'border-[#18140E]/20 bg-[#F5F0E6] text-[#18140E]'
                        : 'border-[var(--hairline-border)] bg-[#09090B] text-[#EDEAE2]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech font-bold text-xs uppercase">
                      {route.code} — {route.name}
                    </span>
                    <span
                      className={`font-mono-tech font-bold text-xs shrink-0 ${
                        active
                          ? isParadise
                            ? 'text-[#C99A3E]'
                            : 'text-[#C8FF2E]'
                          : isParadise
                            ? 'text-[#8A6118]'
                            : 'text-[#FF4522]'
                      }`}
                    >
                      <Rupee value={route.fare} />
                    </span>
                  </div>
                  <p className="font-editorial text-[11px] opacity-75 mt-1 leading-snug">
                    <Rupee value={route.perks} />
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 03 // Traveler Name */}
        <div className="space-y-2">
          <label
            htmlFor="passenger-name"
            className="block font-mono-tech text-xs uppercase tracking-wider opacity-80"
          >
            03 // Traveler Name
          </label>
          <input
            id="passenger-name"
            type="text"
            value={ticket.passengerName}
            onChange={(e) => updateTicket({ passengerName: e.target.value })}
            placeholder="e.g. CHINTU SHARMA"
            className={`w-full min-h-[48px] px-4 border font-mono-tech text-sm outline-none ${inputClasses}`}
          />
        </div>

        {/* Confession & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label
              htmlFor="petty-sin"
              className="block font-mono-tech text-xs uppercase tracking-wider opacity-80"
            >
              Declared Habit
            </label>
            <select
              id="petty-sin"
              value={ticket.pettySin}
              onChange={(e) => updateTicket({ pettySin: e.target.value })}
              className={`w-full min-h-[48px] px-3 border font-mono-tech text-xs outline-none ${inputClasses}`}
            >
              {PETTY_SINS.map((sin) => (
                <option key={sin} value={sin}>
                  {sin}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="departure-date"
              className="block font-mono-tech text-xs uppercase tracking-wider opacity-80"
            >
              Target ETD
            </label>
            <input
              id="departure-date"
              type="date"
              value={ticket.departureDate}
              onChange={(e) => updateTicket({ departureDate: e.target.value })}
              className={`w-full min-h-[48px] px-3 border font-mono-tech text-xs outline-none ${inputClasses}`}
            />
          </div>
        </div>

        {ticket.pettySin === 'Custom Sin' && (
          <input
            type="text"
            value={ticket.customSin}
            onChange={(e) => updateTicket({ customSin: e.target.value })}
            placeholder="Describe your custom habit"
            className={`w-full min-h-[48px] px-4 border font-mono-tech text-xs outline-none ${inputClasses}`}
          />
        )}

        {/* Arrival Stop / Suite */}
        <div className="space-y-2">
          <div className="font-mono-tech text-xs uppercase tracking-wider opacity-80">
            Preferred Suite / Deck
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {activeWingList.map((w) => {
              const active = ticket.preferredWing === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => updateTicket({ preferredWing: w.id })}
                  className={`min-h-[48px] p-2.5 border text-left transition-colors ${
                    active
                      ? isParadise
                        ? 'border-[#18140E] bg-[#18140E] text-[#C99A3E]'
                        : 'border-[#C8FF2E] bg-[#C8FF2E]/15 text-[#C8FF2E]'
                      : isParadise
                        ? 'border-[#18140E]/20 bg-[#F5F0E6] text-[#18140E]/75'
                        : 'border-[var(--hairline-border)] bg-[#09090B] text-[#EDEAE2]/75'
                  }`}
                >
                  <div className="font-mono-tech font-bold text-[11px] uppercase leading-tight">
                    {w.id}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {!isParadise && (
          <div className="p-4 border border-[#FF4522]/45 bg-[#FF4522]/10 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#FF4522] shrink-0 mt-0.5" />
            <p className="font-mono-tech text-[11px] leading-relaxed text-[#EDEAE2]/90">
              <Rupee
                value={`RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE. ${ticket.fare} unlocks upon arrival in ${ticket.destination}.`}
              />
            </p>
          </div>
        )}
      </div>

      {/* Right Draggable Boarding Pass Preview */}
      <div className="lg:col-span-7 space-y-6">
        <div
          ref={stageRef}
          className={`relative p-3 sm:p-6 border border-dashed overflow-hidden ${
            isParadise
              ? 'border-[#18140E]/30 bg-[#EAE2D3]'
              : 'border-[var(--hairline-border)] bg-[#0D0D10]'
          }`}
        >
          <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] opacity-65 uppercase mb-4">
            <span>DRAG TICKET TO INSPECT // {isParadise ? 'PARADISE EDITION' : 'HELL EDITION'}</span>
            <span className={isParadise ? 'text-[#8A6118] font-bold' : 'text-[#C8FF2E]'}>
              {ticket.ticketId}
            </span>
          </div>

          <div
            ref={cardRef}
            data-cursor="DRAG"
            className={`relative border-2 select-none cursor-grab active:cursor-grabbing ${
              isParadise
                ? 'border-[#C99A3E] bg-[#F5F0E6] text-[#18140E] shadow-[12px_12px_0_#C99A3E]'
                : 'border-[#FF4522] bg-[#09090B] text-[#EDEAE2] shadow-[12px_12px_0_#FF4522]'
            }`}
          >
            <div
              className={`px-5 py-3 flex flex-wrap items-center justify-between gap-2 ${
                isParadise ? 'bg-[#18140E] text-[#C99A3E]' : 'bg-[#FF4522] text-[#09090B]'
              }`}
            >
              <span className="font-anybody font-black uppercase tracking-tight text-base sm:text-lg">
                {ticket.religionLabel} // {ticket.destination.toUpperCase()} ({ticket.routeCode})
              </span>
              <span className="font-mono-tech font-bold text-xs tracking-widest">
                {ticket.ticketId}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div
                className={`md:col-span-8 p-5 sm:p-6 space-y-4 border-b md:border-b-0 md:border-r-2 border-dashed ${
                  isParadise ? 'border-[#18140E]/20' : 'border-[var(--hairline-border)]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={destImage.src}
                    alt={destImage.alt}
                    onError={handleImageError(ticket.destination, ticket.realm)}
                    className="w-20 h-16 object-cover border border-current/25 shrink-0"
                  />
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.2em] opacity-60 uppercase">
                      PRE-BOOKED PASSENGER
                    </div>
                    <div
                      className="font-anybody font-black uppercase text-2xl sm:text-3xl tracking-tight leading-none mt-1 break-words"
                      style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                    >
                      {ticket.passengerName || 'TRAVELER'}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.2em] opacity-60 uppercase">
                    {ticket.routeCode} — {ticket.routeName}
                  </div>
                  <div
                    className={`font-mono-tech text-xs font-bold mt-1 uppercase ${
                      isParadise ? 'text-[#8A6118]' : 'text-[#C8FF2E]'
                    }`}
                  >
                    <Rupee value={(ticket.stops || []).join(' → ')} />
                  </div>
                </div>

                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t font-mono-tech text-xs ${
                    isParadise ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
                  }`}
                >
                  <div>
                    <div className="text-[10px] opacity-55">SUITE / DECK</div>
                    <div className="font-bold mt-0.5 truncate">{ticket.preferredWing}</div>
                  </div>
                  <div>
                    <div className="text-[10px] opacity-55">HABIT LOG</div>
                    <div className="font-bold mt-0.5 truncate">{activeSinText}</div>
                  </div>
                  <div>
                    <div className="text-[10px] opacity-55">ETD</div>
                    <div className="font-bold mt-0.5">{ticket.departureDate}</div>
                  </div>
                </div>

                <div
                  className={`p-3 border-2 font-mono-tech font-bold text-[11px] tracking-wider uppercase flex items-center gap-2 ${
                    isParadise
                      ? 'border-[#C99A3E] bg-[#C99A3E]/18 text-[#7A5410]'
                      : 'border-[#FF4522] bg-[#FF4522]/10 text-[#FF4522]'
                  }`}
                >
                  {isParadise ? (
                    <>
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span><Rupee value={ticket.routePerks} /></span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE</span>
                    </>
                  )}
                </div>
              </div>

              {/* Ticket Stub */}
              <div
                className={`md:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                  isParadise ? 'bg-[#EAE2D3]' : 'bg-[#131316]'
                }`}
              >
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.2em] opacity-60 uppercase">
                    {isParadise ? 'ROUTE COST (PAY)' : 'ARRIVAL CASHBACK'}
                  </div>
                  <div
                    className={`font-editorial font-black text-2xl sm:text-3xl mt-2 leading-none ${
                      isParadise ? 'text-[#18140E]' : 'text-[#C8FF2E]'
                    }`}
                  >
                    <Rupee value={ticket.fare} />
                  </div>
                  <div className="font-mono-tech text-[10px] opacity-75 mt-2 uppercase font-bold">
                    {ticket.fareAction}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-stretch gap-[2px] h-10" aria-hidden="true">
                    {Array.from({ length: 28 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={isParadise ? 'bg-[#18140E]' : 'bg-[#EDEAE2]'}
                        style={{ width: idx % 4 === 0 ? '4px' : idx % 2 === 0 ? '2px' : '1px' }}
                      />
                    ))}
                  </div>
                  <div className="font-mono-tech text-[10px] opacity-55 uppercase">
                    SAITAN GALI // SECTOR 666
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={downloadPassImage}
            data-cursor="SAVE"
            className={`min-h-[54px] px-5 font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-colors ${
              isParadise
                ? 'bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E]'
                : 'bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B]'
            }`}
          >
            {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{downloaded ? 'PASS SAVED ✓' : '[ DOWNLOAD PASS IMAGE ]'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyWhatsApp}
            data-cursor="COPY"
            className={`min-h-[54px] px-5 border font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-colors ${
              isParadise
                ? 'border-[#18140E] bg-[#F5F0E6] text-[#18140E] hover:bg-[#EAE2D3]'
                : 'border-[#EDEAE2] hover:border-[#C8FF2E] text-[#EDEAE2] hover:text-[#C8FF2E] bg-[#131316]'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'COPIED INVITE ✓' : '[ COPY WHATSAPP INVITE ]'}</span>
          </button>
        </div>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest transition-colors ${
            isParadise
              ? 'text-[#8A6118] hover:text-[#18140E]'
              : 'text-[#C99A3E] hover:text-[#C8FF2E]'
          }`}
        >
          <span>SHARE DIRECTLY ON WHATSAPP ↗</span>
        </a>
      </div>
    </div>
  );
}
