# Quality criteria

Set on 27 December 2026, before building the travel magnet flip.

| #   | Criterion                                                                                | How I check it                                                   | Result |
| --- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------ |
| 1   | Visitors can tell what is clickable: only magnets that do something show the hand cursor | Hover every magnet; ask a test user what they think is clickable |        |
| 2   | The flip opens and closes in under 0.6 seconds, and the × is visible inside the polaroid | Chrome DevTools Performance tab + check by eye                   |        |
| 3   | Only one travel magnet is open at a time, and switching is smooth                        | Click two magnets one after another                              |        |
| 4   | Works on a laptop (1280px+) and doesn't break on a phone                                 | Chrome DevTools device mode at 1440, 1280 and 390px              |        |
| 5   | Animations respect "reduce motion"                                                       | Turn on Reduce Motion on my Mac and check the effects            |        |
| 6   | The site loads fast: Lighthouse performance 80 or higher                                 | Lighthouse in Chrome DevTools on the live site                   |        |
| 7   | Text is readable: contrast at least 4.5:1                                                | WebAIM contrast checker                                          |        |
