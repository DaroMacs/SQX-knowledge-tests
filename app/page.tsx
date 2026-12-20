import Link from "next/link";
import { tests } from "@/data/tests";

export default function Home() {
  const first = tests[0];
  return (
    <section className="intro">
      <p className="eyebrow">Práctica</p>
      <h1>Elige un test para comenzar</h1>
      <p className="lede">
        Responde todas las preguntas y envía el test para ver tu calificación junto con la
        respuesta correcta de cada pregunta.
      </p>
      {first && (
        <Link href={`/tests/${first.slug}`} className="btn btn-primary">
          Empezar con {first.title}
        </Link>
      )}
    </section>
  );
}
