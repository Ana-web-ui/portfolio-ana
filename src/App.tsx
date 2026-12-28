import { Abertura } from './components/Abertura'
import { Cabecalho } from './components/Cabecalho'
import { Contato } from './components/Contato'
import { Projetos } from './components/Projetos'
import { useClima } from './hooks/useClima'

export default function App() {
  const { clima, trocarClima } = useClima()

  return (
    <div className="pagina">
      <Cabecalho clima={clima} onTrocarClima={trocarClima} />
      <Abertura />
      <Projetos />
      <Contato />
    </div>
  )
}