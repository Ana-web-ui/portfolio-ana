import { habilidades } from '../habilidades'
import './Habilidades.css'

export function Habilidades() {
  return (
    <section
      id="habilidades"
      className="habilidades"
      aria-labelledby="habilidades-titulo"
    >
      <h2 id="habilidades-titulo">Habilidades</h2>

      {habilidades.map((grupo) => (
        <div key={grupo.titulo} className="habilidades-grupo">
          <h3>{grupo.titulo}</h3>
          <ul>
            {grupo.itens.map((item) => (
              <li key={item.nome}>
                <span className="habilidades-logo" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill={item.logo.cor}>
                    <path d={item.logo.desenho} />
                  </svg>
                </span>
                <span>
                  <strong>{item.nome}</strong>
                  <span className="habilidades-onde">{item.onde}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
