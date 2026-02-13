/* ============================================
   DIAGRAMS: DevOps
   Layer stack, pipeline stages, deploy flow
   ============================================ */

(function() {
  'use strict';

  // --- Image Layers Animation ---
  var imageLayers = document.querySelectorAll('.image-layer');
  var layerObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        imageLayers.forEach(function(layer, index) {
          setTimeout(function() {
            layer.style.opacity = '1';
            layer.style.transform = 'translateX(0)';
          }, index * 150);
        });
        layerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var layerContainer = document.querySelector('.image-layers');
  if (layerContainer) {
    imageLayers.forEach(function(layer) {
      layer.style.opacity = '0';
      layer.style.transform = 'translateX(-15px)';
      layer.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    layerObserver.observe(layerContainer);
  }

  // --- CI/CD Pipeline Animation ---
  var pipelineSteps = document.querySelectorAll('#cicdPipeline .pipeline-step');
  var pipelineArrows = document.querySelectorAll('#cicdPipeline .pipeline-arrow');
  var pipelineObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        pipelineSteps.forEach(function(step, i) {
          allElements.push(step);
          if (pipelineArrows[i]) allElements.push(pipelineArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) scale(1)';
          }, index * 150);
        });

        pipelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var cicdPipeline = document.getElementById('cicdPipeline');
  if (cicdPipeline) {
    pipelineSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateY(10px) scale(0.95)';
      step.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    pipelineArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transition = 'opacity 0.3s ease';
    });
    pipelineObserver.observe(cicdPipeline);
  }

  // --- Deploy Flow Steps Animation ---
  var deploySteps = document.querySelectorAll('#deployFlow .deploy-step');
  var deployArrows = document.querySelectorAll('#deployFlow .deploy-arrow');
  var deployObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        deploySteps.forEach(function(step, i) {
          allElements.push(step);
          if (deployArrows[i]) allElements.push(deployArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, index * 150);
        });

        deployObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  var deployFlow = document.getElementById('deployFlow');
  if (deployFlow) {
    deploySteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateY(15px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    deployArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transform = 'translateY(10px)';
      arrow.style.transition = 'all 0.3s ease';
    });
    deployObserver.observe(deployFlow);
  }

  // --- Failure Scenario Animation ---
  var failureSteps = document.querySelectorAll('.failure-step');
  var failureObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        failureSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 200);
        });
        failureObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var failureScenario = document.querySelector('.failure-scenario');
  if (failureScenario) {
    failureSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    failureObserver.observe(failureScenario);
  }

  // --- Zero Downtime Timeline Animation ---
  var timelineSegments = document.querySelectorAll('.timeline-segment');
  var timelineObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        timelineSegments.forEach(function(seg, index) {
          setTimeout(function() {
            seg.style.opacity = '1';
            seg.style.transform = 'scaleX(1)';
          }, index * 300);
        });
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var zeroDowntime = document.querySelector('.zero-downtime');
  if (zeroDowntime) {
    timelineSegments.forEach(function(seg) {
      seg.style.opacity = '0';
      seg.style.transform = 'scaleX(0)';
      seg.style.transformOrigin = 'left center';
      seg.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    timelineObserver.observe(zeroDowntime);
  }

})();
