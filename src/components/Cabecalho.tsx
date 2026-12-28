import { menu } from '../dados'
import type { Clima } from '../hooks/useClima'
import './Cabecalho.css'

type CabecalhoProps = {
  clima: Clima
  onTrocarClima: () => void
}

const SOL =
  'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4'
const LUA = 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z'

export function Cabecalho({ clima, onTrocarClima }: CabecalhoProps) {
  const acao = clima === 'dia' ? 'Mudar para noite' : 'Mudar para dia'

  return (
    <header className="cabecalho">
      <a className="cabecalho-nome" href="./">
        Ana Leite
      </a>

      <nav className="cabecalho-menu" aria-label="Principal">
        {menu.map((item) => (
          <a key={item.texto} href={item.href}>
            {item.texto}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="cabecalho-clima"
        onClick={onTrocarClima}
        aria-label={acao}
        title={acao}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={clima === 'dia' ? SOL : LUA} />
        </svg>
      </button>
    </header>
  )
}
