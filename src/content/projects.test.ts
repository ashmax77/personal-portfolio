import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { projects } from "./projects.ts";

const completedSlugs = [
  "shieldbot",
  "whatsapp-ordering",
  "student-performance-ml",
  "moranet",
  "aureli",
  "garbo",
];

const cardBlurbs: Record<string, RegExp[]> = {
  garbo: [/waste/i, /dashboard|operators/i, /routes|pickups/i],
  aureli: [/finance/i, /spend/i, /budgets|bills/i],
  "whatsapp-ordering": [/WhatsApp/i, /order/i, /menu|cart/i],
  "dengue-early-warning": [/dengue/i, /district|forecast/i, /dashboard|photos/i],
  shieldbot: [/insurance/i, /documents/i, /premium/i],
  "student-performance-ml": [/at[- ]risk|academic/i, /grades/i, /review/i],
  agrovision: [/leaf/i, /field/i, /Grad-CAM|lab/i],
  movewell: [/clinic|physiotherapy/i, /Balapitiya/i, /book|reserve/i],
  tradeflow: [/inventory/i, /stock/i, /prototype|procurement/i],
  moranet: [/campus/i, /chat/i, /file/i],
};

test("project cards describe what each build does", () => {
  assert.equal(projects.length, 10);

  for (const project of projects) {
    assert.ok(project.tagline.length > 0);
    assert.ok(project.description.length >= 110, project.slug);
    assert.ok(project.description.length <= 260, project.slug);
    assert.notEqual(project.description, project.tagline, project.slug);
    assert.equal(/\b(I|my|My|we|our|Our)\b/.test(project.description), false, project.slug);
    assert.equal("role" in project, false, project.slug);
    assert.equal("contributions" in project, false, project.slug);
    assert.equal("explanation" in project, false, project.slug);

    const expected = cardBlurbs[project.slug];
    assert.ok(expected, project.slug);
    for (const phrase of expected) {
      assert.match(project.description, phrase, `${project.slug}: ${phrase}`);
    }
  }
});

test("named builds are completed and MoveWell is shipped", () => {
  for (const slug of completedSlugs) {
    const project = projects.find((item) => item.slug === slug);
    assert.ok(project, slug);
    assert.equal(project.status, "completed");
  }

  const movewell = projects.find((item) => item.slug === "movewell");
  assert.ok(movewell);
  assert.equal(movewell.status, "shipped");
  assert.equal(movewell.demo, "https://physiotherapist-portfolio.web.app/");
});

test("project cards use the tech stack printed on each banner", () => {
  const bannerStacks: Record<string, string[]> = {
    garbo: ["Spring Boot", "Next.js", "Flutter", "PostgreSQL", "Docker", "AWS", "Tailwind CSS", "Firebase"],
    aureli: ["Flutter", "Dart", "Spring Boot", "Java", "PostgreSQL", "Supabase", "Firebase", "Docker"],
    "whatsapp-ordering": ["Python", "FastAPI", "Node.js", "WhatsApp", "Gemini", "PostgreSQL", "Prometheus", "Docker", "Redis", "Baileys"],
    "dengue-early-warning": ["Python", "FastAPI", "PyTorch", "Next.js", "React Native", "TypeScript", "Tailwind CSS", "Docker", "AWS S3"],
    shieldbot: ["Python", "OpenAI", "Chroma", "Gradio", "Hugging Face", "Jupyter", "uv"],
    "student-performance-ml": ["Python", "scikit-learn", "Pandas", "SHAP", "MLflow", "FastAPI", "Next.js", "TypeScript", "Docker"],
    tradeflow: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    agrovision: ["Python", "PyTorch", "OpenCV", "MLflow", "ONNX", "FastAPI", "Next.js", "Grad-CAM"],
    moranet: ["Java", "Maven", "JUnit 5", "JavaScript", "HTML5", "CSS3", "Docker"],
  };

  for (const [slug, stack] of Object.entries(bannerStacks)) {
    const project = projects.find((item) => item.slug === slug);
    assert.deepEqual(project?.cardTechnologies, stack, slug);
  }

  for (const slug of ["movewell"]) {
    const project = projects.find((item) => item.slug === slug);
    assert.equal(project?.cardTechnologies, undefined, slug);
  }
});

test("student risk project is named Scholar-Guard", () => {
  const project = projects.find((item) => item.slug === "student-performance-ml");
  assert.equal(project?.title, "Scholar-Guard");
});

test("featured lead projects are four finished builds with public links", () => {
  const featured = projects.filter((project) => project.featured);
  assert.equal(featured.length, 4);
  for (const project of featured) {
    assert.ok(project.status === "completed" || project.status === "shipped");
    assert.ok(project.github || project.demo);
    assert.ok(project.thumbnail);
  }

  const shieldbot = projects.find((item) => item.slug === "shieldbot");
  assert.equal(shieldbot?.demo, "https://ashenimalsha7-shieldbot.hf.space");

  for (const project of projects) {
    if (project.status === "in-progress" || project.status === "prototype") {
      assert.equal(project.featured, false);
      if (
        project.slug === "dengue-early-warning" ||
        project.slug === "tradeflow" ||
        project.slug === "agrovision"
      ) {
        assert.ok(project.thumbnail);
      } else {
        assert.equal(project.thumbnail, undefined);
      }
    }
    if (project.status === "completed" || project.status === "shipped") {
      assert.ok(project.github || project.demo, project.slug);
    }
    if (project.thumbnail) {
      assert.equal(project.thumbnail.startsWith("/images/projects/"), true, project.slug);
      assert.equal(
        existsSync(join(process.cwd(), "public", project.thumbnail)),
        true,
        project.thumbnail,
      );
    }
  }

  for (const slug of [
    "garbo",
    "aureli",
    "whatsapp-ordering",
    "dengue-early-warning",
    "shieldbot",
    "student-performance-ml",
    "movewell",
    "tradeflow",
    "agrovision",
    "moranet",
  ]) {
    const project = projects.find((item) => item.slug === slug);
    assert.ok(project?.thumbnail, slug);
  }
});
