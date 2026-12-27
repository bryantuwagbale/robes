# robes: notes for Claude
A wardrobe picker used as a Home Screen app on an iPhone 17 Pro Max (440x956). One file, no framework: index.html. GitHub Pages serves main as is, so a push to main is a release.
- This repo is public. Never commit a closet, a backup, or names of the owner's clothes. The closet is loaded from a file and lives in the phone's localStorage (keys closet.*); keep those keys readable by every new version.
- sw.js serves the app cache-first. After any change, give V in sw.js a new ten-character hex value, or phones keep the old copy.
- An update that arrives within 10 seconds of launch reloads the app once by itself, after the opening and only if nothing has been touched. Otherwise it shows at the next launch.
- Style: charcoal and gray with round corners, and one accent, the owner's periwinkle (--go #aab2ff, the same as his chess app), for what is selected and what to tap. Glow is very faint and only in the places listed under "glow" in the CSS; don't add more. Surfaces are one flat step lighter than the ground. Archivo, slightly condensed. Material Symbols only. Motion is short and on opacity and transform, off under Reduce Motion. American spelling.
- Haptics: iOS plays its tap only when a finger lands on a switch control, so tactile() puts an invisible one in every button. iOS 26.5+ gives one fixed-strength tick per tap; script cannot add or strengthen it.
- The person picks the outfit; the app checks and remembers. Shuffle is the one feature that picks, only when tapped, and it never mixes work with casual.
- CHART holds the owner's color guide. Pairings come from it; don't invent others.
- Garments have no outlines. Seams are a darker tone of the cloth, and CLOTH lifts very dark colors so they read on the charcoal.
- Weather comes from the owner's own app, github.com/bryantuwagbale/weather, live at ../weather/ on the same site. robes imports load() from its js/api.js, reads its saved place and forecast (localStorage weather.1 and weather.1.fc.*), and shows the whole app in a frame on a tap. It writes the picked colors to closet.worn, and that app's js/robes.js draws its outfits in them. The weather advises in the outfit check and never picks. The private artifact copy has no weather.
- CARE is general guidance by kind of garment. The tag on the garment wins: i.tag (m, h, d) records it and moves the piece to the right load.
- The app's name is always lowercase: robes.
- The icon is the word robes in heavy, condensed Archivo: cream on orange, nothing else. The opening may use shading for depth; the rest of the interface stays flat. Give a changed icon a new file name, or phones keep the old one.
- The launch image is the first frame of the opening (closed closet doors), so iOS hands over without a jump. Keep them the same.
- iOS sometimes lays the app out short of the screen; fit() and html.fit correct it. Swiping ticks through dragTicks() (method from ilyassesalama/vibration, MIT). It prevents touchend on purpose: Safari then keeps tracking, so fast flicks tick. Never set the switch's checked from script: Safari drops its tracking. letGo() must run before any tap outside the rails.
