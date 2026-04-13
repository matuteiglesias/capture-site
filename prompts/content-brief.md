
# Content Brief

Goal:
Expand the site carefully beyond v1 without changing canonical vocabulary.

Rules:

* Do not invent new modes, lanes, artifact types, or retention states.
* Prefer short pages over long essays.
* Every page must answer one operational question.
* Optimize for reuse by humans and assistants.
  EOF

cat > prompts/page-template.md <<'EOF'

# Page Template

Required structure:

1. Title
2. One-paragraph purpose
3. Main table or list
4. 3 to 6 compact examples
5. Link onward

Constraints:

* Clear, direct, operational
* No fluff
* No long meta-introductions
