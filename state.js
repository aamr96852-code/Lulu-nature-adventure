/**
 * Persistent & session game state for Lulu's Adventures in Nature.
 */
window.LuluState = (function () {
  var STORAGE_KEY = 'lulu_nature_adventure_v1';

  var defaultData = {
    currentScene: 'welcome',
    challenges: {
      recycling: { completed: false, stars: 0 },
      garden: { completed: false, stars: 0 },
      ocean: { completed: false, stars: 0 },
      city: { completed: false, stars: 0 }
    }
  };

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.challenges) {
          return {
            currentScene: 'welcome',
            challenges: {
              recycling: parsed.challenges.recycling || { completed: false, stars: 0 },
              garden: parsed.challenges.garden || { completed: false, stars: 0 },
              ocean: parsed.challenges.ocean || { completed: false, stars: 0 },
              city: parsed.challenges.city || { completed: false, stars: 0 }
            }
          };
        }
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(defaultData));
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ challenges: state.challenges }));
    } catch (e) {}
  }

  function getTotalStars() {
    return Object.keys(state.challenges).reduce(function (sum, key) {
      return sum + (state.challenges[key].stars || 0);
    }, 0);
  }

  function completeChallenge(id, starsEarned) {
    if (!state.challenges[id]) return;
    var capped = Math.max(1, Math.min(3, starsEarned || 3));
    state.challenges[id].completed = true;
    state.challenges[id].stars = Math.max(state.challenges[id].stars, capped);
    save();
    updateHud();
  }

  function allCompleted() {
    return Object.keys(state.challenges).every(function (k) {
      return state.challenges[k].completed;
    });
  }

  function resetAll() {
    state.challenges = JSON.parse(JSON.stringify(defaultData.challenges));
    save();
    updateHud();
  }

  function updateHud() {
    var countEl = document.getElementById('hud-stars-count');
    if (countEl) {
      countEl.textContent = String(getTotalStars());
    }
  }

  return {
    get: function () { return state; },
    getTotalStars: getTotalStars,
    completeChallenge: completeChallenge,
    allCompleted: allCompleted,
    resetAll: resetAll,
    updateHud: updateHud
  };
})();
