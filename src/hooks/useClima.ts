import { useEffect, useState } from 'react'

export type Clima = 'dia' | 'noite'

const CHAVE = 'clima'

function climaInicial(): Clima {
  try {
    return localStorage.getItem(CHAVE) === 'noite' ? 'noite' : 'dia'
  } catch {
    return 'dia'
  }
}

/** Guarda o clima escolhido e aplica em <html data-clima="...">, que o CSS usa para trocar as cores. */
export function useClima() {
  const [clima, setClima] = useState<Clima>(climaInicial)

  useEffect(() => {
    document.documentElement.dataset.clima = clima
    try {
      localStorage.setItem(CHAVE, clima)
    } catch {
      // Sem acesso ao armazenamento, a troca vale só até fechar a página.
    }
  }, [clima])

  const trocarClima = () =>
    setClima((atual) => (atual === 'dia' ? 'noite' : 'dia'))

  return { clima, trocarClima }
}
