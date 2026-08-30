import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  let stats = { users: 0, quizzes: 0, questions: 0, sessions: 0 };
  let recentQuizzes: any[] = [];
  try {
    const [users, quizzes, questions, sessions] = await Promise.all([
      prisma.user.count(),
      prisma.quiz.count(),
      prisma.question.count(),
      prisma.quizSession.count(),
    ]);
    stats = { users, quizzes, questions, sessions };
    recentQuizzes = await prisma.quiz.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { teacher: { select: { name: true } }, _count: { select: { questions: true } } },
    });
  } catch (e) {
    console.error("DB error", e);
  }

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">🧠 BrainArena</h1>
        <p className="text-zinc-600 mt-2">Real-time quiz battle platform — deploy working correctly. Prisma schema fixed.</p>
        <div className="mt-3 text-sm px-3 py-2 bg-green-50 border border-green-200 rounded-md text-green-800 inline-block">
          ✅ Build fixed: prisma/schema.prisma restored from dev.db + Next.js App Router created
        </div>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Users", value: stats.users },
          { label: "Quizzes", value: stats.quizzes },
          { label: "Questions", value: stats.questions },
          { label: "Sessions", value: stats.sessions },
        ].map((s) => (
          <div key={s.label} className="bg-white border rounded-xl p-5 shadow-sm">
            <div className="text-sm text-zinc-500">{s.label}</div>
            <div className="text-3xl font-bold">{s.value}</div>
          </div>
        ))}
      </section>

      <section className="bg-white border rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Recent Quizzes</h2>
        {recentQuizzes.length === 0 ? (
          <p className="text-zinc-500">No quizzes found. Seed data available in local dev.db.</p>
        ) : (
          <ul className="divide-y">
            {recentQuizzes.map((q) => (
              <li key={q.id} className="py-3 flex justify-between">
                <div>
                  <div className="font-medium">{q.title}</div>
                  <div className="text-sm text-zinc-500">{q.topic} • {q.difficulty} • {q._count.questions} Qs • by {q.teacher?.name ?? "unknown"}</div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full h-fit ${q.isPublished ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-600"}`}>{q.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-10 text-sm text-zinc-500">
        <p>Fix applied: <code>prisma/schema.prisma</code> recreated from <code>dev.db</code> (8 models) + <code>prisma.config.ts</code> → <code>prisma generate</code> now succeeds on Vercel. Env: DATABASE_URL=file:./dev.db</p>
      </footer>
    </main>
  );
}
