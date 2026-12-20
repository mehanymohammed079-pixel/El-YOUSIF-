import {
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Star,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  CONTACT_EMAILS,
  FACEBOOK_URL,
  GOOGLE_MAPS_REVIEW_URL,
  GOOGLE_MAPS_URL,
  HQ_ADDRESS_SLOT,
  HQ_CITY,
  MAINTENANCE_PHONES,
  MAP_QR_CODE_IMAGE_PATH,
  MAP_QR_CODE_TARGET_URL,
  QR_CODE_IMAGE_PATH,
  QR_CODE_TARGET_URL,
  SALES_PHONES,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_INTL,
  WHATSAPP_NUMBER_LOCAL,
  WORKING_HOURS,
  buildWhatsAppUrl,
} from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

export function ContactSection() {
  const { strings } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [mapQrFailed, setMapQrFailed] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('UPS System Inquiry');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedUrl, setPreparedUrl] = useState('');

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_LOCAL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanDetails = details.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your name or company name before continuing.');
      setPreparedUrl('');
      return;
    }

    if (cleanPhone && !/^[0-9+\s-]{8,16}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid phone number (digits only).');
      setPreparedUrl('');
      return;
    }

    if (cleanDetails.length < 5) {
      setErrorMsg('Please briefly describe your required capacity or maintenance request.');
      setPreparedUrl('');
      return;
    }

    setErrorMsg('');
    const lines = [
      `Hello El Yousif,`,
      `Name / Company: ${cleanName}`,
      cleanPhone ? `Phone: ${cleanPhone}` : null,
      `Inquiry Type: ${topic}`,
      `Details: ${cleanDetails}`,
    ].filter(Boolean);

    setPreparedUrl(buildWhatsAppUrl(lines.join('\n')));
  };

  return (
    <section id="contacts" className="py-12 lg:py-16 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] mb-2">
            {strings.contacts.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {strings.contacts.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            {strings.contacts.subtitle}
          </p>
        </div>

        <div className="bg-slate-900 dark:bg-slate-900 border border-slate-800 text-white rounded-2xl p-5 sm:p-7 mb-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-sm text-slate-300 mb-2">{strings.contacts.primaryLine}</p>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                {WHATSAPP_NUMBER_LOCAL}
              </span>
              <span className="font-mono text-sm text-slate-300 tabular-nums">
                {WHATSAPP_NUMBER_INTL}
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-2.5 max-w-xl">{strings.contacts.primaryDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-[#2F8512]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{strings.contacts.chatWhatsApp}</span>
            </a>

            <a
              href="tel:+201000084124"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{strings.contacts.callDirect}</span>
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D3396] hover:bg-[#14236B] rounded-lg transition-colors whitespace-nowrap"
            >
              <Facebook className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{strings.contacts.openFacebook}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyNumber}
              aria-label={`Copy WhatsApp number ${WHATSAPP_NUMBER_LOCAL}`}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#6ee755] shrink-0" aria-hidden="true" />
                  <span>{strings.contacts.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{strings.contacts.copyNumber}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {strings.contacts.salesTitle}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                  {strings.contacts.salesDesc}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {SALES_PHONES.map((phoneItem) => (
                  <a
                    key={phoneItem.display}
                    href={phoneItem.href}
                    className="flex items-center justify-between text-sm font-mono font-semibold text-[#1D3396] dark:text-blue-400 hover:underline tabular-nums py-1"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{phoneItem.display}</span>
                    </span>
                    <span className="text-xs font-sans font-normal text-slate-400">
                      {strings.contacts.call}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {strings.contacts.maintTitle}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                  {strings.contacts.maintDesc}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {MAINTENANCE_PHONES.map((phoneItem) => (
                  <a
                    key={phoneItem.display}
                    href={phoneItem.href}
                    className="flex items-center justify-between text-sm font-mono font-semibold text-[#1D3396] dark:text-blue-400 hover:underline tabular-nums py-1"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{phoneItem.display}</span>
                    </span>
                    <span className="text-xs font-sans font-normal text-slate-400">
                      {strings.contacts.call}
                    </span>
                  </a>
                ))}
                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello El Yousif Maintenance Team, I need technical support or service.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#2F8512] dark:text-[#6ee755] bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {strings.nav.whatsapp} ({WHATSAPP_NUMBER_LOCAL})
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                  <Clock
                    className="w-4 h-4 text-[#1D3396] dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{strings.contacts.hoursTitle}</span>
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                  {WORKING_HOURS.days}
                </p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white mt-1 tabular-nums">
                  {WORKING_HOURS.hours}
                </p>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                  {WORKING_HOURS.offDay}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {CONTACT_EMAILS.map((email) => (
                  <a
                    key={email.address}
                    href={`mailto:${email.address}`}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 hover:text-[#1D3396] dark:hover:text-blue-400"
                  >
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{email.label}</span>
                    </span>
                    <span className="font-mono text-[#1D3396] dark:text-blue-400 hover:underline break-all">
                      {email.address}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                  <MapPin
                    className="w-4 h-4 text-[#2F8512] dark:text-[#6ee755] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {strings.contacts.hqTitle} — {HQ_CITY}
                  </span>
                </h3>
                <div className="mt-3 space-y-2.5 text-sm">
                  <div>
                    <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                      {strings.contacts.addressLabel}
                    </span>
                    <p className="text-slate-800 dark:text-slate-200 font-medium mt-0.5">
                      {HQ_ADDRESS_SLOT}
                    </p>
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                      {strings.contacts.locationLinkLabel}
                    </span>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#1D3396] dark:text-blue-400 hover:underline break-all"
                    >
                      {GOOGLE_MAPS_URL}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-[#1D3396] dark:text-blue-400 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{strings.contacts.openMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={GOOGLE_MAPS_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Star
                    className="w-4 h-4 fill-amber-500 text-amber-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{strings.contacts.rateBtn}</span>
                </a>
              </div>
            </div>
          </div>

          <div
            data-no-swipe="true"
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
              {strings.contacts.formTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
              {strings.contacts.formSubtitle} (
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                {WHATSAPP_NUMBER_LOCAL}
              </span>
              )
            </p>

            <form onSubmit={handleComposeSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  {strings.contacts.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Eng. Ahmed Hassan — Al Nile Medical Center"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D3396] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D3396]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  {strings.contacts.phoneLabel}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010XXXXXXXX"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D3396] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D3396]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  {strings.contacts.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D3396] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D3396]/15"
                >
                  <option value="META UPS Inquiry">META UPS Inquiry</option>
                  <option value="DELTA Power Systems">DELTA Power Systems</option>
                  <option value="Voltage Stabilizers (AVR)">Voltage Stabilizers (AVR)</option>
                  <option value="UPS Batteries (12V 7Ah - 200Ah)">
                    UPS Batteries (12V 7Ah – 200Ah)
                  </option>
                  <option value="Maintenance & Inspection Request">
                    Maintenance &amp; Inspection Request
                  </option>
                  <option value="3-Year Warranty Support">3-Year Warranty Support</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  {strings.contacts.detailsLabel}
                </label>
                <textarea
                  id="contact-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Specify required kVA / Ah capacity, series (e.g. POWER DSP, Delta CL, SRV), or site details..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D3396] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D3396]/15"
                />
              </div>

              {errorMsg ? (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 rounded-lg px-3.5 py-2.5"
                >
                  {errorMsg}
                </p>
              ) : null}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D3396] hover:bg-[#14236B] rounded-lg transition-colors cursor-pointer"
              >
                <span>{strings.contacts.prepareBtn}</span>
              </button>
            </form>

            {preparedUrl ? (
              <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 border border-[#2F8512] dark:border-[#6ee755] rounded-lg space-y-3">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {strings.contacts.readyMsg}
                </p>
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {strings.contacts.sendBtn} ({WHATSAPP_NUMBER_LOCAL})
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mt-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col items-center text-center">
            <div className="w-36 h-36 bg-white border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 flex items-center justify-center">
              {!qrFailed ? (
                <img
                  src={QR_CODE_IMAGE_PATH}
                  alt="QR الموقع الالكتروني الخاص بنا"
                  referrerPolicy="no-referrer"
                  onError={() => setQrFailed(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full bg-slate-50 rounded flex flex-col items-center justify-center text-slate-500">
                  <QrCode className="w-10 h-10 text-[#1D3396] mb-1" aria-hidden="true" />
                  <span className="text-xs font-medium">El Yousif QR</span>
                </div>
              )}
            </div>

            <p dir="rtl" className="text-base font-bold text-slate-900 dark:text-white mt-3">
              QR الموقع الالكتروني الخاص بنا
            </p>

            <a
              href={QR_CODE_TARGET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-xs text-[#1D3396] dark:text-blue-400 hover:underline mt-1.5 break-all"
            >
              {QR_CODE_TARGET_URL}
            </a>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={QR_CODE_TARGET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1D3396] dark:text-blue-400 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{strings.contacts.openLink}</span>
              </a>
              <a
                href={QR_CODE_IMAGE_PATH}
                download="el-yousif-website-qr.png"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{strings.contacts.saveQr}</span>
              </a>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col items-center text-center">
            <div className="w-36 h-36 bg-white border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 flex items-center justify-center">
              {!mapQrFailed ? (
                <img
                  src={MAP_QR_CODE_IMAGE_PATH}
                  alt="QR موقعنا علي الخريطه"
                  referrerPolicy="no-referrer"
                  onError={() => setMapQrFailed(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full bg-slate-50 rounded flex flex-col items-center justify-center text-slate-500">
                  <QrCode className="w-10 h-10 text-[#2F8512] mb-1" aria-hidden="true" />
                  <span className="text-xs font-medium">Location QR</span>
                </div>
              )}
            </div>

            <p dir="rtl" className="text-base font-bold text-slate-900 dark:text-white mt-3">
              QR موقعنا علي الخريطه
            </p>

            <a
              href={MAP_QR_CODE_TARGET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-xs text-[#1D3396] dark:text-blue-400 hover:underline mt-1.5 break-all"
            >
              {MAP_QR_CODE_TARGET_URL}
            </a>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={MAP_QR_CODE_TARGET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1D3396] dark:text-blue-400 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{strings.contacts.openLocation}</span>
              </a>
              <a
                href={MAP_QR_CODE_IMAGE_PATH}
                download="el-yousif-map-qr.png"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{strings.contacts.saveQr}</span>
              </a>
              <a
                href={GOOGLE_MAPS_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-800 rounded-md transition-colors whitespace-nowrap"
              >
                <Star
                  className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0"
                  aria-hidden="true"
                />
                <span>{strings.nav.rate}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
