import { useState } from 'react'
import { contato } from '../dados'
import { Robo } from './Robo'
import './Contato.css'

export function Contato() {
  const [aviso, setAviso] = useState('')

  async function copiarEmail() {
    try {
      await navigator.clipboard.writeText(contato.email)
      setAviso('E-mail copiado!')
    } catch {
      setAviso('Não consegui copiar. Selecione o e-mail e copie.')
    }
    setTimeout(() => setAviso(''), 3000)
  }

  return (
    <section id="contato" className="contato" aria-labelledby="contato-titulo">
      <div className="contato-texto">
        <h2 id="contato-titulo">Vamos conversar?</h2>
        <p>Me escreva por e-mail ou me encontre nas redes.</p>

        <a className="contato-email" href={`mailto:${contato.email}`}>
          {contato.email}
        </a>

        <div className="contato-acoes">
          <button type="button" onClick={copiarEmail}>
            Copiar e-mail
          </button>
          <a href={contato.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={contato.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>

        <p className="contato-aviso" role="status">
          {aviso}
        </p>
      </div>

      <div className="contato-robo" aria-hidden="true">
        <Robo />
      </div>
    </section>
  )
}
