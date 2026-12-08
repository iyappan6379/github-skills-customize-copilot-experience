const fs = require("fs");
const path = require("path");

const assignmentId = process.argv[2];
const title = process.argv[3];
const description = process.argv[4];

if (!assignmentId || !title || !description) {
  console.error("Usage: node update-config.js <id> <title> <description>");
  process.exit(1);
}

const configPath = path.join(__dirname, "..", "..", "..", "..", "config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

if (config.assignments.find((a) => a.id === assignmentId)) {
  console.error(`Assignment ${assignmentId} already exists in config.json`);
  process.exit(1);
}

const dueDate = new Date();
dueDate.setDate(dueDate.getDate() + 7);

config.assignments.push({
  id: assignmentId,
  title: title,
  description: description,
  path: `assignments/${assignmentId}`,
  dueDate: dueDate.toISOString().split("T")[0],
});

fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
console.log(`✓ Added "${title}" to config.json with due date ${dueDate.toISOString().split("T")[0]}`);
