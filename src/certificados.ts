// Aqui entram só os textos. As imagens dos certificados ficam de fora
// porque algumas mostram RG e data de nascimento.

type Qualificacao = {
  nome: string
  selo: 'Bronze' | 'Prata' | 'Ouro'
  data: string
}

type Curso = {
  nome: string
  horas: number
  ano: number
}

export const qualificacoes: Qualificacao[] = [
  { nome: 'Análise de Sistemas e Prototipação Web', selo: 'Ouro', data: 'Junho de 2026' },
  { nome: 'Desenvolvimento Mobile Híbrido', selo: 'Ouro', data: 'Junho de 2025' },
  { nome: 'Front-End Developer', selo: 'Prata', data: 'Dezembro de 2024' },
  { nome: 'User Experience e User Interface', selo: 'Bronze', data: 'Julho de 2024' },
]

export const cursos: Curso[] = [
  { nome: 'Engenharia de Software', horas: 100, ano: 2025 },
  { nome: 'Banco de Dados Oracle', horas: 60, ano: 2025 },
  { nome: 'Python', horas: 80, ano: 2024 },
  { nome: 'Java Fundamentos', horas: 60, ano: 2024 },
]