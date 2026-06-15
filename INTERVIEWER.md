# Interviewer guide — Goals Workspace pair build

> **⚠️ DO NOT SHARE THIS FILE WITH CANDIDATES.** Remove it before sending the
> repo (e.g. `git rm INTERVIEWER.md` on the candidate copy, or keep candidates
> on a branch without it). Everything candidates need is in `README.md`.

This is a **~2-hour session**: roughly the first hour is a live, AI-assisted
pair build (candidate + host), then **colleagues join at the 1-hour mark** to
review what was built, probe decisions, and run a short live change. The task is
**deliberately larger than can be finished** — you are evaluating *how they
work, prioritize, and reason*, not completion.

## Run of show (2 hours)

| Time | Phase | What |
| --- | --- | --- |
| 0:00–0:05 | Build | Framing: "collaborative, not a trick; use your normal tools + AI; think out loud." Share the task (README). |
| 0:05–0:10 | Build | Ask for their **plan**: what they'll build first, what they'll cut, and why. |
| 0:10–0:55 | Build | They build; host acts as a light PM/pair. Introduce the **curveball** ~0:35 (see below). |
| 0:55–1:00 | Build | Ask them to commit/checkpoint and prep a short walkthrough. |
| 1:00–1:10 | Review | Colleagues join. Candidate demos and walks through what they built and why. |
| 1:10–1:40 | Review | Panel deep-dive: code review, decisions, trade-offs (+ optional live change, see below). |
| 1:40–1:50 | Review | Candidate questions + sell the role. |
| 1:50–2:00 | Debrief | Candidate drops off. Each reviewer scores **independently**, then debrief. |

Keep the framing warm. Nerves tank live coding; you want their real process.

## Second hour: running the panel review

The risk with three reviewers is a dogpile. Keep it a conversation, not an
interrogation.

- **Assign roles** so questions don't overlap: one leads **code-review**
  questions, one leads **product/decision** questions, one mostly **observes
  communication** and takes notes. The host moderates and keeps one thread going
  at a time.
- **Give the two joining reviewers the repo** (or have them watch the shared
  screen) and ~5 min to skim while the candidate demos.
- **Optional live change (~10 min):** ask for a small, concrete extension —
  "add a priority filter", "make delete optimistic", or move the hour-1 curveball
  here. This is the only way the late-joining reviewers see *process*, not just
  the artifact, so it's worth doing.
- **Let them think.** Silence after a hard question is fine.

### Good probing questions for the panel

- "Walk us through how your cache updates after a create / edit / delete — what
  happens if two edits race?"
- "Why did you handle filtering on the client (or server)? At 50k rows, what changes?"
- "Where did you decide to stop, and what would you do next with another hour?"
- "Show us a prompt you gave the AI. What did it get wrong, and how did you catch it?"
- "What did you cut, and why was that the right cut?"
- "Where is this not yet accessible, and what would you fix first?"
- "If a teammate opened this as a PR, what would you flag in review?"

Note for scoring: the two reviewers who join at the hour base their scores on the
**artifact + walkthrough + Q&A + live change**; the host additionally has the
full build observation. All score independently before debriefing.

## The curveball (introduce ~30 min in — pick ONE, same one for every candidate)

- **Optimistic + rollback (recommended):** "Make the inline status change feel
  instant but roll back safely if the save fails." Then set
  `PATCH_FAILURE_RATE` in `src/mocks/handlers.ts` to `0.35` so failures actually
  happen. Watch for `onMutate` / cache snapshot / `onError` rollback.
- **Scale shift:** "Assume 50,000 goals — filtering and search must be
  server-side." Forces moving work to the API and reworking query keys.
- **Scope add:** "Add bulk status change" (if they cut it).
- **Deep-link:** "The detail drawer should reflect in the URL."

## Difficulty knobs (`src/mocks/handlers.ts`)

