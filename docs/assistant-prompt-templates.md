---
title: Assistant Prompt Patterns
sidebar_position: 11
---

# Assistant Prompt Patterns

This page provides bounded prompts for assistants working inside the framework.

Use these prompts when the assistant needs to perform one specific job reliably, without drifting vocabulary or broadening scope.

## Core rule

Every assistant prompt in this framework should do one job only.

It should:
- name the task
- stay inside canonical vocabulary
- specify the target artifact or output shape
- avoid introducing new categories unless explicitly requested

## Prompt patterns

| Pattern | Use when you need... | Prompt |
| --- | --- | --- |
| Classification | identify the correct capture mode, lane, and likely artifact | Classify the following input using only canonical framework vocabulary. Return: capture mode, lane, likely artifact, and one-sentence rationale. Do not invent new categories. |
| Compression | reduce a rough note or draft without changing its meaning | Compress the following text while preserving canonical terminology and operational meaning. Remove repetition, keep the same artifact intent, and do not introduce new framework terms. |
| Artifact Drafting | turn a capture into a named artifact | Treat the following input as [capture mode] for [lane]. Draft a [artifact] using only canonical framework vocabulary. Keep it compact, operational, and directly reusable. |
| Consistency Pass | align a draft with canon and existing docs | Review the following draft against the framework canon. Normalize wording, remove ontology drift, preserve canonical terms, and flag anything that does not fit canon instead of inventing new language. |

## Copy-paste prompt cards

### 1. Classification

**Use when:** the input is still raw and needs routing.

```text id="r7d2g1"
Classify the following input using only canonical framework vocabulary.

Return:
- capture mode
- lane
- likely artifact
- one-sentence rationale

Constraints:
- do not invent new categories
- do not broaden the ontology
- if the input does not fit cleanly, choose the closest canonical fit and note the ambiguity briefly
````

### 2. Compression

**Use when:** a draft is too long, repetitive, or muddy.

```text id="et4n8m"
Compress the following text while preserving canonical terminology and operational meaning.

Return:
- a shorter version
- same intended artifact
- no new framework terms

Constraints:
- remove repetition
- keep the meaning stable
- preserve the existing canonical vocabulary
- do not add theory, explanation, or new categories
```

### 3. Artifact drafting

**Use when:** the artifact is already known and you want a first usable draft.

```text id="ys3l6q"
Treat the following input as [capture mode] for [lane].

Draft a [artifact].

Constraints:
- use only canonical framework vocabulary
- keep it operational
- keep it compact
- do not invent new modes, lanes, artifact types, or retention states
- if something does not fit canon, leave it out and flag it briefly
```

### 4. Consistency pass

**Use when:** a page or artifact draft exists and needs alignment.

```text id="a8f4kp"
Review the following draft against the framework canon.

Task:
- normalize wording
- preserve canonical terms
- remove repetition
- remove ontology drift
- flag misfit concepts instead of absorbing them

Return:
- revised draft
- short list of changes made
- short list of anything deferred because it does not fit canon
```

## When to use each pattern

* Use **Classification** first when the capture is still ambiguous.
* Use **Artifact Drafting** when the target artifact is already known.
* Use **Compression** after a draft becomes too long or repetitive.
* Use **Consistency Pass** before publishing or merging a page into the docs.

## What these prompts should not do

Do not use these prompts to:

* invent new agent roles
* redesign the framework
* create large prompt chains
* explain prompt engineering theory
* silently add categories that are not in canon

## Practical examples

### Example: raw note to routing

Use **Classification** when you have a messy paragraph and need a mode, lane, and artifact before drafting.

### Example: rough page draft too long

Use **Compression** when a page draft is correct in substance but bloated.

### Example: known artifact target

Use **Artifact Drafting** when you already know the input should become a Decision Note or Loop Map.

### Example: pre-publish cleanup

Use **Consistency Pass** when a draft page exists and you need to align it with canon before merging.

## Related pages

* [Canon Guardrails](./canon-guardrails)
* [Page Review Checklist](./page-review-checklist)
