import Quiz from "@/components/Quiz";
import { getTest, tests } from "@/data/tests";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return tests.map((t) => ({ slug: t.slug }));
}

// export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
//   const { slug } = await params;
//   const test = getTest(slug);
//   return { title: test ? `${test.title} · Evaluaciones` : "Evaluaciones" };
// }

export default async function TestPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) notFound();
  return <Quiz key={test.slug} test={test} />;
}
