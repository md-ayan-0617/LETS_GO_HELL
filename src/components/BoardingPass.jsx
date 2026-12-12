import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import confetti from 'canvas-confetti';
import { Download, Share2, Check, RefreshCw, ShieldAlert } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';
import { PETTY_SINS, KHATRA_WINGS, SIN_ROULETTE_SLICES } from '../data/hellData';

gsap.registerPlugin(Draggable);

export default function BoardingPass() {
  const ticket = useHellStore((s) => s.ticket);
  const updateTicket = useHellStore((s) => s.updateTicket);
  const regenerateTicketId = useHellStore((s) => s.regenerateTicketId);

  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const draggableInstance = useRef(null);

  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const activeSinText =
    ticket.pettySin === 'Custom Sin'
      ? ticket.customSin.trim() || 'Unspecified Underground Shenanigans'
      : ticket.pettySin;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !cardRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const [inst] = Draggable.create(cardRef.current, {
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
      draggableInstance.current = inst;
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const triggerCelebration = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FF4522', '#E5A93C', '#C8FF2E', '#EDEAE2'],
    });
  };

  const downloadPassImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 660;
    const ctx = canvas.getContext('2d');

    // Card matte obsidian base
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, 1400, 660);

    // Subtle crimson spotlight glow
    const glow = ctx.createRadialGradient(340, 220, 20, 340, 220, 560);
    glow.addColorStop(0, 'rgba(255, 69, 34, 0.25)');
    glow.addColorStop(1, 'rgba(9, 9, 11, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1400, 660);

    // Borders & gold accents
    ctx.strokeStyle = '#E5A93C';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 1352, 612);

    // Top orange header strip
    ctx.fillStyle = '#FF4522';
    ctx.fillRect(24, 24, 1352, 82);
    ctx.fillStyle = '#09090B';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('LETS GO HELL // PAATAAL EXPRESS PASS', 56, 76);

    ctx.font = 'bold 24px monospace';
    ctx.fillText(ticket.ticketId, 1140, 75);

    // Tear perforation line
    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = 'rgba(237, 234, 226, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(980, 106);
    ctx.lineTo(980, 636);
    ctx.stroke();
    ctx.restore();

    // Passenger Info
    ctx.fillStyle = 'rgba(237, 234, 226, 0.55)';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('DEPARTED PASSENGER', 58, 165);
    ctx.fillStyle = '#EDEAE2';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText((ticket.passengerName || 'ANONYMOUS SINNER').toUpperCase().slice(0, 24), 58, 222);

    // Confessed Sin
    ctx.fillStyle = 'rgba(237, 234, 226, 0.55)';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('DECLARED PETTY SIN', 58, 285);
    ctx.fillStyle = '#C8FF2E';
    ctx.font = 'bold 30px monospace';
    ctx.fillText(activeSinText.slice(0, 42), 58, 326);

    // Metadata grid
    ctx.fillStyle = 'rgba(237, 234, 226, 0.55)';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('KHATRA MAHAL WING', 58, 396);
    ctx.fillText('FATE PACKAGE', 420, 396);
    ctx.fillText('DEPARTURE', 730, 396);

    ctx.fillStyle = '#EDEAE2';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(ticket.preferredWing.toUpperCase(), 58, 432);
    ctx.fillText(ticket.sinPackage.toUpperCase().slice(0, 18), 420, 432);
    ctx.fillText(ticket.departureDate || '2099-10-31', 730, 432);

    // Mandatory Departed-Only Stamp
    ctx.strokeStyle = '#FF4522';
    ctx.lineWidth = 3;
    ctx.strokeRect(58, 474, 880, 68);
    ctx.fillStyle = '#FF4522';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE', 78, 515);

    ctx.fillStyle = 'rgba(237, 234, 226, 0.65)';
    ctx.font = '16px monospace';
    ctx.fillText('TERMINAL: SAITAN GALI, KHATRA MAHAL, SAMSAN KE SAAMNE — SECTOR 666', 58, 592);

    // Right stub (-₹1,00,000 bonus)
    ctx.fillStyle = '#C8FF2E';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('REVERSE FARE', 1020, 175);
    ctx.font = 'bold 54px monospace';
    ctx.fillText('-₹1,00,000', 1020, 240);
    ctx.fillStyle = '#EDEAE2';
    ctx.font = '18px monospace';
    ctx.fillText('INSTANT CREDITED TO', 1020, 290);
    ctx.fillText('SINNER BAR WALLET', 1020, 318);

    // Faux Barcode
    for (let i = 0; i < 36; i++) {
      const bw = i % 3 === 0 ? 6 : 3;
      ctx.fillStyle = '#EDEAE2';
      ctx.fillRect(1020 + i * 9, 440, bw, 95);
    }
    ctx.font = '16px monospace';
    ctx.fillText('SATIRICAL PASS // JUST FOR FUN', 1020, 578);

    const a = document.createElement('a');
    a.download = `${ticket.ticketId}-LETS-GO-HELL.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();

    setDownloaded(true);
    triggerCelebration();
    setTimeout(() => setDownloaded(false), 2600);
  };

  const whatsappText = `🔥 LETS GO HELL — BOARDING PASS CONFIRMED!\n\n🎫 Ticket: ${ticket.ticketId}\n👤 Passenger: ${(ticket.passengerName || 'Anonymous Sinner').toUpperCase()}\n😈 Petty Sin: ${activeSinText}\n🏰 Wing: ${ticket.preferredWing} (${ticket.sinPackage})\n💸 Reverse Fare: -₹1,00,000 Instant Bonus\n🚫 Rule: Departed Soul Only — Strictly Zero Family Nominees!\n📍 Terminal: Saitan Gali, Khatra Mahal, Samsan Ke Saamne\n\n(100% satirical comedy project — claim yours at LETS GO HELL!)`;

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
      {/* Form Column */}
      <div className="lg:col-span-5 border border-[var(--hairline-border)] bg-[#131316] p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between border-b border-[var(--hairline-border)] pb-4">
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#E5A93C] uppercase">
            DESK 666 // CHECK-IN FORM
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

        {/* Passenger Name */}
        <div className="space-y-2">
          <label
            htmlFor="passenger-name"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75"
          >
            Passenger Full Name
          </label>
          <input
            id="passenger-name"
            type="text"
            value={ticket.passengerName}
            onChange={(e) => updateTicket({ passengerName: e.target.value })}
            placeholder="e.g. CHINTU SHARMA"
            className="w-full min-h-[48px] px-4 bg-[#09090B] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-sm outline-none transition-colors"
          />
        </div>

        {/* Petty Sin Dropdown */}
        <div className="space-y-2">
          <label
            htmlFor="petty-sin"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75"
          >
            Favorite Petty Sin (Mandatory Confession)
          </label>
          <select
            id="petty-sin"
            value={ticket.pettySin}
            onChange={(e) => updateTicket({ pettySin: e.target.value })}
            className="w-full min-h-[48px] px-4 bg-[#09090B] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-sm outline-none transition-colors"
          >
            {PETTY_SINS.map((sin) => (
              <option key={sin} value={sin}>
                {sin}
              </option>
            ))}
          </select>
        </div>

        {ticket.pettySin === 'Custom Sin' && (
          <div className="space-y-2">
            <label
              htmlFor="custom-sin"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#FF4522]"
            >
              Specify Custom Sin
            </label>
            <input
              id="custom-sin"
              type="text"
              value={ticket.customSin}
              onChange={(e) => updateTicket({ customSin: e.target.value })}
              placeholder="Ordered pineapple pizza with confidence"
              className="w-full min-h-[48px] px-4 bg-[#09090B] border border-[#FF4522]/70 focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-sm outline-none"
            />
          </div>
        )}

        {/* Fate Tier & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label
              htmlFor="sin-package"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75"
            >
              Sin Package
            </label>
            <select
              id="sin-package"
              value={ticket.sinPackage}
              onChange={(e) => updateTicket({ sinPackage: e.target.value })}
              className="w-full min-h-[48px] px-3 bg-[#09090B] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-xs outline-none"
            >
              {SIN_ROULETTE_SLICES.map((s) => (
                <option key={s.id} value={s.label}>
                  {s.label}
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
              className="w-full min-h-[48px] px-3 bg-[#09090B] border border-[var(--hairline-border)] focus:border-[#C8FF2E] text-[#EDEAE2] font-mono-tech text-xs outline-none"
            />
          </div>
        </div>

        {/* Preferred Khatra Mahal Wing */}
        <div className="space-y-2">
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[#EDEAE2]/75">
            Preferred Khatra Mahal Wing
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {KHATRA_WINGS.map((w) => {
              const active = ticket.preferredWing === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => updateTicket({ preferredWing: w.id })}
                  className={`min-h-[48px] p-2.5 border text-left transition-colors ${
                    active
                      ? 'border-[#C8FF2E] bg-[#C8FF2E]/12 text-[#C8FF2E]'
                      : 'border-[var(--hairline-border)] bg-[#09090B] text-[#EDEAE2]/75 hover:border-[#FF4522]'
                  }`}
                >
                  <div className="font-mono-tech font-bold text-xs uppercase">{w.id}</div>
                  <div className="font-editorial text-[10px] text-[#EDEAE2]/55 mt-0.5 leading-tight">
                    {w.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nominee Warning Box */}
        <div className="p-4 border border-[#FF4522]/45 bg-[#FF4522]/10 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#FF4522] shrink-0 mt-0.5" />
          <p className="font-mono-tech text-[11px] leading-relaxed text-[#EDEAE2]/85">
            STRICT DEPARTED-ONLY RULE: Zero family nominees, zero relatives, zero brokers. -₹1,00,000
            settles strictly upon your own arrival at Khatra Mahal.
          </p>
        </div>
      </div>

      {/* Live Draggable Ticket Preview & Export Actions */}
      <div className="lg:col-span-7 space-y-6">
        <div
          ref={stageRef}
          className="relative p-3 sm:p-6 border border-dashed border-[var(--hairline-border)] bg-[#0D0D10] overflow-hidden"
        >
          <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#EDEAE2]/50 uppercase mb-4">
            <span>DRAG BOARDING PASS TO INSPECT HOLOGRAPHIC WEIGHT</span>
            <span className="text-[#C8FF2E]">{ticket.ticketId}</span>
          </div>

          <div
            ref={cardRef}
            data-cursor="DRAG"
            className="relative border-2 border-[#E5A93C] bg-[#09090B] shadow-[12px_12px_0_#FF4522] select-none cursor-grab active:cursor-grabbing"
          >
            {/* Orange Ticket Header Strip */}
            <div className="bg-[#FF4522] text-[#09090B] px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-anybody font-black uppercase tracking-tight text-lg sm:text-xl">
                LETS GO HELL // PAATAAL EXPRESS
              </span>
              <span className="font-mono-tech font-bold text-xs tracking-widest">
                {ticket.ticketId}
              </span>
            </div>

            {/* Split Ticket Body */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 p-5 sm:p-6 space-y-5 border-b md:border-b-0 md:border-r-2 border-dashed border-[var(--hairline-border)]">
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#EDEAE2]/55 uppercase">
                    DEPARTED PASSENGER
                  </div>
                  <div
                    className="font-anybody font-black uppercase text-2xl sm:text-4xl text-[#EDEAE2] tracking-tight mt-1 break-words"
                    style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                  >
                    {ticket.passengerName || 'ANONYMOUS SINNER'}
                  </div>
                </div>

                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#EDEAE2]/55 uppercase">
                    DECLARED PETTY SIN
                  </div>
                  <div className="font-mono-tech text-sm sm:text-base text-[#C8FF2E] font-bold mt-1">
                    “{activeSinText}”
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-[var(--hairline-border)] font-mono-tech text-xs">
                  <div>
                    <div className="text-[10px] text-[#EDEAE2]/50">MAHAL WING</div>
                    <div className="font-bold text-[#EDEAE2] mt-0.5">{ticket.preferredWing}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#EDEAE2]/50">PACKAGE</div>
                    <div className="font-bold text-[#E5A93C] mt-0.5">{ticket.sinPackage}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#EDEAE2]/50">ETD</div>
                    <div className="font-bold text-[#EDEAE2] mt-0.5">{ticket.departureDate}</div>
                  </div>
                </div>

                <div className="p-3 border-2 border-[#FF4522] bg-[#FF4522]/10 font-mono-tech font-bold text-[11px] tracking-wider text-[#FF4522] uppercase">
                  RECIPIENT: DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE
                </div>
              </div>

              {/* Ticket Tear Stub */}
              <div className="md:col-span-4 p-5 sm:p-6 bg-[#131316] flex flex-col justify-between gap-5">
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#EDEAE2]/55 uppercase">
                    LOCKED REVERSE FARE
                  </div>
                  <div className="font-crisis text-2xl sm:text-3xl text-[#C8FF2E] mt-2 leading-none">
                    -₹1,00,000
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#EDEAE2]/70 mt-2 uppercase">
                    INSTANT DEPARTED CREDIT
                  </div>
                </div>

                <div className="space-y-2">
                  {/* Graphic Barcode */}
                  <div className="flex items-stretch gap-[2px] h-12" aria-hidden="true">
                    {Array.from({ length: 28 }).map((_, idx) => (
                      <span
                        key={idx}
                        className="bg-[#EDEAE2]"
                        style={{ width: idx % 4 === 0 ? '4px' : idx % 2 === 0 ? '2px' : '1px' }}
                      />
                    ))}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#EDEAE2]/50 uppercase">
                    SAITAN GALI // KHATRA MAHAL
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Share & Export Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={downloadPassImage}
            data-cursor="SAVE"
            className="min-h-[54px] px-5 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-colors"
          >
            {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{downloaded ? 'PASS IMAGE DOWNLOADED ✓' : '[ DOWNLOAD PASS IMAGE ]'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyWhatsApp}
            data-cursor="COPY"
            className="min-h-[54px] px-5 border border-[#EDEAE2] hover:border-[#C8FF2E] text-[#EDEAE2] hover:text-[#C8FF2E] bg-[#131316] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[#C8FF2E]" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'COPIED WHATSAPP INVITE ✓' : '[ COPY WHATSAPP INVITE ]'}</span>
          </button>
        </div>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#E5A93C] hover:text-[#C8FF2E] uppercase tracking-widest transition-colors"
        >
          <span>OR LAUNCH DIRECTLY IN WHATSAPP DESKTOP / MOBILE ↗</span>
        </a>
      </div>
    </div>
  );
}
