"use client";

import { useMemo, useRef, useState } from "react";
import { PASS_THRESHOLD, type Test } from "@/data/tests";
import { saveResult } from "@/components/results";

const LETTERS = "abcdefghij";

export default function Quiz({ test }: { test: Test }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const total = test.questions.length;
  const answered = Object.keys(answers).length;
  const remaining = total - answered;

  const score = useMemo(
    () => test.questions.reduce((s, q) => s + (answers[q.id] === q.correct ? 1 : 0), 0),
    [answers, test.questions]
  );
  const pct = Math.round((score / total) * 100);
  const passed = score / total >= PASS_THRESHOLD;

  function scrollTop() {
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }

  function choose(qid: string, idx: number) {
    if (submitted) return;
    setAnswers((a) => ({ ...a, [qid]: idx }));
  }

  function submit() {
    if (remaining > 0) {
      const firstMissing = test.questions.find((q) => answers[q.id] === undefined);
      if (firstMissing) {
        document
          .getElementById(firstMissing.id)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    setSubmitted(true);
    saveResult(test.slug, { score, total, date: new Date().toISOString() });
    scrollTop();
  }

  function reset() {
    setAnswers({});
    setSubmitted(false);
    setOnlyWrong(false);
    scrollTop();
  }

  const visible = submitted && onlyWrong
    ? test.questions.filter((q) => answers[q.id] !== q.correct)
    : test.questions;

  return (
    <div className="quiz" ref={topRef}>
      <header className="quiz-head">
        <p className="eyebrow">Test</p>
        <h1>{test.title}</h1>
        {test.description && <p className="lede">{test.description}</p>}
      </header>

      {submitted ? (
        <section className="result" aria-live="polite">
          <div className="result-score">
            <span className="result-num">{score}</span>
            <span className="result-total">/ {total}</span>
          </div>
          <div className="result-body">
            <p className={`verdict ${passed ? "is-pass" : "is-fail"}`}>
              {passed ? "Aprobado" : "No aprobado"} · {pct}%
            </p>
            <div className="meter" aria-hidden="true">
              <div className="meter-fill" style={{ width: `${pct}%` }} />
              <div
                className="meter-mark"
                style={{ left: `${PASS_THRESHOLD * 100}%` }}
                title={`Mínimo ${PASS_THRESHOLD * 100}%`}
              />
            </div>
            <p className="result-note">
              {score === total
                ? "Todas las respuestas son correctas."
                : `${total - score} ${total - score === 1 ? "respuesta incorrecta" : "respuestas incorrectas"}. Revisa la retroalimentación abajo.`}
            </p>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={reset}>
                Repetir test
              </button>
              {score < total && (
                <button className="btn" onClick={() => setOnlyWrong((v) => !v)}>
                  {onlyWrong ? "Ver todas" : "Ver solo incorrectas"}
                </button>
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="progress" aria-label={`${answered} de ${total} respondidas`}>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(answered / total) * 100}%` }} />
          </div>
          <span className="progress-text">
            {answered} / {total}
          </span>
        </div>
      )}

      <ol className="questions">
        {visible.map((q) => {
          const n = test.questions.indexOf(q) + 1;
          const chosen = answers[q.id];
          const isRight = chosen === q.correct;
          return (
            <li
              key={q.id}
              id={q.id}
              className={`question${submitted ? (isRight ? " is-right" : " is-wrong") : ""}`}
            >
              <div className="q-head">
                <span className="q-num">Pregunta {n}</span>
                {submitted && (
                  <span className={`q-status ${isRight ? "is-right" : "is-wrong"}`}>
                    {isRight ? "Correcta" : "Incorrecta"} · {isRight ? 1 : 0}/1
                  </span>
                )}
              </div>
              <p className="q-prompt">{q.prompt}</p>

              <fieldset className="options" disabled={submitted}>
                <legend className="sr-only">{q.prompt}</legend>
                {q.options.map((opt, i) => {
                  const selected = chosen === i;
                  let state = "";
                  if (submitted) {
                    if (i === q.correct) state = " is-correct";
                    else if (selected) state = " is-incorrect";
                  } else if (selected) state = " is-selected";
                  return (
                    <label key={i} className={`option${state}`}>
                      <input
                        type="radio"
                        name={q.id}
                        checked={selected}
                        onChange={() => choose(q.id, i)}
                      />
                      <span className="opt-letter">{LETTERS[i]}.</span>
                      <span className="opt-text">{opt}</span>
                    </label>
                  );
                })}
              </fieldset>

              {submitted && (
                <div className="feedback">
                  <p className="feedback-label">Retroalimentación</p>
                  <p>
                    La respuesta correcta es: <strong>{q.options[q.correct]}</strong>
                  </p>
                  {!isRight && chosen !== undefined && (
                    <p className="feedback-yours">Tu respuesta: {q.options[chosen]}</p>
                  )}
                  {q.feedback && <p className="feedback-extra">{q.feedback}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <footer className="quiz-foot">
          <span className="foot-hint">
            {remaining > 0
              ? `Faltan ${remaining} ${remaining === 1 ? "pregunta" : "preguntas"} por responder`
              : "Listo para enviar"}
          </span>
          <button className="btn btn-primary" onClick={submit}>
            {remaining > 0 ? "Ir a la siguiente sin responder" : "Terminar y calificar"}
          </button>
        </footer>
      )}
    </div>
  );
}
