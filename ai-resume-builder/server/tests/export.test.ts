import { renderResumePDF } from "../src/services/pdfService";
import { renderResumeDOCX } from "../src/services/docxService";
import { TemplateName, TEMPLATE_STYLES } from "../src/config/templateStyles";

const fullContent = {
  personalInfo: { fullName: "Jordan Lee", email: "jordan@example.com", phone: "555-1234", address: "Austin, TX" },
  summary: "Product-minded software engineer.",
  experience: [{ company: "Acme", role: "Engineer", startDate: "2021", endDate: "Present", bullets: ["Shipped features"] }],
  projects: [{ name: "OpenTrack", bullets: ["Built a dashboard"] }],
  skills: ["TypeScript", "React"],
  achievements: ["Won a hackathon"],
  education: [{ institution: "UT Austin", degree: "B.S. CS", startDate: "2014", endDate: "2018" }],
  certificates: [{ name: "AWS SA", issuer: "Amazon", date: "2022" }],
  languages: ["English"],
};

const emptyContent = { personalInfo: { fullName: "No Data" } };

const templates = Object.keys(TEMPLATE_STYLES) as TemplateName[];

describe("PDF export", () => {
  it.each(templates)("renders a non-empty PDF for the %s template with full content", async (template) => {
    const bytes = await renderResumePDF(fullContent, template);
    expect(bytes.length).toBeGreaterThan(500);
  });

  it.each(templates)("does not throw for the %s template with minimal/empty content", async (template) => {
    await expect(renderResumePDF(emptyContent, template)).resolves.toBeDefined();
  });
});

describe("DOCX export", () => {
  it.each(templates)("renders a non-empty DOCX for the %s template with full content", async (template) => {
    const buffer = await renderResumeDOCX(fullContent, template);
    expect(buffer.length).toBeGreaterThan(500);
  });

  it.each(templates)("does not throw for the %s template with minimal/empty content", async (template) => {
    await expect(renderResumeDOCX(emptyContent, template)).resolves.toBeDefined();
  });
});
