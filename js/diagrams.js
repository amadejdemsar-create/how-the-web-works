/* ============================================
   UNDERSTANDING MY STACK - Diagrams & Visuals
   Hero diagram, animated backgrounds
   ============================================ */

(function() {
  'use strict';

  // --- Hero Network Diagram ---
  var heroDiagram = document.getElementById('heroDiagram');
  if (heroDiagram) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 1100 200');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '200');
    svg.style.opacity = '0.5';

    // Create animated connection lines
    var lines = [
      { x1: 200, y1: 100, x2: 550, y2: 50 },
      { x1: 550, y1: 50, x2: 900, y2: 100 },
      { x1: 200, y1: 100, x2: 900, y2: 100 },
    ];

    lines.forEach(function(line, i) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      el.setAttribute('x1', line.x1);
      el.setAttribute('y1', line.y1);
      el.setAttribute('x2', line.x2);
      el.setAttribute('y2', line.y2);
      el.setAttribute('stroke', 'rgba(0, 212, 255, 0.15)');
      el.setAttribute('stroke-width', '1');
      el.setAttribute('stroke-dasharray', '6 4');

      // Animate dash offset
      var animateEl = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
      animateEl.setAttribute('attributeName', 'stroke-dashoffset');
      animateEl.setAttribute('values', '0;-20');
      animateEl.setAttribute('dur', (3 + i) + 's');
      animateEl.setAttribute('repeatCount', 'indefinite');
      el.appendChild(animateEl);

      svg.appendChild(el);
    });

    // Add floating nodes
    var nodes = [
      { cx: 200, cy: 100, label: 'MacBook', color: 'rgba(0, 212, 255, 0.3)' },
      { cx: 550, cy: 50, label: 'Internet', color: 'rgba(124, 58, 237, 0.3)' },
      { cx: 900, cy: 100, label: 'VPS', color: 'rgba(74, 222, 128, 0.3)' },
    ];

    nodes.forEach(function(node) {
      var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.cx);
      circle.setAttribute('cy', node.cy);
      circle.setAttribute('r', '4');
      circle.setAttribute('fill', node.color);

      // Glow
      var glow = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      glow.setAttribute('cx', node.cx);
      glow.setAttribute('cy', node.cy);
      glow.setAttribute('r', '12');
      glow.setAttribute('fill', 'none');
      glow.setAttribute('stroke', node.color);
      glow.setAttribute('stroke-width', '1');

      var animPulse = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
      animPulse.setAttribute('attributeName', 'r');
      animPulse.setAttribute('values', '8;16;8');
      animPulse.setAttribute('dur', '3s');
      animPulse.setAttribute('repeatCount', 'indefinite');
      glow.appendChild(animPulse);

      var animOpacity = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
      animOpacity.setAttribute('attributeName', 'opacity');
      animOpacity.setAttribute('values', '0.5;0.1;0.5');
      animOpacity.setAttribute('dur', '3s');
      animOpacity.setAttribute('repeatCount', 'indefinite');
      glow.appendChild(animOpacity);

      svg.appendChild(glow);
      svg.appendChild(circle);
    });

    // Add small data packets traveling along lines
    for (var i = 0; i < 3; i++) {
      var packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      packet.setAttribute('r', '2');
      packet.setAttribute('fill', 'rgba(0, 212, 255, 0.6)');

      var animMotion = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion');
      animMotion.setAttribute('dur', (4 + i * 2) + 's');
      animMotion.setAttribute('repeatCount', 'indefinite');

      var path;
      if (i === 0) {
        path = 'M200,100 L550,50';
      } else if (i === 1) {
        path = 'M550,50 L900,100';
      } else {
        path = 'M900,100 L200,100';
      }
      animMotion.setAttribute('path', path);
      packet.appendChild(animMotion);

      svg.appendChild(packet);
    }

    heroDiagram.appendChild(svg);
  }

  // --- Typing Animation for Claude Input ---
  var claudeTyped = document.querySelector('.claude-typed');
  if (claudeTyped) {
    var text = claudeTyped.textContent;
    claudeTyped.textContent = '';
    claudeTyped.style.borderRight = '2px solid var(--green)';

    var claudeObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var charIndex = 0;
          var typingInterval = setInterval(function() {
            if (charIndex < text.length) {
              claudeTyped.textContent += text[charIndex];
              charIndex++;
            } else {
              clearInterval(typingInterval);
              // Blinking cursor
              setInterval(function() {
                claudeTyped.style.borderRightColor =
                  claudeTyped.style.borderRightColor === 'transparent'
                    ? 'var(--green)'
                    : 'transparent';
              }, 530);
            }
          }, 50);
          claudeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    var claudeArch = document.getElementById('claudeArchitecture');
    if (claudeArch) {
      claudeObserver.observe(claudeArch);
    }
  }

  // --- Port Demo Hover Effect ---
  var portItems = document.querySelectorAll('.port-item');
  portItems.forEach(function(item) {
    item.addEventListener('mouseenter', function() {
      var port = this.getAttribute('data-port');
      var service = this.getAttribute('data-service');
      this.style.background = 'var(--bg-surface)';
      this.style.borderLeft = '2px solid var(--cyan)';
    });
    item.addEventListener('mouseleave', function() {
      this.style.background = '';
      this.style.borderLeft = '';
    });
  });

})();
