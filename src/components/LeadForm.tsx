import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Send, Sparkles } from 'lucide-react';
import { Button, type ButtonVariant } from '@/components/Button';
import { MascotFigure } from '@/components/MascotFigure';
import { submitLead, type LeadFlow } from '@/services/leadService';
import { CONSULTING_AREAS, CONSULTING_AUDIENCES } from '@/data/ecosystem';
import { EDUCATION_ALL_AREAS } from '@/data/courses';
import { CONTENT_TOPICS } from '@/data/articles';
import { ECOSYSTEM_PRODUCTS, PRODUCT_CAPABILITIES } from '@/data/products';

interface LeadFormProps {
  flow: LeadFlow;
  title?: string;
  subtitle?: string;
  defaultInterest?: string;
  compact?: boolean;
}

const FLOW_META: Record<
  LeadFlow,
  {
    badge: string;
    buttonLabel: string;
    buttonVariant: ButtonVariant;
    accentBorder: string;
    accentBg: string;
    interestLabel: string;
    interests: readonly string[];
    showOrganization: boolean;
    requireMessage: boolean;
    messagePlaceholder: string;
    successTitle: string;
    successBody: string;
  }
> = {
  educacao: {
    badge: 'Fluxo Educação',
    buttonLabel: 'Receber novidades de formação',
    buttonVariant: 'green',
    accentBorder: 'border-[#58CC02]/30',
    accentBg: 'bg-[#EDFEF6]',
    interestLabel: 'Área que você quer aprender',
    interests: EDUCATION_ALL_AREAS,
    showOrganization: false,
    requireMessage: false,
    messagePlaceholder:
      'Conte qual habilidade ou trilha você busca desenvolver com a GOOSES...',
    successTitle: 'Interesse registrado com sucesso!',
    successBody:
      'Assim que novas trilhas e turmas forem abertas na GOOSES, você será avisado por e-mail.',
  },
  consultoria: {
    badge: 'Fluxo Consultoria',
    buttonLabel: 'Enviar desafio para a GOOSES',
    buttonVariant: 'blue',
    accentBorder: 'border-[#1CB0F6]/35',
    accentBg: 'bg-[#EBF8FF]',
    interestLabel: 'Frente de consultoria',
    interests: CONSULTING_AREAS,
    showOrganization: true,
    requireMessage: true,
    messagePlaceholder:
      'Descreva brevemente o desafio tecnológico, processo ou objetivo da sua organização...',
    successTitle: 'Recebemos o seu desafio!',
    successBody:
      'Nossa equipe técnica analisará as informações para estruturar o primeiro bate-papo sobre seu projeto.',
  },
  produtos: {
    badge: 'Fluxo Produtos & Software',
    buttonLabel: 'Falar sobre produtos e soluções',
    buttonVariant: 'purple',
    accentBorder: 'border-[#8B5CF6]/35',
    accentBg: 'bg-[#F3EEFF]',
    interestLabel: 'O que você procura',
    interests: [
      ...ECOSYSTEM_PRODUCTS.map((p) => p.name),
      ...PRODUCT_CAPABILITIES,
    ],
    showOrganization: true,
    requireMessage: true,
    messagePlaceholder:
      'Conte se deseja acompanhar o lançamento do DuoGooses ou desenvolver uma solução sob demanda...',
    successTitle: 'Mensagem recebida!',
    successBody:
      'Registramos sua solicitação sobre produtos e soluções digitais da GOOSES.',
  },
  conteudos: {
    badge: 'Fluxo Conteúdos',
    buttonLabel: 'Acompanhar novos conteúdos',
    buttonVariant: 'green',
    accentBorder: 'border-[#58CC02]/30',
    accentBg: 'bg-[#EDFEF6]',
    interestLabel: 'Tema de maior interesse',
    interests: CONTENT_TOPICS,
    showOrganization: false,
    requireMessage: false,
    messagePlaceholder:
      'Qual tema, tutorial ou material educativo você gostaria de ver publicado por aqui?',
    successTitle: 'Você está na lista de conteúdos!',
    successBody:
      'Avisaremos quando novos artigos, tutoriais e materiais educativos forem publicados.',
  },
};

