/**
 * Generates a clean, valid, zero-dependency PDF resume at
 * public/resume/Babatunde-Abidemi-Akinbami-Resume.pdf
 * using only verified facts from the portfolio profile.
 */
import fs from "node:fs";
import path from "node:path";

const outputDir = path.join(process.cwd(), "public", "resume");
const outputPath = path.join(outputDir, "Babatunde-Abidemi-Akinbami-Resume.pdf");

const lines = [
  { text: "BABATUNDE ABIDEMI AKINBAMI", size: 16, bold: true, gap: 6 },
  {
    text: "Full-Stack Developer | Applied AI & Software Engineer | Data Analyst",
    size: 10,
    bold: false,
    gap: 4,
  },
  {
    text: "Email: akinbamiabidemi1@gmail.com  |  LinkedIn: linkedin.com/in/akinbamitunde  |  GitHub: github.com/Tundeakinbami-dev",
    size: 9,
    bold: false,
    gap: 11,
  },
  { text: "PROFESSIONAL SUMMARY", size: 10.5, bold: true, gap: 4 },
  {
    text: "Multidisciplinary software developer and applied AI builder combining full-stack development, data analytics,",
    size: 9,
    bold: false,
    gap: 2,
  },
  {
    text: "environmental science to solve real-world problems across software, PropTech, HealthTech, and sustainability.",
    size: 9,
    bold: false,
    gap: 2,
  },
  {
    text: "Currently completing project-based software engineering training in Go, algorithms, and systems programming.",
    size: 9,
    bold: false,
    gap: 9,
  },
  { text: "TECHNICAL EXPERTISE", size: 10.5, bold: true, gap: 4 },
  { text: "Languages & UI: Python, JavaScript, TypeScript, SQL, Go (Learning) | React, Next.js, Electron, Jetpack Compose", size: 9, bold: false, gap: 2 },
  { text: "Backend & Cloud: FastAPI, REST APIs, Pydantic, SQLAlchemy, SQLite, Prisma, Firebase, Cloudflare R2", size: 9, bold: false, gap: 2 },
  { text: "Applied AI & Security: LLMs, RAG, Prompt Engineering, Gemini | Nmap, Wireshark, Suricata, OWASP ZAP", size: 9, bold: false, gap: 2 },
  { text: "Data & Domain: Data Cleaning, SQL Analysis, Python (Pandas), KPI Reporting, Dashboards, Environmental Science", size: 9, bold: false, gap: 9 },
  { text: "PROFESSIONAL EXPERIENCE", size: 10.5, bold: true, gap: 4 },
  { text: "Olu-mercy Farms - Farm Manager (Oct 2021 - Dec 2025)", size: 9.5, bold: true, gap: 2 },
  { text: "- Analysed feeding patterns, growth rates, water quality, and feed-conversion trends for cost control.", size: 8.8, bold: false, gap: 2 },
  { text: "- Maintained digital stock, sales, and operational records; supported harvest planning & biosecurity monitoring.", size: 8.8, bold: false, gap: 5 },
  { text: "Dannycare Schools - Subject Teacher (Mathematics and Physics) (Sep 2018 - Sep 2021)", size: 9.5, bold: true, gap: 2 },
  { text: "- Delivered instruction, developed learning materials, mentored learners, and supported exam preparation.", size: 8.8, bold: false, gap: 9 },
  { text: "PROFESSIONAL DEVELOPMENT & TECHNICAL TRAINING", size: 10.5, bold: true, gap: 4 },
  { text: "01 Edu / Learn2Earn NG - Software Engineering Training (2026 - Present)", size: 9.5, bold: true, gap: 2 },
  { text: "- Peer-to-peer project-based programme covering Go, algorithms, systems programming, and collaboration.", size: 8.8, bold: false, gap: 9 },
  { text: "SELECTED PROJECTS & CONCEPTS", size: 10.5, bold: true, gap: 4 },
  { text: "- FocusTellisense AI: Hybrid wellbeing & safety desktop app (Electron, React, TypeScript, SmartSpectra SDK).", size: 8.8, bold: false, gap: 2 },
  { text: "- Focus Telehealth AI: Privacy-first Android concept (Kotlin, Jetpack Compose, Gemini Nano, safety red-flags).", size: 8.8, bold: false, gap: 2 },
  { text: "- ProjiVue: PropTech construction assurance platform (Web, Cloudflare R2, geotagged evidence, RBAC, AI).", size: 8.8, bold: false, gap: 2 },
  { text: "- AutoSettle AI: Workflow automation & settlement concept with deterministic rule gates and audit logs.", size: 8.8, bold: false, gap: 9 },
  { text: "EDUCATION & CERTIFICATIONS", size: 10.5, bold: true, gap: 4 },
  { text: "- B.Sc. Environmental Science and Resource Management - NOUN (2014 - 2020)", size: 8.8, bold: false, gap: 2 },
  { text: "- Certs: Python (DataCamp) | Cisco Networking & Cyber | TedPrime Cyber | Google Data & AI | Prompt Eng", size: 8.8, bold: false, gap: 4 },
];

function escapePdfText(str) {
  return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

let y = 762;
const streamCommands = ["BT"];
for (const item of lines) {
  const font = item.bold ? "/F2" : "/F1";
  streamCommands.push(`${font} ${item.size} Tf`);
  streamCommands.push(`1 0 0 1 48 ${y} Tm`);
  streamCommands.push(`(${escapePdfText(item.text)}) Tj`);
  y -= item.size + item.gap;
}
streamCommands.push("ET");
const contentStream = streamCommands.join("\n");

const objects = [
  "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
  "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
  "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
  "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  `6 0 obj\n<< /Length ${Buffer.byteLength(contentStream, "utf8")} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj;
}
const xrefOffset = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i < offsets.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, pdf, "utf8");
console.log("Generated PDF resume at:", outputPath, "final y:", y);
