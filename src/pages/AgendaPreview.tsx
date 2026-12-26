import { useState } from 'react'
import {
  CalendarDays,
  ChevronDown,
  MousePointerClick,
  PawPrint,
} from 'lucide-react'

const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
type Visit = [
  time: string,
  name: string,
  pet: 'cat' | 'dog' | 'kitten',
  service: string,
  owner: string,
]

const week: Visit[][] = [
  [
    ['08:30', 'Mel', 'dog', 'Consulta', 'Clara Alves'],
    ['10:00', 'Chico', 'kitten', 'Retorno', 'Bruno Reis'],
    ['14:30', 'Fifi', 'cat', 'Vacinação', 'Luísa Souza'],
  ],
  [
    ['09:00', 'Simba', 'cat', 'Consulta', 'Sofia Cruz'],
    ['11:30', 'Thor', 'dog', 'Retorno', 'Hugo Dias'],
    ['15:00', 'Mia', 'kitten', 'Consulta', 'Clara Alves'],
  ],
  [
    ['09:00', 'Luna', 'cat', 'Consulta', 'Ana Lima'],
    ['10:30', 'Bento', 'dog', 'Vacinação', 'João Reis'],
    ['11:00', 'Nina', 'kitten', 'Retorno', 'Beatriz Costa'],
  ],
  [
    ['08:00', 'Tobias', 'dog', 'Retorno', 'Pedro Luz'],
    ['09:30', 'Amora', 'cat', 'Consulta', 'Camila Silva'],
    ['13:30', 'Pipoca', 'dog', 'Vacinação', 'Rui Oliveira'],
  ],
  [
    ['10:00', 'Tom', 'kitten', 'Consulta', 'Maria Torres'],
    ['13:00', 'Jade', 'cat', 'Vacinação', 'Gabi Nunes'],
    ['16:30', 'Téo', 'dog', 'Consulta', 'Laura Leal'],
  ],
  [
    ['09:30', 'Frida', 'dog', 'Vacinação', 'Júlia Souza'],
    ['11:00', 'Cacau', 'kitten', 'Retorno', 'Ivo Bueno'],
  ],
  [],
]

