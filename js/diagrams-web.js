/* ============================================
   DIAGRAMS: Web Foundations
   HTTP flow, middleware pipeline, auth animations
   ============================================ */

(function() {
  'use strict';

  // --- HTTP Flow Animation ---
  var httpMsgs = document.querySelectorAll('#httpFlow .http-msg');
  var httpObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        httpMsgs.forEach(function(msg, index) {
          setTimeout(function() {
            msg.style.opacity = '1';
            msg.style.transform = 'translateX(0)';
          }, index * 400);
        });
        httpObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var httpFlow = document.getElementById('httpFlow');
  if (httpFlow) {
    httpMsgs.forEach(function(msg, i) {
      msg.style.opacity = '0';
      msg.style.transform = i % 2 === 0 ? 'translateX(-20px)' : 'translateX(20px)';
      msg.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    httpObserver.observe(httpFlow);
  }

  // --- Middleware Pipeline Animation ---
  var middlewareStages = document.querySelectorAll('#middlewarePipeline .pipeline-stage');
  var middlewareArrows = document.querySelectorAll('#middlewarePipeline .pipeline-arrow');
  var middlewareObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        middlewareStages.forEach(function(stage, i) {
          allElements.push(stage);
          if (middlewareArrows[i]) allElements.push(middlewareArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) scale(1)';
          }, index * 150);
        });

        middlewareObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var middlewarePipeline = document.getElementById('middlewarePipeline');
  if (middlewarePipeline) {
    middlewareStages.forEach(function(stage) {
      stage.style.opacity = '0';
      stage.style.transform = 'translateY(10px) scale(0.95)';
      stage.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    middlewareArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transition = 'opacity 0.3s ease';
    });
    middlewareObserver.observe(middlewarePipeline);
  }

  // --- Rendering Modes Timeline Animation ---
  var renderCards = document.querySelectorAll('.render-card');
  var renderObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        renderCards.forEach(function(card, index) {
          setTimeout(function() {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            // Animate the bars inside
            var bars = card.querySelectorAll('.render-tl-bar');
            bars.forEach(function(bar) {
              bar.style.width = bar.getAttribute('data-width') || '0%';
            });
          }, index * 200);
        });
        renderObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var renderModes = document.querySelector('.rendering-modes');
  if (renderModes) {
    renderCards.forEach(function(card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(15px)';
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    });
    renderObserver.observe(renderModes);
  }

  // --- OAuth Flow Animation ---
  var oauthSteps = document.querySelectorAll('#oauthFlow .oauth-step');
  var oauthObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        oauthSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 200);
        });
        oauthObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var oauthFlow = document.getElementById('oauthFlow');
  if (oauthFlow) {
    oauthSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    oauthObserver.observe(oauthFlow);
  }

  // --- Lifecycle Flow Animation ---
  var lifecycleSteps = document.querySelectorAll('#lifecycleFlow .lifecycle-step');
  var lifecycleObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        lifecycleSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 150);
        });
        lifecycleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var lifecycleFlow = document.getElementById('lifecycleFlow');
  if (lifecycleFlow) {
    lifecycleSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    lifecycleObserver.observe(lifecycleFlow);
  }

})();
