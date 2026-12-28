import { logos, type Logo } from './logos'

type Habilidade = {
  nome: string
  /** Onde você usou. Mostra experiência de verdade, no lugar de uma porcentagem. */
  onde: string
  logo: Logo
}

type Grupo = {
  titulo: string
  itens: Habilidade[]
}

// Para tirar uma tecnologia, apague a linha dela. Para incluir, copie uma linha e troque os dados.
export const habilidades: Grupo[] = [
  {
    titulo: 'Front-end e mobile',
    itens: [
      { nome: 'React', onde: 'AlertWise e este site', logo: logos.react },
      { nome: 'TypeScript', onde: 'Este site', logo: logos.typescript },
      { nome: 'React Native', onde: 'AlertWise e Synthetica', logo: logos.react },
      { nome: 'Expo', onde: 'Synthetica', logo: logos.expo },
      { nome: 'JavaScript', onde: 'Projetos acadêmicos', logo: logos.javascript },
      { nome: 'Tailwind', onde: 'TV1', logo: logos.tailwind },
      { nome: 'HTML', onde: 'Este site', logo: logos.html },
      { nome: 'CSS', onde: 'Este site', logo: logos.css },
    ],
  },
  {
    titulo: 'Back-end e dados',
    itens: [
      { nome: 'PHP', onde: 'TV1', logo: logos.php },
      { nome: 'Laravel', onde: 'TV1', logo: logos.laravel },
      { nome: 'Oracle SQL', onde: 'Future Energy', logo: logos.bancoDeDados },
    ],
  },
  {
    titulo: 'Automação e design',
    itens: [
      { nome: 'n8n', onde: 'Automações com IA na TV1', logo: logos.n8n },
      { nome: 'Figma', onde: 'TV1', logo: logos.figma },
      { nome: 'GitHub', onde: 'Código e publicação deste site', logo: logos.github },
    ],
  },
]
