import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses & Programs — Leap Skills" },
      { name: "description", content: "Explore career-focused courses in web development, data science, UI/UX, and more — all built around real projects." },
      { property: "og:title", content: "Courses — Leap Skills" },
      { property: "og:description", content: "Practical, project-based programs that get you hired." },
    ],
  }),
  component: CoursesPage,
});

const courses = [
  { emoji: "💻", badge: "Web Development", title: "Full-Stack Web Development", body: "Learn HTML, CSS, JavaScript, React, and Node.js through 15 hands-on projects. Build production-ready applications from day one.", tags: ["📚 15 Projects", "⏱ 12 Weeks", "🟢 Beginner"] },
  { emoji: "📊", badge: "Data Science", title: "Data Science & Analytics", body: "Master Python, Pandas, SQL, and visualization tools. Work on real datasets and build an analytics portfolio employers want.", tags: ["📚 12 Projects", "⏱ 10 Weeks", "🟡 Intermediate"] },
  { emoji: "🎨", badge: "UI/UX Design", title: "UI/UX Design Mastery", body: "Learn Figma, design systems, and user research. Design 8 complete products with user testing and iteration cycles.", tags: ["📚 8 Projects", "⏱ 8 Weeks", "🟢 Beginner"] },
  { emoji: "📱", badge: "Mobile", title: "Mobile App Development", body: "Build native and cross-platform apps with React Native. Ship real apps to the App Store and Play Store.", tags: ["📚 10 Projects", "⏱ 10 Weeks", "🟡 Intermediate"] },
  { emoji: "🤖", badge: "AI & ML", title: "AI & Machine Learning", body: "From foundations to deploying ML models. Work on real-world prediction, NLP, and computer vision projects.", tags: ["📚 9 Projects", "⏱ 12 Weeks", "🔴 Advanced"] },
  { emoji: "📣", badge: "Marketing", title: "Digital Marketing & Growth", body: "SEO, paid ads, content, and analytics. Run real campaigns and learn growth strategy from operators.", tags: ["📚 8 Projects", "⏱ 8 Weeks", "🟢 Beginner"] },
];

function CoursesPage() {
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="section-label">Learn Skills</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold tracking-tight">
            Our <span className="gradient-text">Courses &amp; Programs</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Practical, career-focused learning paths built for real-world success.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.title} className="surface-card flex flex-col">
              <div className="flex h-[150px] items-center justify-center bg-gradient-to-br from-bg3 to-card2 text-5xl">
                {c.emoji}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <span className="inline-block w-fit rounded bg-accent-soft px-2.5 py-0.5 font-display text-[0.7rem] font-semibold text-accent2">
                  {c.badge}
                </span>
                <h3 className="font-display text-[0.97rem] font-semibold">{c.title}</h3>
                <p className="text-[0.84rem] leading-relaxed text-muted-foreground">{c.body}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-3 text-[0.72rem] text-text3">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded border border-border bg-bg3 px-2 py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