function PetAvatar({ pet }: { pet: Visit[2] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`lp-pet lp-${pet}`}
      fill="#342732"
    >
      {pet === 'dog' ? (
        <>
          <path d="M10 27C9 8 39 8 38 27Q41 40 24 40T10 27" fill="#ffcb85" />
          <path
            d="M18 14C8 9 0 31 9 32Q14 33 18 14M30 14C40 9 48 31 39 32Q34 33 30 14"
            fill="#ad612e"
          />
          <ellipse cx="24" cy="32" rx="9" ry="7" fill="white" />
          <path d="M21 34v2a3 3 0 0 0 6 0v-2" fill="#fb7b94" />
        </>
      ) : (
        <>
          <path
            d="M9 21L10 11Q10 6 14 9L20 14Q24 13 28 14L34 9Q38 6 38 11L39 21Q46 39 24 39T9 21"
            fill={pet === 'cat' ? '#fff' : '#736074'}
          />
          <path d="M12 18L13 12L17 15M36 18L35 12L31 15" fill="#f391a6" />
          {pet === 'cat' ? (
            <path
              d="M18 15Q24 12 30 15L29 19L26 16L24 21L22 16L19 19"
              fill="#edaa76"
            />
          ) : (
            <path
              d="M11 32Q12 26 18 27Q23 29 24 18Q25 29 30 27Q36 26 37 32C36 42 12 42 11 32"
              fill="white"
            />
          )}
        </>
      )}
      <g fill={pet === 'kitten' ? 'white' : '#342732'}>
        <ellipse cx="17" cy="25" rx="1.9" ry="2.4" />
        <ellipse cx="31" cy="25" rx="1.9" ry="2.4" />
      </g>
      <path d="M21 29Q24 27 27 29Q24 34 21 29" />
      <path
        d="M19 32Q21 35 24 31Q27 35 29 32"
        fill="none"
        stroke="#342732"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Peek() {
  return (
    <svg
      viewBox="0 0 164 108"
      className="lp-peek"
      aria-hidden="true"
      fill="#352834"
    >
      <path d="M25 82Q17 70 26 48L27 13Q27 4 35 9L61 27Q82 21 103 27L128 9Q136 4 136 14L138 48Q147 70 139 82Z" />
      <path fill="#f5a9c8" d="M35 41V19L52 31ZM112 31L128 19V41Z" />
      <path
        fill="white"
        d="M51 82Q47 67 65 65Q77 64 82 48Q87 64 99 65Q117 67 113 82Z"
      />
      <g className="lp-eyes">
        <g fill="white">
          <ellipse cx="56" cy="52" rx="8" ry="10" />
          <ellipse cx="108" cy="52" rx="8" ry="10" />
        </g>
        <circle cx="54" cy="55" r="5.2" />
        <circle cx="106" cy="55" r="5.2" />
      </g>
      <path fill="#ec6fa5" d="M76 63Q82 59 88 63Q82 73 76 63" />
      <g fill="none" stroke="#352834" strokeWidth="2.7" strokeLinecap="round">
        <path d="M73 70Q77 75 82 68Q87 75 91 70M28 63L7 57M26 71L5 73M136 63L157 57M138 71L159 73" />
        <path
          fill="white"
          d="M26 85C26 64 60 64 60 85C60 109 26 109 26 85ZM104 85C104 64 138 64 138 85C138 109 104 109 104 85Z"
        />
        <path d="M38 100V91M48 100V91M116 100V91M126 100V91" />
      </g>
    </svg>
  )
}

export function AgendaPreview() {
  const [day, setDay] = useState(2)
  const [opened, setOpened] = useState<number | null>(null)

  return (
    <section
      className="lp-agenda"
      aria-label="Demonstração interativa da agenda"
    >
      <svg
        className="lp-backdrop"
        viewBox="0 0 620 530"
        fill="none"
        aria-hidden="true"
      >
        <path
          fill="#ffedf5"
          d="M28 235C49 76 205 42 337 42C491 42 620 121 607 277C601 395 476 522 281 519C122 517 3 431 28 235Z"
        />
        <g stroke="#ec6fa5" strokeWidth="5" strokeLinecap="round">
          <path d="M66 122L41 108M80 103L65 78M56 145L32 144" />
          <path
            className="lp-flourish"
            d="M549 388C617 372 606 437 580 421C559 408 600 373 616 395"
            strokeWidth="3"
          />
        </g>
        <path
          fill="#f48fb1"
          d="M559 156Q560 178 579 179Q560 181 559 202Q557 181 539 179Q557 178 559 156ZM49 349Q51 364 64 366Q51 367 49 384Q47 367 34 366Q47 364 49 349Z"
        />
      </svg>
      <div className="lp-planner">
        <Peek />
        <div className="lp-month">
          <CalendarDays aria-hidden="true" />
          Agenda <span>Setembro</span>
        </div>
        <div className="lp-days" role="group" aria-label="Dias de setembro">
          {days.map((name, i) => (
            <button
              key={name}
              aria-label={`${name}, ${16 + i} de setembro`}
              aria-pressed={day === i}
              onClick={() => {
                setDay(i)
                setOpened(null)
              }}
            >
              {name}
              <strong>{16 + i}</strong>
            </button>
          ))}
        </div>
        <div className="lp-visits" aria-live="polite">
          {week[day].map(([time, name, pet, service, owner], i) => (
            <button
              key={name}
              aria-expanded={opened === i}
              onClick={() => setOpened(opened === i ? null : i)}
            >
              <time>{time}</time>
              <PetAvatar pet={pet} />
              <span>
                <strong>{name}</strong>
                {service}
              </span>
              <ChevronDown size={18} aria-hidden="true" />
              {opened === i && (
                <small>
                  {pet === 'dog' ? 'Canino' : 'Felino'} · com {owner}
                </small>
              )}
            </button>
          ))}
          {!week[day].length && (
            <p>
              <PawPrint aria-hidden="true" /> Domingo livre!
              <br />
              Nenhum atendimento agendado.
            </p>
          )}
        </div>
        <div className="lp-caption">
          <MousePointerClick size={16} aria-hidden="true" /> Agenda de exemplo ·
          Explore os dias
        </div>
      </div>
    </section>
  )
}
