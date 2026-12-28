import { projetos, type Projeto } from '../projetos'
import './Projetos.css'

export function Projetos() {
  return (
    <section id="projetos" className="projetos" aria-labelledby="projetos-titulo">
      <h2 id="projetos-titulo">Projetos</h2>
      {projetos.map((projeto) => (
        <CartaoProjeto key={projeto.nome} projeto={projeto} />
      ))}
    </section>
  )
}

function CartaoProjeto({ projeto }: { projeto: Projeto }) {
  const { nome, imagem, imagemCelular } = projeto

  return (
    <article className="projeto">
      <div className={imagemCelular ? 'projeto-telas com-celular' : 'projeto-telas'}>
        <div className="projeto-janela">
          <div className="projeto-barra" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <img src={imagem} alt={`Tela inicial do ${nome}`} loading="lazy" />
        </div>
        {imagemCelular && (
          <img
            className="projeto-celular"
            src={imagemCelular}
            alt={`${nome} no celular`}
            loading="lazy"
          />
        )}
      </div>

      <div className="projeto-texto">
        <h3>{nome}</h3>
        <p className="projeto-resumo">{projeto.resumo}</p>
        <p>{projeto.descricao}</p>
        {projeto.minhaParte && (
          <p>
            <strong>Minha parte:</strong> {projeto.minhaParte}
          </p>
        )}
        <ul className="projeto-tecnologias" aria-label="Tecnologias">
          {projeto.tecnologias.map((tecnologia) => (
            <li key={tecnologia}>{tecnologia}</li>
          ))}
        </ul>
        <div className="projeto-links">
          <a
            className="projeto-ver"
            href={projeto.site}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver o ${nome} no ar`}
          >
            Ver no ar
          </a>
          <a
            href={projeto.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Código do ${nome} no GitHub`}
          >
            Código no GitHub
          </a>
        </div>
      </div>
    </article>
  )
}
