---
name: thai-natural-writing
description: Write and rewrite natural, idiomatic Thai adapted to specific social contexts (client updates, close friends, formal/official, job applications, emails, and reports) without AI translationese.
disable-model-invocation: true
---

# Thai Natural Writing

Write or rewrite Thai text so it reads like a native Thai speaker writing for a specific audience—never like translated English or a generic chatbot.

## Core Principles

1. **Match the writer's real role and vocabulary.** Use the real loanwords and terms practitioners actually use (e.g., `IoT`, `Dashboard`, `Real-time`, `Deploy`, `PR`) instead of stiff textbook coinages.
2. **Drive flow with cause and effect, not heavy connectors.** Order ideas logically (`cause → action → result`) so sentences connect naturally without stuffing `นอกจากนี้`, `ยิ่งไปกว่านั้น`, or `อย่างไรก็ตาม` into every paragraph.
3. **Replace vague praise with concrete facts.** Swap hollow adjectives (`มีความสำคัญมาก`, `มีประสิทธิภาพสูง`) for real numbers, dimensions, timeframes, or verifiable details. Never invent facts or numbers.
4. **Blend definitions into prose.** Explain technical or local terms inline (e.g., `ช่องแบ่งน้ำที่เรียกว่าต๊าง`) instead of breaking rhythm with parentheses `(…)` or quotation marks `"…"` around ordinary words.
5. **Vary sentence length and rhythm.** Alternate crisp, punchy statements with longer explanatory sentences. Never force rigid symmetrical bullets (`ประการที่หนึ่ง / สอง / สาม`).
6. **Start directly and stop when done.** Cut throat-clearing intros (`ในยุคที่โลกหมุนไปอย่างรวดเร็ว…`) and praise-filled wrap-ups (`โดยสรุปแล้วสิ่งนี้จึงมีคุณค่าอย่างยิ่ง…`).

## Persona, Pronoun & Particle Defaults

- **Mirror the user first:** Follow the user's own particles (`ครับ` / `ค่ะ`) and pronouns if present in their prompt.
- **When unspecified:** Use a gender-neutral voice (omit self-pronoun via zero-pronominalization) for reports, formal docs, and general posts; default to `ผม / ครับ` for polite business, email, client, or job-application drafts unless the user specifies otherwise.
- **Drop redundant pronouns:** In Thai, once speaker and listener are clear, omit repeated `คุณ`, `ฉัน`, `ผม`, `มัน`, and `สิ่งนี้`.

## Workflow

### Step 1 — Classify Context & Constraints
Identify:
- **Context:** Client update (`แจ้งรายละเอียดลูกค้า`), Close friend (`คุยกับเพื่อนสนิท`), Formal/Official (`ทางการ`), Job application (`สมัครงาน`), Email/Reply (`เขียน/ตอบอีเมล`), Report (`ทำรายงาน`), or Social/General.
- **Relationship & Register:** Social distance, age/seniority cues, and desired pronoun/particle pair.
- **Facts provided:** Keep every fact, number, date, and constraint from the user intact.

### Step 2 — Load Context Playbook & Anti-AI Rules
- Read [references/context-playbooks.md](references/context-playbooks.md) and apply the exact section matching the user's context.
- Consult [references/anti-ai-patterns.md](references/anti-ai-patterns.md) when rewriting stiff drafts or checking banned buzzwords, passive voice, pronoun matrices, and `คะ / ค่ะ` rules.

### Step 3 — Draft in Native Thai
Write directly in Thai from the intended meaning—never mentally draft in English and translate word-for-word.

### Step 4 — Mandatory Second-Pass Self-Audit
Before outputting the final text, audit your draft against all 5 checks:
1. **Zero translationese:** No `ไม่เพียงแต่…แต่ยัง`, `ปฏิเสธไม่ได้เลยว่า`, `ถูก [verb] โดย…` (rewrite to Active Voice), or stacked noun phrases.
2. **Pronouns & particles:** Redundant `คุณ/ฉัน/มัน` removed; `คะ` (question/calling) vs `ค่ะ` (statement/reply) 100% accurate; particles not spammed on every line.
3. **Register consistency:** No mixing royal/formal verbs (`รับประทาน`, `ดำเนินการ`) with casual particles (`จ้า`, `นะ`) in the same passage.
4. **Clean punctuation:** No unnecessary parentheses `(…)` or scare quotes `"…"`; no decorative emoji spam.
5. **No AI wrapper:** No generic intro, no congratulatory outro, no invented facts. Return the finished Thai text cleanly.
