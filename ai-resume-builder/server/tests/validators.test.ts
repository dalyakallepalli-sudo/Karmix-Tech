import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "../src/validators/authValidators";
import { generateResumeSchema, coverLetterSchema } from "../src/validators/resumeValidators";

describe("Auth validators", () => {
  it("accepts a valid registration payload", () => {
    const result = registerSchema.safeParse({ fullName: "Jane Doe", email: "jane@example.com", password: "longenough" });
    expect(result.success).toBe(true);
  });

  it("rejects a short password", () => {
    const result = registerSchema.safeParse({ fullName: "Jane Doe", email: "jane@example.com", password: "short" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email on login", () => {
    const result = loginSchema.safeParse({ email: "not-an-email", password: "x" });
    expect(result.success).toBe(false);
  });

  it("validates forgot-password email", () => {
    expect(forgotPasswordSchema.safeParse({ email: "a@b.com" }).success).toBe(true);
    expect(forgotPasswordSchema.safeParse({ email: "nope" }).success).toBe(false);
  });

  it("validates reset-password payload", () => {
    expect(resetPasswordSchema.safeParse({ token: "abc", password: "longenough" }).success).toBe(true);
    expect(resetPasswordSchema.safeParse({ token: "", password: "longenough" }).success).toBe(false);
  });
});

describe("Resume validators", () => {
  it("requires personalInfo.fullName and a valid email", () => {
    const result = generateResumeSchema.safeParse({
      personalInfo: { fullName: "", email: "not-an-email" },
    });
    expect(result.success).toBe(false);
  });

  it("defaults optional arrays to empty and template to modern", () => {
    const result = generateResumeSchema.safeParse({
      personalInfo: { fullName: "Jane", email: "jane@example.com" },
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.education).toEqual([]);
      expect(result.data.template).toBe("modern");
    }
  });
});

describe("Cover letter validator", () => {
  it("rejects a job description that is too short", () => {
    const result = coverLetterSchema.safeParse({
      company: "Acme",
      jobTitle: "Engineer",
      jobDescription: "too short",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a complete payload and defaults tone to professional", () => {
    const result = coverLetterSchema.safeParse({
      company: "Acme",
      jobTitle: "Engineer",
      jobDescription: "We are looking for a talented engineer to join our growing team.",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.tone).toBe("professional");
    }
  });
});
