export type Question = {
  id: string;
  prompt: string;
  options: string[];
  /** Índice (desde 0) de la opción correcta */
  correct: number;
  /** Texto opcional extra que se muestra en la revisión */
  feedback?: string;
};

export type Test = {
  slug: string;
  title: string;
  description?: string;
  questions: Question[];
};

/** Porcentaje mínimo para considerar el test aprobado */
export const PASS_THRESHOLD = 0.7;

export const tests: Test[] = [
  {
    slug: "data-manager",
    title: "Data Manager",
    description: "Configuración de data, instrumentos y comisiones en StrategyQuant X.",
    questions: [
      {
        id: "q1",
        prompt: "¿Para qué realizamos un clon del registro de data descargado?",
        options: [
          "Para tener un backup del registro madre.",
          "Para tener una copia solo.",
          "Para configurar la zona horaria del servidor del broker.",
        ],
        correct: 2,
      },
      {
        id: "q2",
        prompt: "¿El clon nos permite seleccionar un instrumento configurado?",
        options: [
          "Sí, nos permite seleccionar uno y debemos hacerlo.",
          "No, el clon hace la copia y fin.",
        ],
        correct: 1,
      },
      {
        id: "q3",
        prompt: "¿Podemos editar un instrumento?",
        options: [
          "Sí, se puede guardar la configuración y podemos editarla.",
          "No, debes borrarlo y crear uno nuevo si quieres editar.",
        ],
        correct: 0,
      },
      {
        id: "q4",
        prompt: "¿El pip/tick size en índices siempre es 1?",
        options: ["No.", "Sí, pero en el DAX es distinto.", "Sí."],
        correct: 2,
      },
      {
        id: "q5",
        prompt: "¿En base a qué configuramos el pip/tick step en StrategyQuant?",
        options: [
          "A la precisión.",
          "Al tamaño de contrato.",
          "Al mínimo movimiento que tiene un activo.",
        ],
        correct: 2,
      },
      {
        id: "q6",
        prompt: "¿En base a qué configuramos el pip/tick size en StrategyQuant?",
        options: [
          "Al tamaño de contrato.",
          "Al mínimo movimiento que tiene un activo.",
          "A la precisión.",
        ],
        correct: 2,
      },
      {
        id: "q7",
        prompt: "¿A qué le llama punto de valor en $ en StrategyQuant?",
        options: [
          "Al mínimo movimiento del activo.",
          "Al tamaño de contrato del activo.",
          "Es la precisión.",
        ],
        correct: 1,
      },
      {
        id: "q8",
        prompt: "¿Cuándo convertimos el punto de valor en dólares ($)?",
        options: [
          "Cuando la segunda divisa es USD, por ejemplo EURUSD.",
          "Cuando la segunda divisa es distinta a USD, por ejemplo AUDCAD, GBPJPY…",
          "Por ejemplo el DAX, que es DEUIDXEUR en SQX.",
        ],
        correct: 1,
      },
      {
        id: "q9",
        prompt: "Ejemplo: GBPJPY tiene precisión 3. ¿Cuál es el pip/tick size?",
        options: ["Es 0,1.", "Es 0,001.", "Es 0,01."],
        correct: 2,
      },
      {
        id: "q10",
        prompt:
          "¿Tenemos que multiplicar ×2 la comisión en ‘size based’ y convertirla a USD?",
        options: [
          "Sí, ambas: ×2 y cambiar a USD en caso de ser necesario.",
          "Sí, pero no convertirla nunca a USD.",
          "No es necesario realizar nada.",
        ],
        correct: 0,
      },
    ],
  },
];

export function getTest(slug: string) {
  return tests.find((t) => t.slug === slug);
}
