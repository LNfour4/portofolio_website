// Ganti sesuai teknologi yang benar-benar dikuasai.
// Logo: letakkan SVG berwarna resmi di public/tech/ (mis. Simple Icons/Devicon). Pakai fill warna merek; jika logo gelap, pakai #F3F0EA agar terbaca di latar gelap.
// Tambah teknologi: copy satu objek { name, logo, color } dan tambahkan file SVG di public/tech/.
export const techStack = [
  {
    id: "frontend",
    title: "Frontend",
    items: [
      { name: "HTML5", logo: "/tech/html5.svg?v=2", color: "#E34F26" },
      { name: "Next.js", logo: "/tech/nextdotjs.svg?v=2", color: "#F3F0EA" },
      { name: "React", logo: "/tech/react.svg", color: "#61DAFB" },
      { name: "JavaScript", logo: "/tech/javascript.svg", color: "#F7DF1E" },
      { name: "Tailwind CSS", logo: "/tech/tailwindcss.svg", color: "#06B6D4" },
    ],
  },
  {
    id: "backend-database",
    title: "Backend & Database",
    items: [
      { name: "PostgreSQL", logo: "/tech/postgresql.svg", color: "#4169E1" },
      { name: "MySQL", logo: "/tech/mysql.svg?v=2", color: "#4479A1" },
      { name: "Prisma", logo: "/tech/prisma.svg?v=2", color: "#F3F0EA" },
      { name: "Supabase", logo: "/tech/supabase.svg", color: "#3FCF8E" },
    ],
  },
  {
    id: "deployment-version-control",
    title: "Deployment & Version Control",
    items: [
      { name: "Git", logo: "/tech/git.svg", color: "#F05032" },
      { name: "GitHub", logo: "/tech/github.svg?v=2", color: "#F3F0EA" },
      { name: "Vercel", logo: "/tech/vercel.svg?v=2", color: "#F3F0EA" },
    ],
  },
];
