/**
 * Main Application Controller, Router & Stage Completion Overlay
 */
window.LuluApp = (function () {
  var currentCleanup = null;
  var transitionSwapTimer = null;
  var transitionEndTimer = null;

  function init() {
    var hudHome = document.getElementById('btn-home');
    var hudVoice = document.getElementById('btn-voice-replay');
    var hudMusic = document.getElementById('btn-music');
    var hudSfx = document.getElementById('btn-sfx');
    var companion = document.getElementById('lulu-companion');
    var companionAvatar = document.getElementById('lulu-companion-avatar');

    if (companionAvatar) {
      companionAvatar.innerHTML = window.LuluArt.lulu({ wave: false });
    }

    if (hudHome) {
      hudHome.addEventListener('click', function () {
        window.LuluAudio.playSfx('click');
        goTo('map');
      });
    }

    if (hudVoice) {
      hudVoice.addEventListener('click', function () {
        window.LuluAudio.playSfx('click');
        window.LuluAudio.replayLast();
      });
    }

    if (hudMusic) {
      hudMusic.addEventListener('click', function () {
        window.LuluAudio.unlock();
        window.LuluAudio.toggleMusic();
        window.LuluAudio.playSfx('click');
      });
    }

    if (hudSfx) {
      hudSfx.addEventListener('click', function () {
        window.LuluAudio.toggleSfx();
      });
    }

    if (companion) {
      companion.addEventListener('click', function () {
        window.LuluAudio.playSfx('click');
        window.LuluAudio.replayLast();
      });
    }

    window.LuluState.updateHud();
    window.LuluAudio.updateAudioButtons();
    renderScene('welcome');
  }

  function renderScene(sceneName) {
    var stage = document.getElementById('scene-stage');
    var hud = document.getElementById('game-hud');
    var companion = document.getElementById('lulu-companion');

    if (typeof currentCleanup === 'function') {
      currentCleanup();
      currentCleanup = null;
    }

    window.LuluFX.stopDemo();
    window.LuluAudio.stopSpeech();
    stage.innerHTML = '';

    var isWelcome = sceneName === 'welcome';
    var isReward = sceneName === 'reward';
    var isMap = sceneName === 'map';

    if (hud) hud.classList.toggle('hidden', isWelcome);
    if (companion) companion.classList.toggle('hidden', isWelcome || isReward || isMap);

    window.LuluState.get().currentScene = sceneName;
    var sceneModule = window.LuluScenes && window.LuluScenes[sceneName];
    if (sceneModule && typeof sceneModule.render === 'function') {
      try {
        var cleanup = sceneModule.render(stage, api);
        if (typeof cleanup === 'function') {
          currentCleanup = cleanup;
        }
      } catch (err) {
        console.error('Failed to render scene:', sceneName, err);
      }
    }
  }

  function goTo(sceneName) {
    var overlay = document.getElementById('transition-overlay');
    clearTimeout(transitionSwapTimer);
    clearTimeout(transitionEndTimer);
    if (!overlay) {
      renderScene(sceneName);
      return;
    }
    overlay.classList.remove('hidden');
    overlay.classList.remove('active');
    void overlay.offsetWidth;
    overlay.classList.add('active');

    transitionSwapTimer = setTimeout(function () {
      renderScene(sceneName);
    }, 220);

    transitionEndTimer = setTimeout(function () {
      overlay.classList.remove('active');
      overlay.classList.add('hidden');
    }, 540);
  }

  function showStageComplete(sceneEl, challengeId, starsEarned) {
    window.LuluFX.launchConfetti(32);
    window.LuluAudio.playSfx('celebrate');
    setTimeout(function () {
      window.LuluAudio.speakClip('challenge_complete', false);
    }, 220);

    var starsHtml = '';
    for (var i = 1; i <= 3; i++) {
      starsHtml += '<span style="width:54px;height:54px;display:inline-flex">' + window.LuluArt.star(i <= starsEarned) + '</span>';
    }

    var allDone = window.LuluState.allCompleted();
    var modal = document.createElement('div');
    modal.style.cssText =
      'position:absolute;inset:0;z-index:50;background:rgba(15,23,42,0.45);backdrop-filter:blur(5px);' +
      'display:flex;align-items:center;justify-content:center;padding:16px;';

    modal.innerHTML =
      '<div class="certificate-card anim-pop-in" style="max-width:460px">' +
        '<div style="width:128px;height:140px">' + window.LuluArt.lulu({ wave: true, celebrate: true }) + '</div>' +
        '<div style="display:flex;gap:10px;justify-content:center">' + starsHtml + '</div>' +
        '<div class="reward-actions" style="margin-top:8px">' +
          '<button class="clay-btn clay-btn--sky" id="btn-stage-replay" aria-label="إعادة">' +
            '<svg viewBox="0 0 36 36" style="width:30px;height:30px"><path d="M10 14 A10 10 0 1 1 10 24" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/><polygon points="5,10 14,10 9,18" fill="#FFF"/></svg>' +
            '<span>إعادة</span>' +
          '</button>' +
          '<button class="clay-btn clay-btn--play" id="btn-stage-map" aria-label="الخريطة">' +
            '<svg viewBox="0 0 36 36" style="width:30px;height:30px"><path d="M5 10 L13 6 L23 10 L31 6 V26 L23 30 L13 26 L5 30 Z" fill="#FFF"/></svg>' +
            '<span>الخريطة</span>' +
          '</button>' +
          (allDone ? '<button class="clay-btn clay-btn--gold anim-pulse-glow" id="btn-stage-reward" aria-label="الشهادة">' +
            '<span style="width:30px;height:30px;display:inline-flex">' + window.LuluArt.star(true) + '</span>' +
            '<span>الشهادة</span>' +
          '</button>' : '') +
        '</div>' +
      '</div>';

    sceneEl.appendChild(modal);

    modal.querySelector('#btn-stage-replay').addEventListener('click', function () {
      window.LuluAudio.playSfx('click');
      goTo(challengeId);
    });

    modal.querySelector('#btn-stage-map').addEventListener('click', function () {
      window.LuluAudio.playSfx('click');
      goTo('map');
    });

    var rewardBtn = modal.querySelector('#btn-stage-reward');
    if (rewardBtn) {
      rewardBtn.addEventListener('click', function () {
        window.LuluAudio.playSfx('celebrate');
        goTo('reward');
      });
    }
  }

  var api = {
    goTo: goTo,
    showStageComplete: showStageComplete
  };

  document.addEventListener('DOMContentLoaded', init);
  return api;
})();
