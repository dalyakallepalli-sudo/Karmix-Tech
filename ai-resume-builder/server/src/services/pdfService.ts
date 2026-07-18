import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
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

const PAGE_W = 612;
const PAGE_H = 792;

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > maxChars) {
      lines.push(current.trim());
      current = word;
    } else {
      current += " " + word;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines;
}

/**
 * Renders a resume JSON structure into a PDF whose visual layout varies by
 * template (header style, accent color, section header treatment, divider
 * usage) as defined in TEMPLATE_STYLES.
 */
export const renderResumePDF = async (
  content: ResumeContent,
  template: TemplateName = "modern"
): Promise<Uint8Array> => {
  const style = TEMPLATE_STYLES[template];
  const doc = await PDFDocument.create();

  const helvetica = await doc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const times = await doc.embedFont(StandardFonts.TimesRoman);
  const timesBold = await doc.embedFont(StandardFonts.TimesRomanBold);

  const bodyFont = style.bodyFont === "times" ? times : helvetica;
  const boldFont = style.nameFont === "times-bold" ? timesBold : helveticaBold;
  const accent = rgb(...style.accentRGB);
  const dark = rgb(0.12, 0.14, 0.18);
  const gray = rgb(0.45, 0.47, 0.52);

  const margin = 50;
  const sidebarWidth = style.headerStyle === "sidebar" ? 190 : 0;
  const contentX = margin + sidebarWidth;
  const contentWidth = PAGE_W - contentX - margin;
  const lineHeight = 14;

  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - margin;

  const paintSidebar = (p: PDFPage) => {
    if (style.headerStyle !== "sidebar") return;
    p.drawRectangle({ x: 0, y: 0, width: sidebarWidth + margin / 2, height: PAGE_H, color: accent });
  };
  paintSidebar(page);

  const newPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H]);
    paintSidebar(page);
    y = PAGE_H - margin;
  };

  const ensureSpace = (needed: number) => {
    if (y - needed < margin) newPage();
  };

  const write = (
    text: string,
    opts: { x?: number; size?: number; font?: PDFFont; color?: ReturnType<typeof rgb> } = {}
  ) => {
    const { x = contentX, size = 10, font = bodyFont, color = dark } = opts;
    ensureSpace(lineHeight);
    page.drawText(text, { x, y, size, font, color });
    y -= lineHeight;
  };

  const writeWrapped = (text: string, opts: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; maxChars?: number } = {}) => {
    const maxChars = opts.maxChars || Math.floor(contentWidth / 4.6);
    wrapText(text, maxChars).forEach((line) => write(line, opts));
  };

  const sectionHeader = (title: string) => {
    ensureSpace(24);
    const label = title.toUpperCase();
    if (style.sectionHeaderStyle === "colorBlock") {
      page.drawRectangle({ x: contentX, y: y - 3, width: contentWidth, height: 16, color: accent });
      page.drawText(label, { x: contentX + 6, y: y, size: 10, font: boldFont, color: rgb(1, 1, 1) });
      y -= 22;
    } else {
      page.drawText(label, { x: contentX, y, size: 11, font: boldFont, color: accent });
      y -= 14;
      if (style.dividerLines) {
        page.drawLine({ start: { x: contentX, y: y + 4 }, end: { x: contentX + contentWidth, y: y + 4 }, thickness: 0.75, color: gray });
        y -= 6;
      }
    }
  };

  // ---------- Header ----------
  const name = content.personalInfo?.fullName || "Resume";
  const contactParts = [content.personalInfo?.email, content.personalInfo?.phone, content.personalInfo?.address].filter(Boolean) as string[];

  if (style.headerStyle === "banner") {
    page.drawRectangle({ x: 0, y: PAGE_H - 90, width: PAGE_W, height: 90, color: accent });
    page.drawText(name, { x: margin, y: PAGE_H - 50, size: 22, font: boldFont, color: rgb(1, 1, 1) });
    page.drawText(contactParts.join("   |   "), { x: margin, y: PAGE_H - 72, size: 9, font: bodyFont, color: rgb(0.9, 0.92, 0.98) });
    y = PAGE_H - 110;
  } else if (style.headerStyle === "centered") {
    const nameSize = 20;
    const nameWidth = boldFont.widthOfTextAtSize(name, nameSize);
    page.drawText(name, { x: (PAGE_W - nameWidth) / 2, y, size: nameSize, font: boldFont, color: dark });
    y -= 22;
    const contactLine = contactParts.join("   |   ");
    const contactWidth = bodyFont.widthOfTextAtSize(contactLine, 9);
    page.drawText(contactLine, { x: (PAGE_W - contactWidth) / 2, y, size: 9, font: bodyFont, color: gray });
    y -= 10;
    if (style.dividerLines) {
      page.drawLine({ start: { x: margin, y }, end: { x: PAGE_W - margin, y }, thickness: 1, color: accent });
      y -= 16;
    }
  } else if (style.headerStyle === "sidebar") {
    write(name, { size: 20, font: boldFont, color: dark });
    y -= 4;
    let sy = PAGE_H - margin;
    const sidebarText = (t: string, size = 8.5, bold = false) => {
      page.drawText(t, { x: 14, y: sy, size, font: bold ? helveticaBold : helvetica, color: rgb(1, 1, 1) });
      sy -= size + 6;
    };
    sidebarText("CONTACT", 9, true);
    contactParts.forEach((c) => wrapText(c, 24).forEach((l) => sidebarText(l)));
    if (content.skills?.length) {
      sy -= 8;
      sidebarText("SKILLS", 9, true);
      content.skills.forEach((s) => sidebarText(s));
    }
    if (content.languages?.length) {
      sy -= 8;
      sidebarText("LANGUAGES", 9, true);
      content.languages.forEach((l) => sidebarText(l));
    }
  } else {
    write(name, { size: 20, font: boldFont, color: style.sectionHeaderStyle === "colorBlock" ? accent : dark });
    write(contactParts.join("   |   "), { size: 9, color: gray });
    y -= 4;
  }

  if (content.summary) {
    sectionHeader("Professional Summary");
    writeWrapped(content.summary);
    y -= 6;
  }

  if (content.experience?.length) {
    sectionHeader("Experience");
    for (const exp of content.experience) {
      write(`${exp.role} — ${exp.company}`, { font: boldFont });
      write(`${exp.startDate || ""} - ${exp.endDate || "Present"}`, { size: 8, color: gray });
      for (const b of exp.bullets || []) writeWrapped(`•  ${b}`);
      y -= 4;
    }
  }

  if (content.projects?.length) {
    sectionHeader("Projects");
    for (const p of content.projects) {
      write(p.name, { font: boldFont });
      for (const b of p.bullets || []) writeWrapped(`•  ${b}`);
      y -= 4;
    }
  }

  if (content.skills?.length && style.headerStyle !== "sidebar") {
    sectionHeader("Skills");
    writeWrapped(content.skills.join("  •  "));
    y -= 6;
  }

  if (content.achievements?.length) {
    sectionHeader("Achievements");
    content.achievements.forEach((a) => writeWrapped(`•  ${a}`));
    y -= 6;
  }

  if (content.education?.length) {
    sectionHeader("Education");
    for (const ed of content.education) {
      write(`${ed.degree} — ${ed.institution}`, { font: boldFont });
      write(`${ed.startDate || ""} - ${ed.endDate || ""}`, { size: 8, color: gray });
    }
  }

  if (content.certificates?.length) {
    sectionHeader("Certificates");
    content.certificates.forEach((c) => write(`${c.name}${c.issuer ? " — " + c.issuer : ""}${c.date ? " (" + c.date + ")" : ""}`));
  }

  if (content.languages?.length && style.headerStyle !== "sidebar") {
    sectionHeader("Languages");
    writeWrapped(content.languages.join(", "));
  }

  return doc.save();
};
