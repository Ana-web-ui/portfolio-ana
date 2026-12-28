import alertwise from './assets/projetos/alertwise.webp'
import alertwiseCelular from './assets/projetos/alertwisemobile.webp'
import futureEnergy from './assets/projetos/futureenergy.webp'
import synthetica from './assets/projetos/syntheticasite.webp'
import syntheticaCelular from './assets/projetos/syntheticamobile.webp'

export type Projeto = {
  nome: string
  resumo: string
  descricao: string
  /** O que você fez no projeto. Enquanto não existir, a página não mostra nada no lugar. */
  minhaParte?: string
  tecnologias: string[]
  imagem: string
  /** Opcional: print da versão de celular. */
  imagemCelular?: string
  site: string
  github: string
}

// A ordem daqui é a ordem na página. Para trocar um projeto, troque o bloco dele.
export const projetos: Projeto[] = [
  {
    nome: 'AlertWise',
    resumo: 'Monitorando enchentes de forma simples e humana.',
    descricao:
      'Plataforma web que conscientiza sobre enchentes e alerta comunidades em tempo real. O foco foi acessibilidade, linguagem simples e um visual amigável para diferentes perfis de usuários.',
    minhaParte:
      'desenvolvi o front-end das duas versões, a mobile com React Native e a desktop com React.',
    tecnologias: ['React', 'TypeScript', 'Tailwind', 'React Native'],
    imagem: alertwise,
    imagemCelular: alertwiseCelular,
    site: 'https://alert-wise-git-main-ana-web-uis-projects.vercel.app/',
    github: 'https://github.com/Ana-web-ui/AlertWise',
  },
  {
    nome: 'Synthetica',
    resumo: 'Um portal futurista sobre inteligência artificial.',
    descricao:
      'Hub interativo de notícias, artigos e experiências sobre tecnologia, ética e inovação. O foco foi uma interface imersiva, com estética cyberpunk, alto contraste e animações sutis.',
    minhaParte: 'desenvolvi o aplicativo mobile com React Native e Expo.',
    tecnologias: ['React Native', 'Expo', 'React', 'TypeScript', 'Tailwind', 'API de IA'],
    imagem: synthetica,
    imagemCelular: syntheticaCelular,
    site: 'https://synthetica-kaayo.vercel.app/',
    github: 'https://github.com/yKaayo/synthetica',
  },
  {
    nome: 'Future Energy',
    resumo: 'Energia renovável explicada de forma visual.',
    descricao:
      'Landing page educativa sobre os impactos das energias não renováveis e os benefícios das renováveis. O foco foi envolver as pessoas com contrastes fortes, gráficos e uma narrativa clara.',
    minhaParte: 'fui responsável pelo banco de dados, com Oracle SQL.',
    tecnologias: ['Oracle SQL', 'HTML', 'CSS', 'JavaScript', 'Chart.js'],
    imagem: futureEnergy,
    site: 'https://green-energy-gs.vercel.app/',
    github: 'https://github.com/yKaayo/green-energy-gs',
  },
]