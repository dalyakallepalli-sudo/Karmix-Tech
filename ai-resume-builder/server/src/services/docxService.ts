import { AlignmentType, Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import { TemplateName, TEMPLATE_STYLES } from "../config/templateStyles";

interface ResumeContent {
  personalInfo?: { fullName?: string; email?: string; phone?: string; address?: string };
  summary?: string;
  experience?: Array<{ company: string; role: string; startDate?: string; endDate?: string; bullets: string[] }>;
  projects?: Array<{ name: string; bullets: string[] }>;
  skills?: string[];
  education?: Array<{ institution: string; degree: string; startDate?: string; endDate?: string }>;
  certificates?: Array<{ name: string; issuer?: string; date?: string }>;
  languages?: string[];
  achievements?: string[];
}

/**
 * Renders a resume JSON structure into a DOCX. Layout varies by template:
 * centered vs. left-aligned header, accent-colored section headings, and
 * a serif vs. sans-serif font family to match the PDF renderer's styling.
 */
export const renderResumeDOCX = async (content: ResumeContent, template: TemplateName = "modern"): Promise<Buffer> => {
  const style = TEMPLATE_STYLES[template];
  const fontFamily = style.bodyFont === "times" ? "Times New Roman" : "Calibri";
  const headerAlign = style.headerStyle === "centered" ? AlignmentType.CENTER : AlignmentType.LEFT;

  const children: Paragraph[] = [];

  children.push(
    new Paragraph({
      alignment: headerAlign,
      children: [new TextRun({ text: content.personalInfo?.fullName || "Resume", bold: true, size: 40, font: fontFamily, color: style.accentHex })],
    })
  );

  const contactLine = [content.personalInfo?.email, content.personalInfo?.phone, content.personalInfo?.address].filter(Boolean).join("  |  ");
  if (contactLine) {
    children.push(
      new Paragraph({
        alignment: headerAlign,
        children: [new TextRun({ text: contactLine, size: 18, font: fontFamily })],
      })
    );
  }

  const heading = (text: string) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 200, after: 100 },
      children: [new TextRun({ text: text.toUpperCase(), bold: true, color: style.accentHex, font: fontFamily, size: 24 })],
    });

  const bullet = (text: string) => new Paragraph({ text, bullet: { level: 0 }, children: [new TextRun({ text, font: fontFamily })] });

  if (content.summary) {
    children.push(heading("Professional Summary"));
    children.push(new Paragraph({ children: [new TextRun({ text: content.summary, font: fontFamily })] }));
  }

  if (content.experience?.length) {
    children.push(heading("Experience"));
    for (const exp of content.experience) {
      children.push(new Paragraph({ children: [new TextRun({ text: `${exp.role} — ${exp.company}`, bold: true, font: fontFamily })] }));
      children.push(
        new Paragraph({ children: [new TextRun({ text: `${exp.startDate || ""} - ${exp.endDate || "Present"}`, italics: true, size: 18, font: fontFamily })] })
      );
      for (const b of exp.bullets || []) children.push(bullet(b));
    }
  }

  if (content.projects?.length) {
    children.push(heading("Projects"));
    for (const p of content.projects) {
      children.push(new Paragraph({ children: [new TextRun({ text: p.name, bold: true, font: fontFamily })] }));
      for (const b of p.bullets || []) children.push(bullet(b));
    }
  }

  if (content.skills?.length) {
    children.push(heading("Skills"));
    children.push(new Paragraph({ children: [new TextRun({ text: content.skills.join(", "), font: fontFamily })] }));
  }

  if (content.achievements?.length) {
    children.push(heading("Achievements"));
    content.achievements.forEach((a) => children.push(bullet(a)));
  }

  if (content.education?.length) {
    children.push(heading("Education"));
    for (const ed of content.education) {
      children.push(new Paragraph({ children: [new TextRun({ text: `${ed.degree} — ${ed.institution}`, bold: true, font: fontFamily })] }));
      children.push(new Paragraph({ children: [new TextRun({ text: `${ed.startDate || ""} - ${ed.endDate || ""}`, font: fontFamily, size: 18 })] }));
    }
  }

  if (content.certificates?.length) {
    children.push(heading("Certificates"));
    content.certificates.forEach((c) =>
      children.push(new Paragraph({ children: [new TextRun({ text: `${c.name}${c.issuer ? " — " + c.issuer : ""}${c.date ? " (" + c.date + ")" : ""}`, font: fontFamily })] }))
    );
  }

  if (content.languages?.length) {
    children.push(heading("Languages"));
    children.push(new Paragraph({ children: [new TextRun({ text: content.languages.join(", "), font: fontFamily })] }));
  }

  const doc = new Document({ sections: [{ children }] });
  return Packer.toBuffer(doc);
};
