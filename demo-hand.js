/**
 * Visual Demo Hand & Celebration Particle Effects (Zero Reading)
 */
window.LuluFX = (function () {
  var demoAnim = null;

  function stopDemo() {
    if (demoAnim) {
      clearTimeout(demoAnim);
      demoAnim = null;
    }
    var hand = document.getElementById('demo-hand');
    if (hand) {
      hand.classList.add('hidden');
      hand.style.transition = '';
    }
  }

  function playDragDemo(fromEl, toEl) {
    stopDemo();
    if (!fromEl || !toEl) return;
    var hand = document.getElementById('demo-hand');
    if (!hand) return;

    var r1 = fromEl.getBoundingClientRect();
    var r2 = toEl.getBoundingClientRect();
    if (!r1.width || !r2.width) return;

    var x1 = r1.left + r1.width / 2;
    var y1 = r1.top + r1.height / 2;
    var x2 = r2.left + r2.width / 2;
    var y2 = r2.top + r2.height / 2;

    hand.style.transition = 'none';
    hand.style.left = x1 + 'px';
    hand.style.top = y1 + 'px';
    hand.classList.remove('hidden');

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hand.style.transition = 'left 1.05s cubic-bezier(0.45, 0, 0.55, 1), top 1.05s cubic-bezier(0.45, 0, 0.55, 1)';
        hand.style.left = x2 + 'px';
        hand.style.top = y2 + 'px';
      });
    });

    demoAnim = setTimeout(function () {
      stopDemo();
    }, 1500);
  }

  function playTapDemo(targetEl) {
    stopDemo();
    if (!targetEl) return;
    var hand = document.getElementById('demo-hand');
    if (!hand) return;
    var r = targetEl.getBoundingClientRect();
    if (!r.width) return;

    hand.style.transition = 'none';
    hand.style.left = (r.left + r.width / 2) + 'px';
    hand.style.top = (r.top + r.height / 2) + 'px';
    hand.classList.remove('hidden');

    demoAnim = setTimeout(function () {
      stopDemo();
    }, 1450);
  }

  function burstStars(x, y, count) {
    var layer = document.getElementById('fx-layer');
    if (!layer) return;
    var total = count || 12;
    var colors = ['#FACC15', '#4ADE80', '#38BDF8', '#FB7185', '#C084FC'];

    for (var i = 0; i < total; i++) {
      var p = document.createElement('div');
      p.className = 'fx-particle';
      var angle = (Math.PI * 2 * i) / total + (Math.random() * 0.4 - 0.2);
      var dist = 55 + Math.random() * 90;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist - 30;
      var color = colors[i % colors.length];

      p.style.left = (x - 14) + 'px';
      p.style.top = (y - 14) + 'px';
      p.style.width = '28px';
      p.style.height = '28px';
      p.style.setProperty('--tx', tx + 'px');
      p.style.setProperty('--ty', ty + 'px');
      p.style.setProperty('--rot', (Math.random() * 260 - 130) + 'deg');
      p.style.animation = 'starFlyOut 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      p.innerHTML = '<svg viewBox="0 0 32 32"><path d="M16 2 L20 11 L30 12 L22.5 19 L24.5 29 L16 24 L7.5 29 L9.5 19 L2 12 L12 11 Z" fill="' + color + '" stroke="#FFF" stroke-width="2"/></svg>';
      layer.appendChild(p);

      (function (node) {
        setTimeout(function () {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 900);
      })(p);
    }
  }

  function launchConfetti(count) {
    var layer = document.getElementById('fx-layer');
    if (!layer) return;
    var total = count || 36;
    var colors = ['#FACC15', '#4ADE80', '#38BDF8', '#FB7185', '#A855F7', '#F97316'];

    for (var i = 0; i < total; i++) {
      var c = document.createElement('div');
      c.className = 'fx-particle';
      c.style.left = (Math.random() * 100) + 'vw';
      c.style.top = (-20 - Math.random() * 80) + 'px';
      c.style.width = (10 + Math.random() * 10) + 'px';
      c.style.height = (14 + Math.random() * 12) + 'px';
      c.style.borderRadius = Math.random() > 0.5 ? '50%' : '4px';
      c.style.background = colors[i % colors.length];
      c.style.animation = 'confettiFall ' + (2.1 + Math.random() * 1.4) + 's linear ' + (Math.random() * 0.6) + 's forwards';
      layer.appendChild(c);

      (function (node) {
        setTimeout(function () {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 4200);
      })(c);
    }
  }

  return {
    stopDemo: stopDemo,
    playDragDemo: playDragDemo,
    playTapDemo: playTapDemo,
    burstStars: burstStars,
    launchConfetti: launchConfetti
  };
})();
