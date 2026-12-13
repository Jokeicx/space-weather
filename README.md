# space-weather

Learning project: displays space weather data from NOAA SWPC using React and TypeScript.
Non-commercial, for learning only.

## Commit conventions

Format: `type: short description`

| Type           | Use for                                     |
| -------------- | ------------------------------------------- |
| `feat`         | new feature visible to users of the site    |
| `fix`          | bug fix                                     |
| `test`         | tests added or changed                      |
| `refactor`     | code restructured, behavior unchanged       |
| `docs`         | documentation only                          |
| `style`        | formatting only                             |
| `perf`         | performance improvement                     |
| `build` / `ci` | build configuration / automated checks      |
| `chore`        | maintenance: packages, configuration, setup |

Rules:

- English, lowercase, no period at the end
- Imperative mood ("add", "fix", "extract")
- One commit, one concern. If a change has two types, make two commits (`git add -p`)

Examples:

- `feat: show storm level on kp card`
- `fix: handle empty api response`
- `refactor: extract generic groupBy`

Read the history with `git log --oneline`.
