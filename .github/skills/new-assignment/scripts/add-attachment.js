const fs = require("fs");
const path = require("path");

const assignmentId = process.argv[2];
const name = process.argv[3];
const filename = process.argv[4];
const type = process.argv[5];

if (!assignmentId || !name || !filename || !type) {
  console.error("Usage: node add-attachment.js <id> <name> <filename> <type>");
  process.exit(1);
}

const configPath = path.join(__dirname, "..", "..", "..", "..", "config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

const assignment = config.assignments.find((a) => a.id === assignmentId);
if (!assignment) {
  console.error(`Assignment ${assignmentId} not found in config.json`);
  process.exit(1);
}

const filePath = path.join(__dirname, "..", "..", "..", "..", "assignments", assignmentId, filename);
if (!fs.existsSync(filePath)) {
  console.error(`File ${filename} does not exist in assignments/${assignmentId}/`);
  process.exit(1);
}

if (!assignment.attachments) {
  assignment.attachments = [];
}

assignment.attachments.push({
  name: name,
  file: filename,
  type: type,
});

fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
console.log(`✓ Attached "${name}" (${filename}) to ${assignmentId}`);