export function LeadForm({ flow, title, subtitle, defaultInterest, compact = false }: LeadFormProps) {
  const meta = FLOW_META[flow];
  const location = useLocation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [organizationType, setOrganizationType] = useState('');
  const [interestArea, setInterestArea] = useState(defaultInterest || meta.interests[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    if (defaultInterest && meta.interests.includes(defaultInterest)) {
      setInterestArea(defaultInterest);
    }
  }, [defaultInterest, meta.interests]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultId, setResultId] = useState<string | null>(null);

  const validate = (): string | null => {
    if (name.trim().length < 2) return 'Informe seu nome para continuarmos.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Informe um endereço de e-mail válido.';
    }
    if (meta.showOrganization && organization.trim().length < 2) {
      return 'Informe o nome da sua empresa ou instituição.';
    }
    if (meta.requireMessage && message.trim().length < 10) {
      return 'Conte um pouco mais na mensagem (pelo menos 10 caracteres).';
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    // Honeypot anti-spam: ignora silenciosamente preenchimentos automatizados
    if (honeypot.trim().length > 0) {
      setResultId(`GS-${Date.now().toString(36).toUpperCase()}`);
      return;
    }

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitLead({
        flow,
        name: name.trim(),
        email: email.trim(),
        organization: meta.showOrganization ? organization.trim() : undefined,
        organizationType: meta.showOrganization && organizationType ? organizationType : undefined,
        interestArea,
        message: message.trim(),
        sourcePath: location.pathname,
      });
      setResultId(response.referenceId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Ocorreu um erro ao registrar sua mensagem. Tente novamente.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setResultId(null);
    setName('');
    setEmail('');
    setOrganization('');
    setOrganizationType('');
    setMessage('');
    setError(null);
  };

  if (resultId) {
    return (
      <div
        className={`card-soft ${meta.accentBorder} p-6 sm:p-8 text-center`}
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto mb-3 w-28 sm:w-32">
          <MascotFigure variant="idea" float={false} />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2FCE3] px-3.5 py-1 text-xs font-extrabold text-[#238636]">
          <CheckCircle2 className="h-4 w-4" />
          Protocolo {resultId}
        </span>
        <h3 className="mt-3 text-2xl font-black text-[#172033]">{meta.successTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm sm:text-base text-[#52607A]">
          {meta.successBody}
        </p>
        <div className="mt-6">
          <Button variant="outline" size="sm" onClick={handleReset}>
            Enviar outra mensagem
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`card-soft ${meta.accentBorder} ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      <div className="mb-5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full ${meta.accentBg} px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#172033]`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#58CC02]" />
          {meta.badge}
        </span>
        {title && <h3 className="mt-2.5 text-xl sm:text-2xl font-black text-[#172033]">{title}</h3>}
        {subtitle && <p className="mt-1 text-sm sm:text-base text-[#52607A]">{subtitle}</p>}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-2xl border-2 border-[#FF6B6B]/40 bg-[#FFF1F1] p-3.5 text-sm font-semibold text-[#B91C1C]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`name-${flow}`} className="mb-1.5 block text-sm font-bold text-[#172033]">
            Seu nome *
          </label>
          <input
            id={`name-${flow}`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como podemos chamar você?"
            className="min-h-[48px] w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F7F9FC] px-4 text-base text-[#172033] placeholder:text-[#8A96AB] focus:border-[#1CB0F6] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${flow}`}
            className="mb-1.5 block text-sm font-bold text-[#172033]"
          >
            Seu e-mail *
          </label>
          <input
            id={`email-${flow}`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome@dominio.com"
            className="min-h-[48px] w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F7F9FC] px-4 text-base text-[#172033] placeholder:text-[#8A96AB] focus:border-[#1CB0F6] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        {meta.showOrganization && (
          <>
            <div>
              <label
                htmlFor={`org-${flow}`}
                className="mb-1.5 block text-sm font-bold text-[#172033]"
              >
                Empresa ou instituição *
              </label>
              <input
                id={`org-${flow}`}
                name="organization"
                type="text"
                autoComplete="organization"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Nome da organização"
                className="min-h-[48px] w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F7F9FC] px-4 text-base text-[#172033] placeholder:text-[#8A96AB] focus:border-[#1CB0F6] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor={`org-type-${flow}`}
                className="mb-1.5 block text-sm font-bold text-[#172033]"
              >
                Perfil da organização
              </label>
              <select
                id={`org-type-${flow}`}
                name="organizationType"
                value={organizationType}
                onChange={(e) => setOrganizationType(e.target.value)}
                className="min-h-[48px] w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F7F9FC] px-4 text-base text-[#172033] focus:border-[#1CB0F6] focus:bg-white focus:outline-none transition-colors"
              >
                <option value="">Selecione uma opção</option>
                {CONSULTING_AUDIENCES.map((audience) => (
                  <option key={audience} value={audience}>
                    {audience}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label
            htmlFor={`interest-${flow}`}
            className="mb-1.5 block text-sm font-bold text-[#172033]"
          >
            {meta.interestLabel}
          </label>
          <select
            id={`interest-${flow}`}
            name="interestArea"
            value={interestArea}
            onChange={(e) => setInterestArea(e.target.value)}
            className="min-h-[48px] w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F7F9FC] px-4 text-base text-[#172033] focus:border-[#1CB0F6] focus:bg-white focus:outline-none transition-colors"
          >
            {meta.interests.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`message-${flow}`}
            className="mb-1.5 block text-sm font-bold text-[#172033]"
          >
            {meta.requireMessage ? 'Mensagem *' : 'Mensagem (opcional)'}
          </label>
          <textarea
            id={`message-${flow}`}
            name="message"
            rows={compact ? 3 : 4}
            required={meta.requireMessage}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={meta.messagePlaceholder}
            className="w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F7F9FC] p-4 text-base text-[#172033] placeholder:text-[#8A96AB] focus:border-[#1CB0F6] focus:bg-white focus:outline-none transition-colors resize-y"
          />
        </div>
      </div>

      {/* Campo invisível anti-spam (honeypot) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website-${flow}`}>Não preencha este campo</label>
        <input
          id={`website-${flow}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#52607A]">
          Seus dados são usados apenas para responder à sua solicitação, conforme nossa{' '}
          <Link to="/privacidade" className="font-bold text-[#238636] underline underline-offset-2">
            Política de privacidade
          </Link>
          .
        </p>
        <Button
          type="submit"
          variant={meta.buttonVariant}
          size="md"
          disabled={submitting}
          className="shrink-0"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Enviando...' : meta.buttonLabel}
        </Button>
      </div>
    </form>
  );
}
