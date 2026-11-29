# Visual regression baselines (FASE 21.1B)

Playwright stores **platform-specific** golden snapshots:

| Platform | Suffix | Used by |
|----------|--------|---------|
| macOS | `*-chromium-darwin.png` | Local dev on Mac |
| Linux | `*-chromium-linux.png` | GitHub Actions CI (`ubuntu-24.04`) |

**CI official goldens:** Linux snapshots captured on the verification runner. Failed comparisons publish only their actual, expected and diff PNGs in the `visual-regression-comparisons` artifact. Review the diffs and verify the intended UI or fixture contract before replacing a snapshot. Run the full CI on the resulting commit.

The Docker command is available for local Linux diagnosis:

```bash
docker compose -f docker-compose.visual-baseline.yml run --rm visual-baseline
```

The current Compose file uses Debian Bookworm and PostgreSQL 16. Fonts and hyphenation can differ from the Ubuntu runner, so use runner captures for official reference updates.

**Policy:** `maxDiffPixels = 0` — do not increase tolerances. Regenerate goldens on the target platform when UI intentionally changes.

**Do not** rename `darwin` → `linux` or copy macOS PNGs as Linux goldens.

## PR #40 reference update

The [Ubuntu 24.04 verification run](https://github.com/allanlukasvelz-spec/Argos-it-pro-final/actions/runs/46240051494) produced byte-identical initial and retry captures on the same application tree. Only the five Linux references below were replaced.

| Screen | Reason |
|---|---|
| Home | Capture the deliberate white header and centered assistant launcher from `dd4e44f`. The hero and responsive contract remain covered by the adoption suite. |
| Método | Capture the runner's Spanish word breaks and glyph rendering. The layout and content are retained. |
| Servicios | Capture the runner's glyph rendering. The content and grid match the previous reference. |
| Contacto | Replace the earlier English layout with the Spanish page exercised by the fixture. The test also checks that the privacy acknowledgment starts unchecked and links to the privacy policy. |
| Dashboard | Capture the settled client summary fixture with Chico hidden, as defined in `f0c95bf`. The previous reference used a mask that occupied space. |