- `PATCH_FAILURE_RATE` — 0 by default; raise for the rollback curveball.
- `READ_LATENCY_MS` / `WRITE_LATENCY_MS` — raise to make loading/perceived-perf
  matter more.

## What each reviewer should inspect after the hour

Two of you weren't in the room, so split the signal:

- **Live-only (the pair):** prioritization, AI usage, debugging, communication.
- **Artifact (everyone):**
  - **Caching** (the heart of it): query keys, `invalidateQueries` after
    mutations, optimistic update + rollback. See the calibration snippet below.
  - **Composition:** detail view resolves owner/client from the other endpoints.
  - **States:** loading skeletons, empty, error.
  - **Design-system use & polish:** consistency vs. the design reference.
  - **Accessibility:** keyboard, focus, labels.
  - **Code quality:** types, structure, naming.
  - **Commit history:** coherent steps vs. one big dump.

Ask the candidate to give a short walkthrough so reviewers grade *decisions*,
not just final pixels.

## Scorecard — each reviewer fills this in INDEPENDENTLY, then debrief

Rate 1–4 (1 = concern · 2 = below bar · 3 = meets senior bar · 4 = exceeds).

| Dimension | 1 | 2 | 3 | 4 | Evidence |
| --- | :-: | :-: | :-: | :-: | --- |
| Prioritization & scoping (plan, vertical slice, named cuts, adapts to curveball) | ☐ | ☐ | ☐ | ☐ | |
| API/data & caching (query keys, invalidation, optimistic+rollback, composition, errors) | ☐ | ☐ | ☐ | ☐ | |
| UI craft & design-system use (polish, states, responsive, a11y) | ☐ | ☐ | ☐ | ☐ | |
| AI usage & velocity (directs AI, verifies output, knows when to hand-write) | ☐ | ☐ | ☐ | ☐ | |
| Code quality (types, structure, readability) | ☐ | ☐ | ☐ | ☐ | |
| Communication & collaboration (narration, questions, takes input) | ☐ | ☐ | ☐ | ☐ | |

**Decision (independent, before debrief):  STRONG HIRE · LEAN HIRE · LEAN NO · NO**

**Rule of thumb:** advance if **caching/data AND prioritization are both ≥3** and
nothing is a 1. A beautiful UI with broken cache invalidation is a miss for this
role; so is finishing lots with paste-and-pray AI and no verification.

### What good vs. weak looks like

- **Prioritization** — *Good:* states a plan, builds a working vertical slice
  (list → detail → one mutation), names what they're skipping. *Weak:* dives in
  randomly, tries everything, finishes nothing coherent, freezes on the curveball.
- **Caching** — *Good:* consistent query keys, `invalidateQueries` after writes,
  reaches for optimistic updates with rollback unprompted. *Weak:* refetches
  everything manually, stale UI after mutations, no error handling.
- **AI usage** — *Good:* gives the model good context, reads and tests output,
  hand-writes the tricky parts, high quality-per-minute. *Weak:* pastes unread
  output, or barely uses AI on a task clearly sized to need it.
- **UI craft** — *Good:* polished and consistent with the design reference, real
  empty/loading/error states, keyboard-accessible. *Weak:* unstyled, no states,
  inaccessible.

## Caching calibration snippet (what a strong optimistic mutation looks like)

```ts
const useUpdateGoalStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => api.updateGoal(id, { status }),
    onMutate: async ({ id, status }) => {
      await qc.cancelQueries({ queryKey: goalKeys.lists() });
      const prev = qc.getQueriesData({ queryKey: goalKeys.lists() });
      // optimistically patch the cached lists...
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      ctx?.prev?.forEach(([key, data]) => qc.setQueryData(key, data)); // rollback
    },
    onSettled: () => qc.invalidateQueries({ queryKey: goalKeys.lists() }),
  });
};
```

Reaching for `onMutate` / rollback / `invalidateQueries` without being told is a
strong senior cache instinct.
