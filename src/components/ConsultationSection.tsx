import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

interface ConsultationSectionProps {
  preselectedTopic: string;
}

const TOPIC_OPTIONS = [
  'Llamada diagnóstica de 15 min',
  'Soporte Administrativo y Organización',
  'Redes Sociales y Atención al Cliente',
  'Marketing Digital y E-commerce',
  'Soporte Comercial, Finanzas y Logística',
  'Plan Esencia (10 horas / mes)',
  'Plan Equilibrio (20 horas / mes)',
  'Plan Plenitud (30 horas / mes)',
];

export function ConsultationSection({ preselectedTopic }: ConsultationSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(preselectedTopic || TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setTopic(preselectedTopic);
      setSubmitted(false);
      setError('');
    }
  }, [preselectedTopic]);

  const buildComposedText = () => {
    const cleanName = name.trim() || 'Hola Soledad';
    const cleanMsg = message.trim();
    const parts = [
      `Hola Soledad, soy ${cleanName}.`,
      `Quisiera consultar por: ${topic}.`,
      email.trim() ? `Mi correo es ${email.trim()}.` : '',
      cleanMsg ? `Detalle: ${cleanMsg}` : '',
    ].filter(Boolean);
    return parts.join(' ');
  };

  const whatsappHref = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(
    buildComposedText()
  )}`;

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Consulta Asistencia Virtual — ${topic}`
  )}&body=${encodeURIComponent(buildComposedText())}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor ingresa tu nombre para preparar la consulta.');
      return;
    }
    const emailTrimmed = email.trim();
    if (emailTrimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setError('Ingresa un correo electrónico válido o déjalo vacío si prefieres WhatsApp.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildComposedText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="border-t border-[#E6DFD6] bg-[#FAF8F5] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#9E4F37]">
                Coordinación 1 a 1 supervisada personalmente
              </p>
              <h2 className="font-serif text-3xl font-medium leading-[1.15] text-[#251E1C] sm:text-4xl">
                Agenda de disponibilidad y contacto directo
              </h2>
              <p className="text-sm leading-relaxed text-[#655A55]">
                Completa los datos para preparar tu consulta o escríbeme directamente para coordinar
                nuestra llamada diagnóstica de 15 minutos sin costo ni compromiso.
              </p>
            </div>

            <div className="divide-y divide-[#E4DDD4] border-y border-[#E4DDD4] text-sm">
              <div className="flex items-center justify-between py-3.5">
                <span className="text-xs text-[#655A55]">WhatsApp directo</span>
                <a
                  href={CONTACT_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#251E1C] tabular-nums hover:text-[#9E4F37] transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <span className="text-xs text-[#655A55]">Correo electrónico</span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-medium text-[#251E1C] hover:text-[#9E4F37] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <span className="text-xs text-[#655A55]">Horario de atención</span>
                <span className="text-xs font-medium text-[#251E1C] tabular-nums">
                  {CONTACT_INFO.hours}
                </span>
              </div>
              <div className="flex items-start justify-between gap-6 py-3.5">
                <span className="text-xs text-[#655A55]">Reuniones presenciales</span>
                <address className="text-right not-italic">
                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#251E1C] hover:text-[#9E4F37] transition-colors"
                  >
                    {CONTACT_INFO.address.street}, {CONTACT_INFO.address.postalCode}{' '}
                    {CONTACT_INFO.address.city}
                  </a>
                  <span className="mt-1 block text-[11px] leading-snug text-[#655A55]">
                    {CONTACT_INFO.address.note}
                  </span>
                </address>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
              <span className="text-[#655A55]">Redes:</span>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9E4F37] hover:underline"
              >
                Instagram (@soledadcaferatta.av)
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9E4F37] hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right interactive form */}
          <div className="rounded-xl border border-[#E4DDD4] bg-white p-7 sm:p-9 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#251E1C]">
                    Nombre y apellido *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ej. Carolina Méndez"
                    className="w-full rounded-md border border-[#DCD4CA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#251E1C] placeholder:text-[#9A8E88] focus:border-[#9E4F37] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#251E1C]">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="nombre@empresa.com"
                    className="w-full rounded-md border border-[#DCD4CA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#251E1C] placeholder:text-[#9A8E88] focus:border-[#9E4F37] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-topic" className="block text-xs font-medium text-[#251E1C]">
                  Servicio o plan de interés
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-md border border-[#DCD4CA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#251E1C] focus:border-[#9E4F37] focus:bg-white focus:outline-none"
                >
                  {!TOPIC_OPTIONS.includes(topic) && <option value={topic}>{topic}</option>}
                  {TOPIC_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#251E1C]">
                  ¿Qué tareas te gustaría delegar primero?
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntame brevemente sobre tu agenda, correos o redes sociales..."
                  className="w-full resize-none rounded-md border border-[#DCD4CA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#251E1C] placeholder:text-[#9A8E88] focus:border-[#9E4F37] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#A42828]">
                  {error}
                </p>
              )}

              {!submitted ? (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-md bg-[#9E4F37] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#843E29]"
                  >
                    Preparar mensaje de consulta
                  </button>
                  <a
                    href={CONTACT_INFO.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#251E1C] hover:text-[#9E4F37] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#9E4F37]" aria-hidden="true" />
                    <span>Abrir WhatsApp directo</span>
                  </a>
                </div>
              ) : (
                <div className="space-y-4 rounded-lg border border-[#D8E2D7] bg-[#F4F7F3] p-5">
                  <div className="flex items-start gap-2.5 text-xs text-[#244329]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Tu mensaje está listo para enviar</p>
                      <p className="mt-1 leading-relaxed text-[#3D5741]">
                        {buildComposedText()}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#251E1C] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#3A302D]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enviar por WhatsApp</span>
                    </a>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-md border border-[#CFC7BD] bg-white px-4 py-2.5 text-xs font-medium text-[#251E1C] transition-colors hover:bg-[#FAF8F5]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enviar por correo</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#655A55] hover:text-[#251E1C]"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
