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
    text: "Full-Stack Developer | Applied AI & Software Engineer | AutoCAD Technical Draughtsman",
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
    text: "AutoCAD technical draughtsmanship, and Environmental Science to solve real-world problems across software,",
    size: 9,
    bold: false,
    gap: 2,
  },
  {
    text: "construction technology, property technology (PropTech), HealthTech, and sustainability.",
    size: 9,
    bold: false,
    gap: 9,
  },
  { text: "TECHNICAL EXPERTISE", size: 10.5, bold: true, gap: 4 },
  { text: "Languages: Python, JavaScript, TypeScript, Go  |  Frontend: React, HTML5, CSS3", size: 9, bold: false, gap: 2 },
  { text: "Backend & Data: FastAPI, REST APIs, Pydantic, SQLAlchemy, SQLite, SQL, Prisma", size: 9, bold: false, gap: 2 },
  { text: "Applied AI: LLMs, RAG, AI Application Development, AI Agent Workflows, Gemini, Intelligent Automation", size: 9, bold: false, gap: 2 },
  { text: "CAD & Domain: AutoCAD, CAD, Technical Draughtsmanship, Data Analysis, Environmental Science, PropTech", size: 9, bold: false, gap: 9 },
  { text: "PROFESSIONAL EXPERIENCE", size: 10.5, bold: true, gap: 4 },
  { text: "Softcom Limited - Data Analyst (Jan 2024 - Nov 2025)", size: 9.5, bold: true, gap: 2 },
  { text: "- Collected, cleaned, and analysed datasets; generated business insights for decision-making.", size: 8.8, bold: false, gap: 2 },
  { text: "- Built and maintained dashboards and reports using SQL and Python; tracked KPIs with product & operations.", size: 8.8, bold: false, gap: 2 },
  { text: "- Documented data processes and communicated findings through visualisation to non-technical stakeholders.", size: 8.8, bold: false, gap: 5 },
  { text: "Olu-mercy Farms - Farm Data Analyst (Oct 2021 - Mar 2026)", size: 9.5, bold: true, gap: 2 },
  { text: "- Analysed feeding patterns, growth rates, water quality, feed conversion ratios, and sales demand.", size: 8.8, bold: false, gap: 2 },
  { text: "- Designed digital operational records, monitored biosecurity risks, and supported sustainability forecasting.", size: 8.8, bold: false, gap: 5 },
  { text: "Transquisite Consulting - Customer Service Assistant (Jun 2023 - Dec 2023)", size: 9.5, bold: true, gap: 2 },
  { text: "- Managed email & live chat inquiries, maintained CRM records, and achieved 95%+ reported satisfaction.", size: 8.8, bold: false, gap: 5 },
  { text: "Dannycare Schools - Subject Teacher (Sep 2018 - Sep 2021)", size: 9.5, bold: true, gap: 2 },
  { text: "- Delivered instruction, developed learning materials, mentored students, and supported exam preparation.", size: 8.8, bold: false, gap: 9 },
  { text: "PROFESSIONAL DEVELOPMENT & TECHNICAL TRAINING", size: 10.5, bold: true, gap: 4 },
  { text: "Learn2Earn NG - Software Engineering Training (Feb 2026 - Present)", size: 9.5, bold: true, gap: 2 },
  { text: "- Structured software engineering learning and practical technical development.", size: 8.8, bold: false, gap: 9 },
  { text: "SELECTED PROJECTS & CONCEPTS", size: 10.5, bold: true, gap: 4 },
  { text: "- FocusTellisense AI: Hybrid wellbeing & safety desktop app (Electron, React, TypeScript, SmartSpectra SDK).", size: 8.8, bold: false, gap: 2 },
  { text: "- Focus Telehealth AI: Privacy-first Android concept (Kotlin, Jetpack Compose, Gemini Nano, safety red-flags).", size: 8.8, bold: false, gap: 2 },
  { text: "- ProjiVue: PropTech construction assurance platform (Web, Cloudflare R2, geotagged evidence, RBAC, AI).", size: 8.8, bold: false, gap: 2 },
  { text: "- AutoSettle AI: Workflow automation & settlement concept with deterministic rule gates and audit logs.", size: 8.8, bold: false, gap: 2 },
  { text: "- Document Intelligence Platform: End-to-end RAG Q&A learning build (ingestion, chunking, embeddings, LLM).", size: 8.8, bold: false, gap: 9 },
  { text: "EDUCATION & CERTIFICATIONS", size: 10.5, bold: true, gap: 4 },
  { text: "- B.Sc. Environmental Science - National Open University of Nigeria (NOUN), 2020", size: 8.8, bold: false, gap: 2 },
  { text: "- Certifications: Introduction to Python | Google AI Essentials | Foundations: Data, Data, Everywhere", size: 8.8, bold: false, gap: 4 },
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
