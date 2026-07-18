import request from "supertest";

jest.mock("../src/services/aiService", () => ({
  generateJSON: jest.fn().mockResolvedValue({
    summary: "Experienced engineer.",
    experience: [],
    projects: [],
    skills: ["TypeScript"],
    achievements: [],
    education: [],
    languages: [],
    certificates: [],
  }),
  generateText: jest.fn().mockResolvedValue("Dear Hiring Manager, ..."),
}));

// eslint-disable-next-line @typescript-eslint/no-var-requires
import app from "../src/app";
import { useTestDatabase } from "./setup";

useTestDatabase();

const registerAndLogin = async (email: string) => {
  const res = await request(app).post("/api/auth/register").send({
    fullName: "Test User",
    email,
    password: "supersecret123",
  });
  return { token: res.body.token as string, userId: res.body.user.id as string };
};

const sampleResumeContent = {
  personalInfo: { fullName: "Test User", email: "test@example.com" },
  summary: "A summary",
  experience: [],
  skills: ["React"],
};

describe("Resume API", () => {
  it("requires authentication for all resume routes", async () => {
    const res = await request(app).get("/api/resume");
    expect(res.status).toBe(401);
  });

  it("creates and lists a resume for the authenticated user", async () => {
    const { token } = await registerAndLogin("owner@example.com");

    const createRes = await request(app)
      .post("/api/resume")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "My Resume", template: "modern", content: sampleResumeContent });
    expect(createRes.status).toBe(201);

    const listRes = await request(app).get("/api/resume").set("Authorization", `Bearer ${token}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.resumes).toHaveLength(1);
  });

  it("prevents one user from reading another user's resume", async () => {
    const { token: tokenA } = await registerAndLogin("usera@example.com");
    const { token: tokenB } = await registerAndLogin("userb@example.com");

    const createRes = await request(app)
      .post("/api/resume")
      .set("Authorization", `Bearer ${tokenA}`)
      .send({ title: "Private Resume", content: sampleResumeContent });
    const resumeId = createRes.body.resume._id;

    const res = await request(app).get(`/api/resume/${resumeId}`).set("Authorization", `Bearer ${tokenB}`);
    expect(res.status).toBe(404);
  });

  it("prevents one user from deleting another user's resume", async () => {
    const { token: tokenA } = await registerAndLogin("ownerx@example.com");
    const { token: tokenB } = await registerAndLogin("intruder@example.com");

    const createRes = await request(app)
      .post("/api/resume")
      .set("Authorization", `Bearer ${tokenA}`)
      .send({ title: "Resume", content: sampleResumeContent });
    const resumeId = createRes.body.resume._id;

    const deleteRes = await request(app).delete(`/api/resume/${resumeId}`).set("Authorization", `Bearer ${tokenB}`);
    expect(deleteRes.status).toBe(404);

    const stillThereRes = await request(app).get(`/api/resume/${resumeId}`).set("Authorization", `Bearer ${tokenA}`);
    expect(stillThereRes.status).toBe(200);
  });

  it("rejects /resume/generate with an invalid payload", async () => {
    const { token } = await registerAndLogin("generator@example.com");
    const res = await request(app)
      .post("/api/resume/generate")
      .set("Authorization", `Bearer ${token}`)
      .send({ personalInfo: { fullName: "" } }); // missing required email etc.
    expect(res.status).toBe(422);
  });

  it("generates a resume via the (mocked) AI service", async () => {
    const { token } = await registerAndLogin("aiuser@example.com");
    const res = await request(app)
      .post("/api/resume/generate")
      .set("Authorization", `Bearer ${token}`)
      .send({
        personalInfo: { fullName: "Test User", email: "aiuser@example.com" },
        education: [],
        experience: [],
        projects: [],
        skills: ["TypeScript"],
        achievements: [],
        certificates: [],
        languages: [],
        targetRole: "Software Engineer",
        template: "modern",
      });
    expect(res.status).toBe(201);
    expect(res.body.resume.isAIGenerated).toBe(true);
    expect(res.body.resume.content.summary).toBe("Experienced engineer.");
  });
});
