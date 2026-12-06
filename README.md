# THE WORLD — Sunday, 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/runtuhjiwa/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/runtuhjiwa/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A single 1024×1024 image that sums up Sunday 6 December 2026 as a newspaper
front page: one lead story, two more panels, three briefs, and a footer strip
of further items. Every story on the page is real, reported that day, and
listed below with its source. The artwork is original — drawn for this entry,
no copied photos or characters.

## The stories

### Lead — U.S. executes Fort Hood gunman by firing squad

Former U.S. Army Maj. Nidal Malik Hasan was executed by firing squad on
Saturday at Fort Hood, Texas, the same base where he fatally shot 13 people
and wounded 30 others in 2009. It was the first execution by the U.S.
military since 1961.

Sources: BBC News, Reuters, AP (6 December 2026).

### Tunnel fire kills 26 in eastern China

A truck caught fire in the Jikeng tunnel on the Shenyang–Haikou expressway in
Fujian province late on Friday, trapping vehicles in thick smoke. State media
said 26 people were killed.

Sources: BBC News, Reuters (6 December 2026).

### Five killed as gunmen storm gold mine in Balochistan

Five people were killed and 14 wounded in a militant attack on the Reko Diq
mining project in Pakistan's Balochistan province. Foreign workers were among
the dead and hostages were seized; security forces said gunmen were killed in
a clearance operation.

Sources: BBC News, ARY News (6 December 2026).

### F-16 down near Hormuz; pilot rescued

A U.S. Air Force F-16 went down near the Strait of Hormuz on Friday and its
pilot was rescued by an uncrewed boat. The cause was unclear as Iran claimed
the jet was shot down; U.S. forces also struck an Iranian sea drone said to
be laying mines.

Sources: BBC News, Reuters (5–6 December 2026).

### Saudi coalition hits back as Houthis threaten Riyadh

Saudi Arabia said it intercepted a Houthi missile aimed at the Riyadh area as
the Saudi-led coalition launched a "decisive military response" against the
Houthis, who said they had struck sensitive sites in the capital.

Sources: Reuters, BBC News (6 December 2026).

### MI6 chief: 600,000 Russian troops killed

Britain's spy chief said more than 600,000 Russian troops have been killed in
Ukraine, as the EU and the U.S. remained split over negotiations with Moscow
and Russian strikes hit Ukrainian power plants.

Sources: BBC News, Reuters (6 December 2026).

### Also today

Trump names Mike Waltz as White House press secretary; China tests a
satellite-based missile interception, Reuters reports; Syria's president
arrives in Doha for the Doha Forum; the U.N. chief on reopening Hormuz.

## How it is made

`frontpage.html` is the front page itself — plain HTML, CSS and inline SVG,
rendered once to `entry.png` (1024×1024) with headless Chromium. `main.ts`
(Node 22, standard library only) checks the image against the competition's
limits and copies it to the output directory, byte for byte, every run.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
