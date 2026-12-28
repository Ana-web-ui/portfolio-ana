import { cursos, qualificacoes } from '../certificados'
import './Certificados.css'

export function Certificados() {
  return (
    <section
      id="certificados"
      className="certificados"
      aria-labelledby="certificados-titulo"
    >
      <h2 id="certificados-titulo">Certificados</h2>

      <h3>Qualificação profissional na FIAP</h3>
      <ul className="certificados-selos">
        {qualificacoes.map((item) => (
          <li key={item.nome}>
            <Selo tipo={item.selo} />
            <div>
              <strong>{item.nome}</strong>
              <span>{item.data}</span>
            </div>
          </li>
        ))}
      </ul>

      <h3>Nano Courses da FIAP</h3>
      <ul className="certificados-cursos">
        {cursos.map((curso) => (
          <li key={curso.nome}>
            <strong>{curso.nome}</strong>
            <span>
              {curso.horas} horas, {curso.ano}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Selo({ tipo }: { tipo: string }) {
  return (
    <svg
      className={`selo selo-${tipo.toLowerCase()}`}
      viewBox="-12 -12 144 164"
      role="img"
      aria-label={`Selo ${tipo}`}
    >
      <path className="selo-fita" d="M38 88 26 146l20-10 14 12 6-52zM82 88l12 58-20-10-14 12-6-52z" />
      <path
        className="selo-borda"
        d="M60.0 4.0A12.3 12.3 0 0 1 83.4 9.3A12.3 12.3 0 0 1 102.2 24.3A12.3 12.3 0 0 1 112.6 46.0A12.3 12.3 0 0 1 112.6 70.0A12.3 12.3 0 0 1 102.2 91.7A12.3 12.3 0 0 1 83.4 106.7A12.3 12.3 0 0 1 60.0 112.0A12.3 12.3 0 0 1 36.6 106.7A12.3 12.3 0 0 1 17.8 91.7A12.3 12.3 0 0 1 7.4 70.0A12.3 12.3 0 0 1 7.4 46.0A12.3 12.3 0 0 1 17.8 24.3A12.3 12.3 0 0 1 36.6 9.3A12.3 12.3 0 0 1 60.0 4.0z"
      />
      <circle className="selo-centro" cx="60" cy="58" r="39" />
      <text x="60" y="65" textAnchor="middle">
        {tipo}
      </text>
    </svg>
  )
}
