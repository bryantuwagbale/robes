# Robes: notes for Claude
A wardrobe picker used as a Home Screen app on an iPhone 17 Pro Max (440x956). One file, no framework: index.html. GitHub Pages serves main as is, so a push to main is a release.
- This repo is public. Never commit a closet, a backup, or names of the owner's clothes. The closet is loaded from a file and lives in the phone's localStorage (keys closet.*); keep those keys readable by every new version.
- sw.js serves the app cache-first. After any change, give V in sw.js a new ten-character hex value, or phones keep the old copy.
- Style: slate ground, periwinkle accent, Archivo, Google Material Symbols only, motion on opacity and transform, all off under Reduce Motion. American spelling.
- Haptics: iOS plays its tap only when a finger lands on a switch control, so tactile() puts an invisible one in every button. Scripted taps are ignored by newer iOS, so swiping the rails cannot tick there.
- The person picks the outfit; the app checks and remembers. Do not add outfit suggestions unless asked.
