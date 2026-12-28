import foto from '../assets/anaCarolina.webp'
import { apresentacao, links, paleta } from '../dados'
import { Robo } from './Robo'
import './Abertura.css'

export function Abertura() {
  return (
    <main className="abertura">
      {/* A frase aparece dividida na tela; aqui ela fica inteira para leitores de tela e buscadores. */}
      <h1 className="so-leitor">
        Metade código, metade design, e um robô fazendo o resto.
      </h1>

      <div className="abertura-palco">
        <div className="abertura-codigo" aria-hidden="true">
          <p className="abertura-codigo-titulo">Metade código,</p>
          <pre>
            <span className="rosa">const</span> ana = {'{\n'}
            {'  cidade: '}
            <span className="amarelo">"São Paulo"</span>
            {',\n  stack: '}
            <span className="amarelo">"front-end"</span>
            {',\n  café: '}
            <span className="azul">true</span>
            {'\n}'}
          </pre>
        </div>

        <div className="abertura-foto">
          <img
            src={foto}
            alt="Ana Carolina sorrindo, de óculos redondos e blusa clara de gola alta"
          />
        </div>

        <div className="abertura-design" aria-hidden="true">
          <p className="abertura-design-titulo">metade design,</p>
          <div className="abertura-paleta">
            {paleta.map((cor) => (
              <span key={cor} style={{ background: cor }} />
            ))}
          </div>
        </div>
      </div>

      <div className="abertura-faixa">
        <div className="abertura-robo" aria-hidden="true">
          <Robo />
          <p>e um robô fazendo o resto.</p>
        </div>

        <div className="abertura-final">
          <p>{apresentacao}</p>
          <div className="abertura-botoes">
            <a className="botao botao-cheio" href={links.projetos}>
              Ver projetos
            </a>
            <a className="botao" href={links.contato}>
              Falar comigo
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
