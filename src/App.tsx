import { Abertura } from './components/Abertura'
import { Cabecalho } from './components/Cabecalho'
import { Certificados } from './components/Certificados'
import { Contato } from './components/Contato'
import { Habilidades } from './components/Habilidades'
import { Projetos } from './components/Projetos'
import { useClima } from './hooks/useClima'

export default function App() {
  const { clima, trocarClima } = useClima()

  return (
    <div className="pagina">
      <Cabecalho clima={clima} onTrocarClima={trocarClima} />
      <Abertura />
      <Habilidades />
      <Projetos />
      <Certificados />
      <Contato />
    </div>
  )
}
