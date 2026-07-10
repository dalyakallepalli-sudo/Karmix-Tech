export type TemplateName = "classic" | "modern" | "minimal" | "professional" | "corporate" | "creative";

export interface TemplateStyle {
  /** RGB 0-1 for pdf-lib */
  accentRGB: [number, number, number];
  accentHex: string; // for docx
  nameFont: "helvetica-bold" | "times-bold";
  bodyFont: "helvetica" | "times";
  headerStyle: "centered" | "left" | "banner" | "sidebar";
  sectionHeaderStyle: "underline" | "colorBlock" | "smallCaps" | "none";
  dividerLines: boolean;
}

export const TEMPLATE_STYLES: Record<TemplateName, TemplateStyle> = {
  classic: {
    accentRGB: [0.15, 0.15, 0.15],
    accentHex: "262626",
    nameFont: "times-bold",
    bodyFont: "times",
    headerStyle: "centered",
    sectionHeaderStyle: "underline",
    dividerLines: true,
  },
  modern: {
    accentRGB: [0.145, 0.388, 0.922], // #2563EB
    accentHex: "2563EB",
    nameFont: "helvetica-bold",
    bodyFont: "helvetica",
    headerStyle: "left",
    sectionHeaderStyle: "colorBlock",
    dividerLines: false,
  },
  minimal: {
    accentRGB: [0.35, 0.35, 0.35],
    accentHex: "595959",
    nameFont: "helvetica-bold",
    bodyFont: "helvetica",
    headerStyle: "left",
    sectionHeaderStyle: "smallCaps",
    dividerLines: false,
  },
  professional: {
    accentRGB: [0.06, 0.25, 0.5],
    accentHex: "0F4080",
    nameFont: "helvetica-bold",
    bodyFont: "helvetica",
    headerStyle: "banner",
    sectionHeaderStyle: "underline",
    dividerLines: true,
  },
  corporate: {
    accentRGB: [0.043, 0.09, 0.216],
    accentHex: "0B1737",
    nameFont: "times-bold",
    bodyFont: "times",
    headerStyle: "banner",
    sectionHeaderStyle: "colorBlock",
    dividerLines: true,
  },
  creative: {
    accentRGB: [0.31, 0.275, 0.898], // #4F46E5
    accentHex: "4F46E5",
    nameFont: "helvetica-bold",
    bodyFont: "helvetica",
    headerStyle: "sidebar",
    sectionHeaderStyle: "colorBlock",
    dividerLines: false,
  },
};
