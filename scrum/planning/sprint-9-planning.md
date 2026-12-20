# Sprint Planning Report: Sprint 9

---

## 1. Meeting Details

**Date:** 12/20/2026 (the day the work merged; the planning date was not recorded)

**Scrum Master:** Minhhai Quach

**Attendees:** Minhhai Quach (solo sprint on the fork, `minhhaiquach/magequest`), working with AI
coding agents

**Absent:** None

---

## 2. Sprint Goal

The in-game HUD is laid out like a modern action RPG, in the game's own pixel art, and the debug
menu is trimmed to what is useful for testing.

---

## 3. Capacity and Velocity

**Sprint dates:** Not recorded. The HUD pieces merged on 12/18/2026 and the final HUD and debug-menu
pull requests merged on 12/20/2026.

**Velocity last sprint (points completed):** Not recorded. No story points were estimated in Sprint 8.

**Average velocity so far:** Not comparable: Sprints 1 to 3 had five people.

**Known absences or reduced availability this sprint:** Not recorded.

**Points committed this sprint:** Not recorded. No story points were estimated.

**Why this commitment is realistic:** Not recorded. The HUD was split into three pieces, each
merged into an integration branch (`feature/hud-redesign`) before one pull request to `main`, so
nothing reached `main` half done.

---

## 4. Committed Backlog Items

| Issue # | User story | Estimate | Owner | Ready? |
|---------|------------|----------|-------|--------|
| S9-1 | As a player, I see a round minimap, the area name, gold and XP, and menu icons at the top | Not recorded | Minhhai | [X] |
| S9-2 | As a player, I see my party down the right edge and one long health bar at the bottom center | Not recorded | Minhhai | [X] |
| S9-3 | As a player, I see my weapon and quick slots in a strip, and round Skill, Burst and Dodge buttons with cooldown discs | Not recorded | Minhhai | [X] |
| S9-4 | As a tester, I get a debug menu trimmed to what matters, with an Unlock all entry | Not recorded | Minhhai | [X] |

**Total points:** Not recorded

**Notes:** Issues are turned off on the fork, so stories are tracked in this report only. The design
and rules for the HUD are in `docs/hud-redesign.md`.

---

## 5. Task Breakdown

- [X] **S9-1** (PR #38, into `feature/hud-redesign`): Round clipped minimap top left (overworld,
  dungeons with their room layout, single rooms), area name, gold and XP under it, and an
  Inventory / Party / Map / System icon row top right replacing the Menu button (lit while its tab
  is open). Art from `tools/make-hud-icons-art.mjs`.
- [X] **S9-2** (PR #39): Party list down the right edge (key badge, portrait, name, element, health;
  active member lit, others dimmed, downed greyed, swap cooldown sweep, click to swap) and the
  bottom center health bar (name, health, DEF, XP, low-health blink). Art from
  `tools/make-hud-party-art.mjs`. Shrine buff text moved above the party list.
- [X] **S9-3** (PR #37): The wooden hotbar is replaced by a strip (weapon and quick slots) over the
  health bar, and round Burst, Skill and Dodge buttons at the bottom right with cooldown discs,
  ready glow and the burst energy ring. Adds `tools/make-hud-buttons-art.mjs`,
  `assets/ui/hud-buttons.png`, `src/view/hud-buttons-art.js` and `spec/hud-buttons.spec.js`.
  `isUnderHotbar` became `isUnderHud`; `HOTBAR` and `hotbarLayout` were removed.
- [X] **S9-4** (PR #36): The debug menu keeps Enemies (all 28), Items and Player & Room. The Money
  category, the locked chest spawners, the Mummy test rooms and similar entries were removed with
  the dead code behind them. **Unlock all** unlocks every region's waypoint and opens the Chaos
  Spire without beating any boss, so the story stage does not move.
- [X] **Integration** (PR #40): `feature/hud-redesign` merged into `main`. The old hotbar, left
  party cards and old dungeon map are gone.

Pull requests #37 to #39 merged on 12/18, and #36 and #40 on 12/20. The jasmine CI check passed on
#36 and #40, and a trial merge of the two into `main` had no conflicts. Locally, PR #40's
description reports 338 suites, 3,793 specs and 0 failures, and `check-assets` passing. The suite
was not re-run on `main` after the final merge.

Not verified:

- The new HUD was not played in a browser by hand for this report.

Still open:

- [ ] Play the deployed GitHub Pages build to check the HUD in real play, together with the Sprint 8
  art. This needs a human.
- [ ] Skill, Burst and Dodge buttons are display only (no click action), as before.

---

## 6. Work Distribution

| Member | Stories owned | Points |
|--------|---------------|--------|
| Minhhai | 4 | Not recorded |

This is a one-person sprint, so there is nothing to balance.

---

## 7. Stories Split or Deferred

No stories were split or deferred. Sprint 9's content beyond the HUD and debug menu was not planned
when this report was written.

---

## 8. Retrospective Follow-Through

There is no retrospective for Sprints 4 to 8 yet.

| Action item | How it shows up in this sprint |
|-------------|--------------------------------|
| Leave time to deploy and test GitHub Pages before the demo | Still open: the deployed build has not been hand-played for the Sprint 8 art or the new HUD |
| Assign PR reviewers and keep issue checklists updated | There is no second reviewer. CI runs on each PR |

---

## 9. Risks and Dependencies

- The HUD replaced the hotbar layout, so anything that assumed `HOTBAR` or `hotbarLayout` would have
  broken. The layout contract spec guards this.
- Only a human playing the deployed build can confirm how the HUD feels in motion.

---

## 10. Checklist

- [X] Sprint goal written
- [X] Every committed story meets the Definition of Ready
- [X] Every story has an owner
- [ ] Board updated: n/a, issues are turned off on the fork and stories are tracked here
- [ ] Commitment compared to velocity: not done, no estimates were made
- [X] Report committed to `scrum/planning/` via pull request
