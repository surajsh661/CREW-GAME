# Development handoff

## Current focus

Improve the four animated 3D characters. Use the reference sheet from the source package and inspect the same models in the crew viewer and in the game. Preserve the understated shading, third-person controls and browser performance.

## 17 December 2026

Use Google Chrome only. Public game revision 437d934 has new cel shading, head proportions, hand and foot articulation and follow-through for hair and the shoulder bag. The viewer has three lighting presets and four camera angles. Prioritise natural expressions, turning and hand contact. Check the run and conversation against the owner’s illustration. Chrome passed 1,118 checks. The short street and camera samples measured 60 and 57 fps respectively at 1491 × 930. Long sessions still need checking.

The changes also include landmark visits, a print job, cinema and sports venues, and fewer unnecessary signs. See the source package for the current task tracker and test commands.

## 16 December 2026

The [current public game](https://surajsh661.github.io/CREW-GAME/) has six neighbourhoods, animated character previews, jobs by phone, walk-in restaurants, street animals, road traffic and Metro platforms. The earlier functional test passed 1,055 checks. The route simulation passed 528 walks and 528 drives. Recheck sustained performance with the new graphics.

Use REQUESTS.md and TRAILER.md from the editable package for the full list. The next visual priorities are expression and body movement, noticeable gaps beyond market streets, vehicle contact and more varied pedestrians. Compare the same four street views using the local test server. The public site is single player and stores progress per browser.

## First session

1. Open the owner’s existing workspace or unpack the source archive into a new folder. Read its HANDOFF.md and the newest entry in PROGRESS.md. Keep any work newer than the archive.
2. Open the local Crew-3D.html. Compare the front, profile and rear while standing, walking, running and speaking. Then use the keyboard to try a stop, turn, jump and a ride in the game.
3. Edit the source files. The main character files are src/models.js, src/puppet.js, src/wardrobe.js and src/motion.js. Use scripts/build.mjs to rebuild the browser files.
4. Run the local browser playthrough with temporary saves. Review the actual animation, update the progress log and refresh the local backup. Leave the public repo free of internal assets, recordings, credentials and saved games.

## Suggested first message

> Read the local HANDOFF.md and latest PROGRESS.md, play the browser game, and continue improving the actual 3D characters using the supplied reference sheet. Tell me in short, simple language what you see and what you change.
