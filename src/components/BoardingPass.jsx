import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import confetti from 'canvas-confetti';
import { Download, Share2, Check, RefreshCw, ShieldAlert, Sparkles } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';
import { PETTY_SINS, RELIGION_TRACKS, WING_OPTIONS } from '../data/hellData';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';

gsap.registerPlugin(Draggable);

export default function BoardingPass() {
  const ticket = useHellStore((s) => s.ticket);
  const selectDestination = useHellStore((s) => s.selectDestination);
  const updateTicket = useHellStore((s) => s.updateTicket);
  const regenerateTicketId = useHellStore((s) => s.regenerateTicketId);

  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const isParadise = ticket.realm === 'paradise';
  const activeWingList = isParadise ? WING_OPTIONS.paradise : WING_OPTIONS.underworld;
  const activeSinText =
    ticket.pettySin === 'Custom Sin'
      ? ticket.customSin.trim() || 'Unspecified Minor Mischief'
      : ticket.pettySin;

  const currentTrack = RELIGION_TRACKS.find((r) => r.id === ticket.religion) || RELIGION_TRACKS[0];
  const currentPkg = isParadise ? currentTrack.paradise : currentTrack.underworld;
  const destImage = currentPkg?.image || (isParadise ? SITE_IMAGES.paradiseLuxuryTour : SITE_IMAGES.hellKhatraMahal);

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
        ? ['#D4A853', '#F4EFE6', '#FFD98E', '#17130E']
        : ['#FF4522', '#E5A93C', '#C8FF2E', '#EDEAE2'],
    });
  };

  const downloadPassImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = isParadise ? '#F4EFE6' : '#0A0A0C';
    ctx.fillRect(0, 0, 1400, 680);

    ctx.strokeStyle = isParadise ? '#D4A853' : '#FF4522';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 1352, 632);

    ctx.fillStyle = isParadise ? '#17130E' : '#FF4522';
    ctx.fillRect(24, 24, 1352, 82);
    ctx.fillStyle = isParadise ? '#D4A853' : '#0A0A0C';
    ctx.font = 'bold 30px "Anybody", "Noto Sans", sans-serif';
    ctx.fillText(
      `LETS GO HELL // ${ticket.religionLabel} · ${ticket.destination.toUpperCase()} PASS`,
      56,
      74
    );
    ctx.font = 'bold 22px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText(ticket.ticketId, 1140, 74);

    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = isParadise ? 'rgba(23, 19, 14, 0.28)' : 'rgba(237, 234, 226, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(960, 106);
    ctx.lineTo(960, 656);
    ctx.stroke();
    ctx.restore();

    const fgMain = isParadise ? '#17130E' : '#EDEAE2';
    const fgMuted = isParadise ? 'rgba(23,19,14,0.6)' : 'rgba(237,234,226,0.58)';
    const accentCol = isParadise ? '#8F6516' : '#C8FF2E';

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 17px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText('PRE-BOOKED TRAVELER', 58, 165);
    ctx.fillStyle = fgMain;
    ctx.font = 'bold 52px "Anybody", "Noto Sans", sans-serif';
    ctx.fillText((ticket.passengerName || 'ANONYMOUS TRAVELER').toUpperCase().slice(0, 24), 58, 222);

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 17px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText('EN-ROUTE ITINERARY', 58, 282);
    ctx.fillStyle = accentCol;
    ctx.font = 'bold 24px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText((ticket.stops || []).join('  →  ').slice(0, 62), 58, 320);

    ctx.fillStyle = fgMuted;
    ctx.font = 'bold 16px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText('FAITH TRACK', 58, 385);
    ctx.fillText('CONFESSED SIN', 360, 385);
    ctx.fillText('WING / ETD', 700, 385);

    ctx.fillStyle = fgMain;
    ctx.font = 'bold 22px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText(`${ticket.religionLabel} (${ticket.destination.toUpperCase()})`, 58, 420);
    ctx.fillText(activeSinText.slice(0, 24), 360, 420);
    ctx.fillText(`${ticket.preferredWing.slice(0, 16)}`, 700, 420);

    ctx.strokeStyle = isParadise ? '#D4A853' : '#FF4522';
    ctx.lineWidth = 3;
    ctx.strokeRect(58, 474, 860, 74);
    ctx.fillStyle = isParadise ? '#8F6516' : '#FF4522';
    ctx.font = 'bold 19px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText(
      isParadise
        ? 'PRE-PAID ROYAL SKY TOUR // PARI, HOOR & SHAHI KHANA INCLUDED'
        : 'RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE',
      78,
      518
    );

    ctx.fillStyle = fgMuted;
    ctx.font = '15px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText('AGENCY: LETS GO HELL // SAITAN GALI, KHATRA MAHAL, SAMSAN KE SAAMNE', 58, 608);

    // Right Ticket Stub
    ctx.fillStyle = isParadise ? '#8F6516' : '#C8FF2E';
    ctx.font = 'bold 19px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText(isParadise ? 'UPFRONT ROYAL FARE' : 'ARRIVAL CASHBACK', 1000, 175);
    ctx.font = 'bold 52px "Noto Sans", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(ticket.fare, 1000, 242);
    ctx.fillStyle = fgMain;
    ctx.font = '17px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText(ticket.fareAction, 1000, 290);
    ctx.fillText(ticket.departureDate || '2099-10-31', 1000, 322);

    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = fgMain;
      ctx.fillRect(1000 + i * 9, 445, i % 3 === 0 ? 6 : 3, 95);
    }
    ctx.font = '15px "Space Mono", "Noto Sans", sans-serif';
    ctx.fillText('SATIRICAL PRE-BOOKING PASS', 1000, 582);

    const a = document.createElement('a');
    a.download = `${ticket.ticketId}-${ticket.destination.toUpperCase()}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();

    setDownloaded(true);
    triggerCelebration();
    setTimeout(() => setDownloaded(false), 2600);
  };

  const whatsappText = isParadise
    ? `✨ LETS GO HELL — PARADISE LUXURY PRE-BOOKED!\n\n🎫 Pass: ${ticket.ticketId}\n🕌 Faith Track: ${ticket.religionLabel} → ${ticket.destination}\n👤 Passenger: ${(ticket.passengerName || 'Traveler').toUpperCase()}\n🍽️ Route: ${(ticket.stops || []).join(' → ')}\n💳 Fare: ${ticket.fare} (${ticket.fareAction})\n\n(100% satirical afterlife tour project!)`
    : `🔥 LETS GO HELL — UNDERWORLD THRILL PASS LOCKED!\n\n🎫 Pass: ${ticket.ticketId}\n😈 Faith Track: ${ticket.religionLabel} → ${ticket.destination}\n👤 Passenger: ${(ticket.passengerName || 'Sinner').toUpperCase()}\n🏰 Tour: ${(ticket.stops || []).join(' → ')}\n💸 Bonus: ${ticket.fare} (${ticket.fareAction})\n🚫 Rule: Departed Soul Only — Strictly Zero Family Nominees!\n\n(100% satirical comedy project — lock yours at LETS GO HELL!)`;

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Configuration Desk */}
      <div className="lg:col-span-5 border border-[var(--hairline-border)] bg-[#131316] p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between border-b border-[var(--hairline-border)] pb-4">
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#D4A853] uppercase">
            PRE-BOOKING DESK // FAITH &amp; ROUTE
          </span>
          <button
            type="button"
            onClick={regenerateTicketId}
            className="font-mono-tech text-[11px] text-[#EDEAE2]/70 hover:text-[#C8FF2E] flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>NEW ID</span>
          </button>
        </div>

        {/* Step 1: Select Religion */}
        <div className="space-y-2">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75">
            01 // Religion Track
          </div>
          <div className="grid grid-cols-3 gap-2">
            {RELIGION_TRACKS.map((r) => {
              const active = ticket.religion === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => selectDestination(r.id, ticket.realm)}
                  className={`min-h-[44px] px-2 border font-mono-tech text-[11px] uppercase transition-colors ${
                    active
                      ? 'border-[#D4A853] bg-[#D4A853] text-[#0A0A0C] font-bold'
                      : 'border-[var(--hairline-border)] bg-[#0A0A0C] text-[#EDEAE2]/75 hover:border-[#D4A853]'
                  }`}
                >
                  {r.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Contrast Route Toggle */}
        <div className="space-y-2">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75">
            02 // Select Route ({currentTrack.paradise.destination} vs {currentTrack.underworld.destination})
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => selectDestination(ticket.religion, 'paradise')}
              className={`min-h-[54px] p-3 border text-left transition-colors ${
                isParadise
                  ? 'border-[#D4A853] bg-[#F4EFE6] text-[#17130E]'
                  : 'border-[var(--hairline-border)] bg-[#0A0A0C] text-[#EDEAE2]/75 hover:border-[#D4A853]'
              }`}
            >
              <div className="font-mono-tech font-bold text-xs uppercase">
                {currentTrack.paradise.destination}
              </div>
              <div className="font-mono-tech text-[11px] opacity-85 mt-0.5">
                PAY +₹1,00,000
              </div>
            </button>

            <button
              type="button"
              onClick={() => selectDestination(ticket.religion, 'underworld')}
              className={`min-h-[54px] p-3 border text-left transition-colors ${
                !isParadise
                  ? 'border-[#C8FF2E] bg-[#C8FF2E]/14 text-[#C8FF2E]'
                  : 'border-[var(--hairline-border)] bg-[#0A0A0C] text-[#EDEAE2]/75 hover:border-[#FF4522]'
              }`}
            >
              <div className="font-mono-tech font-bold text-xs uppercase">
                {currentTrack.underworld.destination}
              </div>
              <div className="font-mono-tech text-[11px] opacity-90 mt-0.5">
                GET -₹1,00,000
              </div>
            </button>
          </div>
        </div>

        {/* Passenger Name */}
        <div className="space-y-2">
          <label
            htmlFor="passenger-name"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75"
          >
            03 // Traveler Name
          </label>
          <input
            id="passenger-name"
            type="text"
            value={ticket.passengerName}
            onChange={(e) => updateTicket({ passengerName: e.target.value })}
            placeholder="e.g. CHINTU SHARMA"
            className="w-full min-h-[48px] px-4 bg-[#0A0A0C] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-sm outline-none"
          />
        </div>

        {/* Petty Sin + Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label
              htmlFor="petty-sin"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75"
            >
              Petty Sin Record
            </label>
            <select
              id="petty-sin"
              value={ticket.pettySin}
              onChange={(e) => updateTicket({ pettySin: e.target.value })}
              className="w-full min-h-[48px] px-3 bg-[#0A0A0C] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-xs outline-none"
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
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75"
            >
              Target Departure
            </label>
            <input
              id="departure-date"
              type="date"
              value={ticket.departureDate}
              onChange={(e) => updateTicket({ departureDate: e.target.value })}
              className="w-full min-h-[48px] px-3 bg-[#0A0A0C] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-xs outline-none"
            />
          </div>
        </div>

        {ticket.pettySin === 'Custom Sin' && (
          <input
            type="text"
            value={ticket.customSin}
            onChange={(e) => updateTicket({ customSin: e.target.value })}
            placeholder="Describe your funniest petty sin"
            className="w-full min-h-[48px] px-4 bg-[#0A0A0C] border border-[#FF4522] text-[#EDEAE2] font-mono-tech text-xs outline-none"
          />
        )}

        {/* Preferred Suite / Stop */}
        <div className="space-y-2">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75">
            Preferred Tour Wing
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
                        ? 'border-[#D4A853] bg-[#F4EFE6] text-[#17130E]'
                        : 'border-[#C8FF2E] bg-[#C8FF2E]/12 text-[#C8FF2E]'
                      : 'border-[var(--hairline-border)] bg-[#0A0A0C] text-[#EDEAE2]/75'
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
            <p className="font-mono-tech text-[11px] leading-relaxed text-[#EDEAE2]/85">
              STRICT PAYOUT RULE: No family nominees or relatives. -₹1,00,000 is handed directly to
              your departed soul upon arrival in {ticket.destination}.
            </p>
          </div>
        )}
      </div>

      {/* Live Draggable Ticket Preview */}
      <div className="lg:col-span-7 space-y-6">
        <div
          ref={stageRef}
          className="relative p-3 sm:p-6 border border-dashed border-[var(--hairline-border)] bg-[#0D0D10] overflow-hidden"
        >
          <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#EDEAE2]/55 uppercase mb-4">
            <span>DRAG BOARDING PASS // LIVE 2-WAY PREVIEW</span>
            <span className={isParadise ? 'text-[#D4A853]' : 'text-[#C8FF2E]'}>
              {ticket.ticketId}
            </span>
          </div>

          <div
            ref={cardRef}
            data-cursor="DRAG"
            className={`relative border-2 select-none cursor-grab active:cursor-grabbing ${
              isParadise
                ? 'border-[#D4A853] bg-[#F4EFE6] text-[#17130E] shadow-[12px_12px_0_#D4A853]'
                : 'border-[#FF4522] bg-[#0A0A0C] text-[#EDEAE2] shadow-[12px_12px_0_#FF4522]'
            }`}
          >
            {/* Header Strip */}
            <div
              className={`px-5 py-3 flex flex-wrap items-center justify-between gap-2 ${
                isParadise ? 'bg-[#17130E] text-[#D4A853]' : 'bg-[#FF4522] text-[#0A0A0C]'
              }`}
            >
              <span className="font-anybody font-black uppercase tracking-tight text-base sm:text-lg">
                {ticket.religionLabel} TRACK // {ticket.destination.toUpperCase()} PASS
              </span>
              <span className="font-mono-tech font-bold text-xs tracking-widest">
                {ticket.ticketId}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div
                className={`md:col-span-8 p-5 sm:p-6 space-y-4 border-b md:border-b-0 md:border-r-2 border-dashed ${
                  isParadise ? 'border-[#17130E]/20' : 'border-[var(--hairline-border)]'
                }`}
              >
                {/* Live Destination 35mm Thumbnail + Passenger */}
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
                    EN-ROUTE SIGHTSEEING STOPS
                  </div>
                  <div
                    className={`font-mono-tech text-xs font-bold mt-1 uppercase ${
                      isParadise ? 'text-[#8F6516]' : 'text-[#C8FF2E]'
                    }`}
                  >
                    {(ticket.stops || []).join(' → ')}
                  </div>
                </div>

                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t font-mono-tech text-xs ${
                    isParadise ? 'border-[#17130E]/15' : 'border-[var(--hairline-border)]'
                  }`}
                >
                  <div>
                    <div className="text-[10px] opacity-55">SUITE / STOP</div>
                    <div className="font-bold mt-0.5 truncate">{ticket.preferredWing}</div>
                  </div>
                  <div>
                    <div className="text-[10px] opacity-55">SIN FILE</div>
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
                      ? 'border-[#D4A853] bg-[#D4A853]/18 text-[#7A5410]'
                      : 'border-[#FF4522] bg-[#FF4522]/10 text-[#FF4522]'
                  }`}
                >
                  {isParadise ? (
                    <>
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>ROYAL PARI / HOOR WELCOME + SHAHI KHANA</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>DEPARTED SOUL ONLY — ZERO FAMILY NOMINEE</span>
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
                    {isParadise ? 'UPFRONT FARE' : 'ARRIVAL PAYOUT'}
                  </div>
                  <div
                    className={`font-editorial font-black text-2xl sm:text-3xl mt-2 leading-none ${
                      isParadise ? 'text-[#17130E]' : 'text-[#C8FF2E]'
                    }`}
                  >
                    {ticket.fare}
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
                        className={isParadise ? 'bg-[#17130E]' : 'bg-[#EDEAE2]'}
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

        {/* Export & Share */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={downloadPassImage}
            data-cursor="SAVE"
            className="min-h-[54px] px-5 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-colors"
          >
            {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{downloaded ? 'PASS SAVED ✓' : '[ DOWNLOAD PASS IMAGE ]'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyWhatsApp}
            data-cursor="COPY"
            className="min-h-[54px] px-5 border border-[#EDEAE2] hover:border-[#C8FF2E] text-[#EDEAE2] hover:text-[#C8FF2E] bg-[#131316] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[#C8FF2E]" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'COPIED INVITE ✓' : '[ COPY WHATSAPP INVITE ]'}</span>
          </button>
        </div>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#D4A853] hover:text-[#C8FF2E] uppercase tracking-widest transition-colors"
        >
          <span>SHARE DIRECTLY ON WHATSAPP ↗</span>
        </a>
      </div>
    </div>
  );
}
