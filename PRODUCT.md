# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner — a biotech grad student — quizzing themselves on BK course chapters (GeneTech and siblings), on desktop and on phone, between study sessions.

## Product Purpose

Runs multiple-choice self-assessment quizzes from JSON: per-chapter question banks, shuffled questions/choices, optional delayed feedback and auto-advance, a score screen with filter-incorrect review and a results download. Success means a quiz can be started, taken, and reviewed with friction and without losing the logic.

## Positioning

A static, host-anywhere quiz runner that loads any JSON file, pasted JSON, or GitHub URL, and ships bundled chapter banks; no backend, no account, no build step.

## Operating Context

Study sessions on a desktop browser and a phone browser; quiz JSON lives in the vault (`Atlas/BK/*/quiz/*.json`); hosted on GitHub Pages; KaTeX renders math in questions.

## Capabilities and Constraints

Static HTML/CSS/vanilla JS, no bundler. JSON quiz format and GitHub-URL loading must keep working. Options: shuffle questions, shuffle choices, delayed feedback, auto-move. Results: score, filter-incorrect, download. The "Local GeneTech quizzes" bundled-directory loader is being stashed as part of the redesign; everything else stays. First screen is a chooser.

## Product Principles

- The logic is the product; the redesign moves and dresses it, never removes it.
- Friendly means calm and legible: one clear next action per screen.
- Works at phone size and desktop size without a separate build.
- Math must survive: KaTeX renders inside questions and results.