import assert from "node:assert/strict";
import test from "node:test";
import { skillCategories } from "./skills.ts";

const bannedLevelWords = ["core", "proficient", "familiar", "good", "proficiency"];

const requiredSkills = [
  "Python",
  "Java",
  "TypeScript",
  "JavaScript",
  "Dart",
  "SQL",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Flutter",
  "React Native",
  "Expo",
  "Node.js",
  "Express.js",
  "Spring Boot",
  "FastAPI",
  "NestJS",
  "REST APIs",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "SQLite",
  "Supabase",
  "Firebase",
  "Docker",
  "Git",
  "GitHub",
  "Postman",
  "scikit-learn",
  "Pandas",
  "NumPy",
  "PyTorch",
  "SHAP",
  "MLflow",
  "XGBoost",
  "OpenAI API",
  "RAG",
  "Chroma",
  "BM25",
  "FastEmbed",
  "Faster-Whisper",
  "LangChain",
  "LangGraph",
  "Three.js",
  "Angular",
  "Prisma",
  "Firestore",
  "Firebase Auth",
  "Firebase Hosting",
  "LLMs",
  "Reranking",
  "Logistic Regression",
  "Random Forest",
  "Supervised learning",
  "Feature engineering",
  "Evaluation metrics",
  "Hugging Face",
  "Kafka",
  "Java NIO",
  "Sequelize",
  "TypeORM",
  "Celery",
  "PostGIS",
  "boto3",
];

test("Technology Center skills use numeric confidence and drop old level labels", () => {
  const items = skillCategories.flatMap((category) => category.items);
  assert.ok(items.length >= 40);

  for (const skill of items) {
    assert.equal("level" in skill, false, skill.name);
    assert.equal(typeof skill.confidence, "number", skill.name);
    assert.equal(Number.isInteger(skill.confidence), true, skill.name);
    assert.ok(skill.confidence >= 50 && skill.confidence <= 96, skill.name);
  }

  const names = items.map((skill) => skill.name);
  for (const required of requiredSkills) {
    assert.ok(names.includes(required), required);
  }

  const serialized = JSON.stringify(skillCategories).toLowerCase();
  for (const word of bannedLevelWords) {
    assert.equal(serialized.includes(word), false, word);
  }
});
