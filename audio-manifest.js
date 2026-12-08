/**
 * Audio Manifest for Lulu's Adventures in Nature
 * ----------------------------------------------
 * Set `useExternalVoiceFiles` to `true` after placing recorded Arabic MP3/WAV
 * files inside `assets/audio/voice/` using the filenames below.
 * When `false` (or if a file is missing), the game uses Arabic Speech Synthesis
 * plus Web Audio API music & sound effects so it works 100% offline out-of-the-box.
 */
window.AUDIO_MANIFEST = {
  useExternalVoiceFiles: false,
  useExternalMusicFile: false,
  musicFile: 'assets/audio/music/nature-theme.mp3',
  clips: {
    welcome: {
      file: 'assets/audio/voice/welcome.mp3',
      text: 'أهلاً يا أصدقائي! أنا لولو. هيا نلعب ونحمي الطبيعة!'
    },
    map_intro: {
      file: 'assets/audio/voice/map_intro.mp3',
      text: 'اختر مكان المغامرة!'
    },
    map_all_done: {
      file: 'assets/audio/voice/map_all_done.mp3',
      text: 'رائع! أكملت كل المغامرات! اضغط على الكأس لترى جائزتك!'
    },
    recycle_intro: {
      file: 'assets/audio/voice/recycle_intro.mp3',
      text: 'ضع كل شيء في السلة المناسبة له!'
    },
    garden_intro: {
      file: 'assets/audio/voice/garden_intro.mp3',
      text: 'ساعد النباتات لتنمو وتزهر!'
    },
    garden_q1: {
      file: 'assets/audio/voice/garden_q1.mp3',
      text: 'الزهرة عطشانة! كيف نساعدها؟'
    },
    garden_q2: {
      file: 'assets/audio/voice/garden_q2.mp3',
      text: 'هيا نزرع بذوراً جميلة في التربة!'
    },
    garden_q3: {
      file: 'assets/audio/voice/garden_q3.mp3',
      text: 'كيف نحمي الزهرة الجميلة؟'
    },
    garden_q4: {
      file: 'assets/audio/voice/garden_q4.mp3',
      text: 'اختر التصرف اللطيف مع الحديقة!'
    },
    ocean_intro: {
      file: 'assets/audio/voice/ocean_intro.mp3',
      text: 'هيا ننظف المحيط ونساعد أصدقاءنا!'
    },
    ocean_q1: {
      file: 'assets/audio/voice/ocean_q1.mp3',
      text: 'السلحفاة تخاف من البلاستيك! ماذا نفعل؟'
    },
    ocean_q2: {
      file: 'assets/audio/voice/ocean_q2.mp3',
      text: 'أين نضع القمامة على الشاطئ؟'
    },
    ocean_q3: {
      file: 'assets/audio/voice/ocean_q3.mp3',
      text: 'الشبكة تعيق السمكة! كيف نساعدها؟'
    },
    ocean_q4: {
      file: 'assets/audio/voice/ocean_q4.mp3',
      text: 'كيف نحافظ على ماء البحر نظيفاً؟'
    },
    city_intro: {
      file: 'assets/audio/voice/city_intro.mp3',
      text: 'اختر الصورة التي تحافظ على مدينتنا نظيفة!'
    },
    city_q1: {
      file: 'assets/audio/voice/city_q1.mp3',
      text: 'أي وسيلة تحافظ على الهواء نظيفاً؟'
    },
    city_q2: {
      file: 'assets/audio/voice/city_q2.mp3',
      text: 'عندما نخرج من الغرفة، ماذا نفعل بالضوء؟'
    },
    city_q3: {
      file: 'assets/audio/voice/city_q3.mp3',
      text: 'كيف نحافظ على الماء عند غسل أسناننا؟'
    },
    city_q4: {
      file: 'assets/audio/voice/city_q4.mp3',
      text: 'كيف نجعل شارعنا جميلاً ونظيفاً؟'
    },
    correct_1: {
      file: 'assets/audio/voice/correct_1.mp3',
      text: 'أحسنت! عمل رائع!'
    },
    correct_2: {
      file: 'assets/audio/voice/correct_2.mp3',
      text: 'ممتاز يا بطل!'
    },
    correct_3: {
      file: 'assets/audio/voice/correct_3.mp3',
      text: 'رائع جداً! الطبيعة سعيدة بك!'
    },
    wrong_try_again: {
      file: 'assets/audio/voice/wrong_try_again.mp3',
      text: 'لا بأس! حاول مرة أخرى!'
    },
    challenge_complete: {
      file: 'assets/audio/voice/challenge_complete.mp3',
      text: 'مبروك! ربحت نجوم المغامرة!'
    },
    reward_celebration: {
      file: 'assets/audio/voice/reward_celebration.mp3',
      text: 'يا للروعة! أنت بطل الطبيعة الحقيقي!'
    }
  }
};
