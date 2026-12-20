# Evaluaciones

Tests de práctica con calificación y retroalimentación. Next.js (App Router) + TypeScript, sin dependencias extra.

## Uso local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Deploy en Vercel

Sube el repo a GitHub e impórtalo en Vercel. No requiere configuración.

## Agregar un test

Edita `data/tests.ts` y agrega un objeto al arreglo `tests`:

```ts
{
  slug: "mi-test",            // URL: /tests/mi-test
  title: "Mi test",
  description: "Opcional",
  questions: [
    {
      id: "q1",
      prompt: "¿Pregunta?",
      options: ["Opción a", "Opción b", "Opción c"],
      correct: 1,              // índice desde 0 → "Opción b"
      feedback: "Explicación opcional",
    },
  ],
}
```

Aparece automáticamente en el panel izquierdo. El mínimo para aprobar se cambia en `PASS_THRESHOLD` (por defecto 70%).
El último resultado de cada test se guarda en el navegador (localStorage).
