/* ============================================
   DIAGRAMS: Data Layer
   JOIN diagram, cache flow, embedding viz, speed bars
   ============================================ */

(function() {
  'use strict';

  // --- Speed Bar Chart Animation ---
  var speedBars = document.querySelectorAll('.speed-bar-fill');
  var speedObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        speedBars.forEach(function(bar, index) {
          setTimeout(function() {
            bar.classList.add('animated');
          }, index * 200);
        });
        speedObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var speedChart = document.querySelector('.speed-chart');
  if (speedChart) {
    speedObserver.observe(speedChart);
  }

  // --- Cache Flow Animation ---
  var cacheSteps = document.querySelectorAll('#cacheFlow .cache-flow-step, #cacheFlow .cache-flow-branch, #cacheFlow .cache-flow-arrow');
  var cacheObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        cacheSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
          }, index * 200);
        });
        cacheObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var cacheFlow = document.getElementById('cacheFlow');
  if (cacheFlow) {
    cacheSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateY(10px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    cacheObserver.observe(cacheFlow);
  }

  // --- RAG Pipeline Animation ---
  var ragStages = document.querySelectorAll('#ragPipeline .rag-stage');
  var ragArrows = document.querySelectorAll('#ragPipeline .rag-arrow');
  var ragObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        ragStages.forEach(function(stage, i) {
          allElements.push(stage);
          if (ragArrows[i]) allElements.push(ragArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) scale(1)';
          }, index * 150);
        });

        ragObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var ragPipeline = document.getElementById('ragPipeline');
  if (ragPipeline) {
    ragStages.forEach(function(stage) {
      stage.style.opacity = '0';
      stage.style.transform = 'translateY(10px) scale(0.95)';
      stage.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    ragArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transition = 'opacity 0.3s ease';
    });
    ragObserver.observe(ragPipeline);
  }

  // --- Database Types Grid Stagger ---
  var dbCards = document.querySelectorAll('.db-type-card');
  var dbObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        dbCards.forEach(function(card, index) {
          setTimeout(function() {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, index * 80);
        });
        dbObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  var dbGrid = document.querySelector('.db-types-grid');
  if (dbGrid) {
    dbCards.forEach(function(card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(10px) scale(0.95)';
      card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    dbObserver.observe(dbGrid);
  }

  // --- JOIN Diagram Highlight Animation ---
  var joinRows = document.querySelectorAll('.join-table-row');
  var joinObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          joinRows.forEach(function(row) {
            if (row.classList.contains('join-highlight')) {
              row.style.background = 'rgba(0, 212, 255, 0.1)';
            }
          });
        }, 600);
        joinObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var joinDiagram = document.querySelector('.join-diagram');
  if (joinDiagram) {
    joinObserver.observe(joinDiagram);
  }

  // --- Scatter Plot Animation ---
  var scatterPoints = document.querySelectorAll('.scatter-point');
  var scatterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        scatterPoints.forEach(function(point, index) {
          setTimeout(function() {
            point.style.opacity = '1';
            point.style.transform = 'scale(1)';
          }, index * 60);
        });
        scatterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var scatterPlot = document.querySelector('.scatter-plot');
  if (scatterPlot) {
    scatterPoints.forEach(function(point) {
      point.style.opacity = '0';
      point.style.transform = 'scale(0)';
      point.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    scatterObserver.observe(scatterPlot);
  }

})();
