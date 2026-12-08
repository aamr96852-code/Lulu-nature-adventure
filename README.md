# Audio Assets Structure

The game is pre-configured to work **100% offline** using:
- **Arabic Speech Synthesis (`ar-SA`)** for Lulu's voice narration
- **Web Audio API** for cheerful marimba background music and cartoon sound effects

## Adding Studio-Recorded Arabic Voiceovers

1. Record or export `.mp3` clips matching the filenames in `js/audio-manifest.js` inside `assets/audio/voice/`:
   - `welcome.mp3` — "أهلاً يا أصدقائي! أنا لولو. هيا نلعب ونحمي الطبيعة!"
   - `map_intro.mp3` — "اختر مكان المغامرة!"
   - `map_all_done.mp3` — "رائع! أكملت كل المغامرات! اضغط على الكأس لترى جائزتك!"
   - `recycle_intro.mp3` — "ضع كل شيء في السلة المناسبة له!"
   - `garden_q1.mp3` ... `garden_q4.mp3`
   - `ocean_q1.mp3` ... `ocean_q4.mp3`
   - `city_q1.mp3` ... `city_q4.mp3`
   - `correct_1.mp3`, `correct_2.mp3`, `correct_3.mp3`
   - `wrong_try_again.mp3`
   - `challenge_complete.mp3`
   - `reward_celebration.mp3`
2. Optionally place background music at `assets/audio/music/nature-theme.mp3`.
3. Open `js/audio-manifest.js` and change `useExternalVoiceFiles` (and/or `useExternalMusicFile`) to `true`.
