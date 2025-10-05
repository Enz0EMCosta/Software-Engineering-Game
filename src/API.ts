import { shuffleArray } from './utils';

export type Question = {
  category: string;
  correct_answer: string;
  difficulty: string;
  incorrect_answers: string[];
  question: string;
  type: string;
};

export enum Difficulty {
  EASY = "easy",
  MEDIUM = "medium",
  HARD = "hard",
}

export type QuestionsState = Question & { answers: string[] };

const myQuestions: Question[] = [
  {
    category: "Engenharia de Software",
    correct_answer: "Analisar, projetar, desenvolver e manter sistemas",
    difficulty: "easy",
    incorrect_answers: [
      "Somente programar sistemas",
      "Apenas modelar banco de dados",
      "Apenas testar sistemas"
    ],
    question: "Qual é o objetivo principal da Engenharia de Software?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Modelo Cascata",
    difficulty: "easy",
    incorrect_answers: ["Modelo Espiral", "Modelo Incremental", "Scrum"],
    question: "Qual modelo de processo é caracterizado por fases sequenciais rígidas?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Scrum",
    difficulty: "medium",
    incorrect_answers: ["Kanban", "XP", "Modelo V"],
    question: "Qual metodologia ágil organiza o trabalho em sprints?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Requisitos Funcionais",
    difficulty: "medium",
    incorrect_answers: ["Requisitos Não Funcionais", "Regras de Negócio", "Casos de Teste"],
    question: "Quais requisitos descrevem o que o sistema deve fazer?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Diagrama de Classes",
    difficulty: "easy",
    incorrect_answers: ["Diagrama de Casos de Uso", "Diagrama de Sequência", "Diagrama de Estados"],
    question: "Qual diagrama UML representa a estrutura estática do sistema?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Testes de Unidade",
    difficulty: "medium",
    incorrect_answers: ["Testes de Sistema", "Testes de Integração", "Testes de Aceitação"],
    question: "Qual tipo de teste verifica partes individuais do código?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Engenharia de Requisitos",
    difficulty: "medium",
    incorrect_answers: ["Engenharia de Qualidade", "Engenharia de Software Experimental", "Gerência de Configuração"],
    question: "Qual área da Engenharia de Software trata da elicitação e documentação de requisitos?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Manutenção Corretiva",
    difficulty: "medium",
    incorrect_answers: ["Manutenção Evolutiva", "Manutenção Adaptativa", "Manutenção Preventiva"],
    question: "Quando corrigimos erros em um sistema já implantado, chamamos de:",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "Modelo Espiral",
    difficulty: "hard",
    incorrect_answers: ["Modelo Cascata", "Modelo V", "Modelo Incremental"],
    question: "Qual modelo de processo combina prototipação com análise de riscos?",
    type: "multiple",
  },
  {
    category: "Engenharia de Software",
    correct_answer: "ISO/IEC 25010",
    difficulty: "hard",
    incorrect_answers: ["ISO 9001", "ISO 12207", "CMMI"],
    question: "Qual norma define o modelo de qualidade de software mais utilizado atualmente?",
    type: "multiple",
  },
];

export const fetchQuizQuestions = async (): Promise<QuestionsState[]> => {
  return myQuestions.map((question) => ({
    ...question,
    answers: shuffleArray([...question.incorrect_answers, question.correct_answer]),
  }));
};
