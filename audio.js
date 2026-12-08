/**
 * AudioManager: Handles Arabic voice narration, cheerful background music,
 * and synthesized cartoon sound effects (with support for external MP3/WAV files).
 */
window.LuluAudio = (function () {
  var ctx = null;
  var musicEnabled = true;
  var sfxEnabled = true;
  var musicTimer = null;
  var musicStep = 0;
  var externalMusicEl = null;
  var activeVoiceAudio = null;
  var lastClipKey = 'welcome';
  var arabicVoice = null;
  var isSpeaking = false;

  // Cheerful C-major pentatonic marimba melody notes (Hz)
  var MELODY = [
    523.25, 659.25, 783.99, 659.25,
    880.00, 783.99, 659.25, 587.33,
    523.25, 587.33, 659.25, 783.99,
    659.25, 587.33, 523.25, 0
  ];

  function ensureContext() {
    if (!ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function pickArabicVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var preferred = voices.find(function (v) {
      return v.lang && v.lang.toLowerCase().startsWith('ar');
    });
    arabicVoice = preferred || null;
    return arabicVoice;
  }

  if ('speechSynthesis' in window) {
    pickArabicVoice();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = pickArabicVoice;
    }
  }

  function setSpeakingUI(active) {
    isSpeaking = active;
    var companion = document.getElementById('lulu-companion');
    var wave = document.getElementById('lulu-speech-wave');
    var welcomeLulu = document.querySelector('.welcome-lulu-wrap');
    if (companion) companion.classList.toggle('is-speaking', active);
    if (welcomeLulu) welcomeLulu.classList.toggle('is-speaking', active);
    if (wave) wave.classList.toggle('hidden', !active);
  }

  function playTone(freq, duration, type, volume, delay) {
    if (!sfxEnabled) return;
    var ac = ensureContext();
    if (!ac || !freq) return;
    var start = ac.currentTime + (delay || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  function playMusicNote(freq) {
    if (!musicEnabled || !freq) return;
    var ac = ensureContext();
    if (!ac) return;
    var now = ac.currentTime;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.038, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  function startMusic() {
    if (!musicEnabled) return;
    ensureContext();
    var manifest = window.AUDIO_MANIFEST || {};
    if (manifest.useExternalMusicFile && manifest.musicFile) {
      if (!externalMusicEl) {
        externalMusicEl = new Audio(manifest.musicFile);
        externalMusicEl.loop = true;
        externalMusicEl.volume = 0.25;
      }
      externalMusicEl.play().catch(function () {});
      return;
    }
    if (musicTimer) return;
    musicTimer = window.setInterval(function () {
      if (!musicEnabled) return;
      var note = MELODY[musicStep % MELODY.length];
      musicStep += 1;
      playMusicNote(note);
    }, 430);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (externalMusicEl) {
      externalMusicEl.pause();
    }
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    if (musicEnabled) {
      startMusic();
    } else {
      stopMusic();
    }
    updateAudioButtons();
    return musicEnabled;
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    if (!sfxEnabled) {
      stopSpeech();
    }
    updateAudioButtons();
    return sfxEnabled;
  }

  function updateAudioButtons() {
    var mOn = document.getElementById('icon-music-on');
    var mOff = document.getElementById('icon-music-off');
    var sOn = document.getElementById('icon-sfx-on');
    var sOff = document.getElementById('icon-sfx-off');
    if (mOn && mOff) {
      mOn.classList.toggle('hidden', !musicEnabled);
      mOff.classList.toggle('hidden', musicEnabled);
    }
    if (sOn && sOff) {
      sOn.classList.toggle('hidden', !sfxEnabled);
      sOff.classList.toggle('hidden', sfxEnabled);
    }
  }

  function stopSpeech() {
    if (activeVoiceAudio) {
      activeVoiceAudio.pause();
      activeVoiceAudio.currentTime = 0;
      activeVoiceAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    setSpeakingUI(false);
  }

  function speakClip(clipKey, remember) {
    if (remember !== false && clipKey) {
      lastClipKey = clipKey;
    }
    if (!sfxEnabled) return;
    var manifest = window.AUDIO_MANIFEST || {};
    var clip = manifest.clips && manifest.clips[clipKey];
    if (!clip) return;

    stopSpeech();

    if (manifest.useExternalVoiceFiles && clip.file) {
      var audio = new Audio(clip.file);
      activeVoiceAudio = audio;
      setSpeakingUI(true);
      audio.onended = function () {
        setSpeakingUI(false);
      };
      audio.onerror = function () {
        speakWithSynth(clip.text);
      };
      audio.play().catch(function () {
        speakWithSynth(clip.text);
      });
      return;
    }

    speakWithSynth(clip.text);
  }

  function speakWithSynth(text) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ar-SA';
      utter.rate = 0.92;
      utter.pitch = 1.16;
      if (!arabicVoice) pickArabicVoice();
      if (arabicVoice) utter.voice = arabicVoice;
      utter.onstart = function () {
        setSpeakingUI(true);
      };
      utter.onend = function () {
        setSpeakingUI(false);
      };
      utter.onerror = function () {
        setSpeakingUI(false);
      };
      window.speechSynthesis.speak(utter);
    } catch (e) {
      setSpeakingUI(false);
    }
  }

  function replayLast() {
    ensureContext();
    speakClip(lastClipKey, false);
  }

  function playSfx(name) {
    ensureContext();
    if (!sfxEnabled) return;
    switch (name) {
      case 'click':
        playTone(660, 0.08, 'sine', 0.12, 0);
        playTone(880, 0.08, 'sine', 0.1, 0.04);
        break;
      case 'pickup':
        playTone(520, 0.09, 'triangle', 0.12, 0);
        playTone(700, 0.09, 'triangle', 0.1, 0.05);
        break;
      case 'correct':
        playTone(523.25, 0.14, 'triangle', 0.16, 0);
        playTone(659.25, 0.14, 'triangle', 0.16, 0.09);
        playTone(783.99, 0.18, 'triangle', 0.18, 0.18);
        playTone(1046.5, 0.28, 'sine', 0.18, 0.27);
        break;
      case 'wrong':
        playTone(290, 0.16, 'sawtooth', 0.07, 0);
        playTone(230, 0.22, 'sawtooth', 0.07, 0.13);
        break;
      case 'splash':
        playTone(440, 0.12, 'sine', 0.12, 0);
        playTone(587, 0.14, 'sine', 0.12, 0.07);
        playTone(740, 0.16, 'sine', 0.1, 0.14);
        break;
      case 'celebrate':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
          playTone(f, 0.24, 'triangle', 0.16, i * 0.09);
        });
        break;
      default:
        playTone(600, 0.1, 'sine', 0.1, 0);
    }
  }

  function speakRandomPraise() {
    var list = ['correct_1', 'correct_2', 'correct_3'];
    var pick = list[Math.floor(Math.random() * list.length)];
    speakClip(pick, false);
  }

  function unlock() {
    ensureContext();
    startMusic();
  }

  return {
    unlock: unlock,
    startMusic: startMusic,
    stopMusic: stopMusic,
    toggleMusic: toggleMusic,
    toggleSfx: toggleSfx,
    updateAudioButtons: updateAudioButtons,
    speakClip: speakClip,
    speakRandomPraise: speakRandomPraise,
    replayLast: replayLast,
    stopSpeech: stopSpeech,
    playSfx: playSfx,
    isSpeaking: function () { return isSpeaking; }
  };
})();
