# Tournament — friday-deploy-one-liner

Eight variants from different angles, judged blind in a round-robin
(every pair once, order shuffled) on the RULES criteria in order:
on-topic single line about deploying on a Friday, humor, originality,
recognisability, concision. Gate: 1–140 characters, one line.

| # | Angle | Variant | Chars | W–L |
|---|-------|---------|-------|-----|
| A | Feature-flag blast radius | I deployed Friday behind a feature flag: only 1% of users got the bug, but 100% of my weekend got paged. | 104 | 7–0 |
| B | Timezone loophole | I deployed at 11:58 p.m. Friday UTC and called it Saturday somewhere; the bug, sadly, was timezone-aware. | 105 | 1–6 |
| C | Git-blame confession | My Friday commit said 'final fix'; by Sunday, git blame had turned it into a signed confession. | 95 | 5–2 |
| D | Muted alerts | Friday's deploy looked green all weekend because I muted the alerts that would have ruined it. | 94 | 2–5 |
| E | Staging vs production | It passed staging Friday, so production spent Saturday teaching us what staging had politely left out. | 102 | 0–7 |
| F | Error-log reviewer | Two approvals, all tests green, one Friday deploy—and by Saturday the only reviewer left was the error log. | 107 | 3–4 |
| G | Out-of-office reply-all | I deployed Friday, set my out-of-office, and production reply-all'd with a Saturday incident invite. | 100 | 6–1 |
| H | Merge-queue comments | The merge queue approved my Friday deploy at 4:59; production spent the weekend returning it with comments. | 107 | 4–3 |

## Winner

A (7–0). The 1% / 100% contrast is the fastest joke in the field:
tiny blast radius for users, total cost for the deployer, and anyone
who has shipped behind a flag recognises it instantly. G was the
closest rival on originality (production reply-all'ing an incident
invite) but needs a beat longer to parse; C's signed confession is
sharp yet says less about the Friday pain itself. E lost every pairing
as the most familiar staging-versus-production shape.

## Genuine revision of the winner

- "I deployed Friday behind a feature flag" → "Safely feature-flagged
  my Friday deploy": the false sense of safety now opens the line, so
  the percentages read as its punishment.
- Cut the padding words "only" and "but", leaving two parallel
  percentage clauses that collide head-on; 104 → 95 characters.

Final line (95 characters):

> Safely feature-flagged my Friday deploy: 1% of users got the bug, 100% of my weekend got paged.
