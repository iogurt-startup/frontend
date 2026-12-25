import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  Cat,
  ChevronDown,
  ClipboardList,
  Dog,
  Heart,
  Menu,
  PawPrint,
  Plus,
  Stethoscope,
  X,
} from 'lucide-react'
import consultation from '../assets/landing/consultation.svg?raw'
import '../styles/landing.css'

const links = [
  ['Recursos', 'sobre'],
  ['Dúvidas', 'duvidas'],
]
const features = [
  {
    icon: CalendarDays,
    label: 'Agenda',
    description:
      'Veja as consultas do dia, os horários e o motivo de cada visita.',
    title: 'Agenda de hoje',
    rows: [
      ['09:00', 'Luna', 'Consulta'],
      ['10:30', 'Bento', 'Vacinação'],
      ['11:00', 'Nina', 'Retorno'],
    ],
  },
  {
    icon: ClipboardList,
    label: 'Prontuários',
    description:
      'Consulte o histórico do paciente antes do atendimento e registre a evolução a cada visita.',
    title: 'Prontuário da Luna',
    rows: [
      ['18 set', 'Consulta', '4,3 kg'],
      ['02 jun', 'Retorno', '4,2 kg'],
      ['26 mai', 'Avaliação', '4,1 kg'],
    ],
  },
  {
    icon: Heart,
    label: 'Portal do tutor',
    description:
      'O tutor acompanha os atendimentos dos pets pelo celular, com acesso ao próprio histórico.',
    title: 'Meus pets',
    rows: [
      ['Luna', 'Consulta', '18 set'],
      ['Bento', 'Vacinação', '12 ago'],
      ['Nina', 'Retorno', '07 jul'],
    ],
  },
]
const questions = [
  [
    'Atendo por conta própria. Como faço meu cadastro?',
    'Clique em “Começar grátis” e escolha “Dono de Clínica” para criar seu espaço. No campo “Nome da clínica”, use seu nome profissional. Você não precisa de um código de convite.',
  ],
  [
    'Quanto custa usar o iougurt?',
    'Por enquanto, o iougurt é gratuito para veterinários autônomos e clínicas. Você pode se cadastrar e usar o sistema sem mensalidade.',
  ],
  [
    'Posso usar o iougurt com a equipe da minha clínica?',
    'Sim. Quem administra a clínica cria o cadastro e compartilha o código com a equipe. Cada profissional escolhe “Médico Veterinário” no cadastro e informa o CRMV e o código da clínica.',
  ],
  [
    'Já sou cliente de uma clínica. Onde entro?',
    'Escolha “Portal do tutor” no menu e use os dados de acesso vinculados ao seu cadastro na clínica. Se precisar de ajuda no primeiro acesso, fale com a equipe que atende seu pet.',
  ],
  [
    'Consigo acessar pelo celular?',
    'Sim. Você pode abrir o iougurt pelo navegador do celular, sem instalar um aplicativo.',
  ],
  [
    'O que posso consultar no portal do tutor?',
    'Você pode ver os pets vinculados ao seu cadastro e consultar o histórico e os detalhes dos atendimentos disponíveis.',
  ],
]
function Logo() {
  return (
    <a href="#inicio" className="landing-logo" aria-label="iougurt, início">
      iougurt
    </a>
  )
}
function Header() {
  const [menu, setMenu] = useState('')
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu('')
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu('')
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header ref={header} className="lp-header">
      <Logo />
      <nav
        aria-label="Navegação principal"
        className={menu === 'mobile' ? 'lp-open' : ''}
        onClick={() => setMenu('')}
      >
        {links.map(([text, id]) => (
          <a key={id} href={'#' + id}>
            {text}
          </a>
        ))}
        <Link to="/portal/login">Portal do tutor</Link>
      </nav>
      <div className="lp-access">
        <button
          className="landing-login-btn"
          aria-expanded={menu === 'login'}
          onClick={() => setMenu(menu === 'login' ? '' : 'login')}
        >
          Entrar <ChevronDown size={16} />
        </button>
        {menu === 'login' && (
          <div className="lp-dropdown">
            <Link className="landing-dropdown-item" to="/login">
              <Stethoscope size={18} />
              Veterinário
            </Link>
            <Link className="landing-dropdown-item" to="/portal/login">
              <PawPrint size={18} />
              Tutor
            </Link>
          </div>
        )}
        <button
          className="lp-mobile"
          aria-label="Menu"
          aria-expanded={menu === 'mobile'}
          onClick={() => setMenu(menu === 'mobile' ? '' : 'mobile')}
        >
          {menu === 'mobile' ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
function Demo() {
  const [selected, select] = useState(0)
  const current = features[selected]
  return (
    <section id="sobre" className="lp-section lp-demo">
      <div>
        <h2>
          Sua rotina <em>em um só lugar.</em>
        </h2>
        {features.map(({ icon: Icon, label, description }, i) => (
          <button
            key={label}
            aria-pressed={i === selected}
            onClick={() => select(i)}
          >
            <Icon />
            <span>
              {label}
              {i === selected && <small>{description}</small>}
            </span>
            <ArrowRight size={19} />
          </button>
        ))}
      </div>
      <div className="lp-sample" aria-live="polite">
        <div>
          <small>Exemplo ilustrativo</small>
          <h3>{current.title}</h3>
          {current.rows.map(([a, b, c], i) => (
            <div className="lp-row" key={a}>
              {i === 1 && selected !== 1 ? <Dog /> : <Cat />}
              <span>{a}</span>
              <strong>{b}</strong>
              <small>{c}</small>
            </div>
          ))}
        </div>
        {selected === 2 && (
          <Link to="/portal/login">
            Acessar o portal <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </section>
  )
}
function Register() {
  return (
    <Link className="lp-primary" to="/register">
      Começar grátis <ArrowRight size={20} />
    </Link>
  )
}
export function LandingPage() {
  return (
    <div id="inicio" className="landing-page">
      <Header />
      <main>
        <section className="lp-hero">
          <div className="lp-copy">
            <span className="lp-kicker">
              <PawPrint size={19} /> CRM para veterinários autônomos
            </span>
            <h1>
              Menos papelada.
              <br />
              Mais tempo
              <br />
              <em>para cuidar.</em>
            </h1>
            <p>
              Organize sua agenda, consulte prontuários e acompanhe cada tutor e
              seu pet. Funciona também para equipes de clínicas.
            </p>
            <div className="lp-actions">
              <Register />
              <a href="#sobre">
                Ver recursos <ChevronDown size={16} />
              </a>
            </div>
          </div>
          <div
            className="lp-art"
            dangerouslySetInnerHTML={{ __html: consultation }}
          />
        </section>
        <Demo />
        <section id="duvidas" className="lp-section lp-questions">
          <h2>
            Dúvidas <em>frequentes.</em>
          </h2>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section className="lp-end">
          <PawPrint size={42} />
          <h2>Mais tempo para cada pet.</h2>
          <Register />
        </section>
      </main>
      <footer>
        <Logo />
        <Link to="/login">Área do veterinário</Link>
        <Link to="/portal/login">Portal do tutor</Link>
      </footer>
    </div>
  )
}
