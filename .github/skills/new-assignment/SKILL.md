---
name: new-assignment
description: "Create a new homework assignment for Mergington High School students. Use when the user asks to create a new assignment, add homework, or add an assignment for a topic. This skill creates the assignment README, updates the course config, and can attach starter files."
---

# New Assignment Skill

## Purpose

Help teachers create new homework assignments for students following the Mergington High School assignment format.

## Workflow

Follow these steps to create a new assignment:

### 1. Create the Assignment README

First, read the assignment template and guidelines:
- Read [`templates/assignment-template.md`](../../templates/assignment-template.md) for the required structure
- Read [`references/assignment-guide.md`](references/assignment-guide.md) for detailed guidance on writing good assignments
- Read [`../instructions/assignments.instructions.md`](../instructions/assignments.instructions.md) for formatting rules

Create a new folder `assignments/<assignment-id>/` where `<assignment-id>` is a kebab-case version of the assignment title (e.g., `building-rest-apis` for "Building REST APIs").

Create `assignments/<assignment-id>/README.md` following the template structure with:
- A clear, descriptive title
- 1-2 sentence objective
- 2-4 tasks with descriptions and requirements

### 2. Update the Course Configuration

Run the update script to register the assignment in the course config:
```bash
node .github/skills/new-assignment/scripts/update-config.js <assignment-id> "<title>" "<description>"
```

This script automatically:
- Adds the assignment to `config.json`
- Sets the due date to 7 days from today
- Uses the correct path format

### 3. Attach Files (Optional)

If the teacher wants to attach starter code or data files:
- First create the attachment file in the assignment folder
- Then run the attach script:
```bash
node .github/skills/new-assignment/scripts/add-attachment.js <assignment-id> "<name>" <filename> <type>
```

## Best Practices

- Always use kebab-case for assignment IDs
- Keep task descriptions clear and student-friendly
- Ensure all required sections from the template are included
- Verify the assignment appears correctly after creation
