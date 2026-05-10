# HireFlow AI

AI-powered interview preparation assistant built for fast-moving hiring teams.

## Overview

HireFlow AI generates:
- thoughtful interview questions
- candidate traits to evaluate
- recommended evaluation areas

for any job role in seconds using Google Gemini.

This project was built as a lightweight prototype focused on:
- rapid iteration
- clean developer experience
- practical AI integration
- simple and intuitive UX

---

## Features

- AI-generated interview questions
- Candidate evaluation traits
- Evaluation focus areas
- Loading states
- Responsive modern UI
- Structured JSON AI responses
- Production-safe API handling

---

## Tech Stack

- Next.js 16
- TypeScript
- TailwindCSS
- Google Gemini API
- Vercel

---

## Why I Built It This Way

I wanted to approach this assignment as a small but real product experience rather than a simple prompt-response demo.

Key decisions:
- Used Gemini 2.5 Flash for fast inference and structured output support
- Used JSON-based prompting for predictable frontend integration
- Prioritized clarity and maintainability over overengineering
- Added candidate traits and evaluation areas to simulate a more useful recruiting workflow

----
## Live Demo
https://hireflow-ai-three.vercel.app

## GitHub Repository
https://github.com/charlesnzisa/hireflow-ai

---

## Local Development

```bash
npm install
npm run dev

Create `.env.local`

```env
GEMINI_API_KEY=your_api_key_here
```