/* ============================================
   UNDERSTANDING MY STACK - App Logic
   Navigation, scroll handling, reveal animations
   ============================================ */

(function() {
  'use strict';

  // --- Scroll Progress Bar ---
  const progressBar = document.getElementById('progressBar');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }

  // --- Active Nav Link (Scroll Spy) ---
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(function(section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.id;

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function(link) {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // --- Scroll Reveal ---
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(function(el) {
    revealObserver.observe(el);
  });

  // --- Mobile Nav Toggle ---
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  if (navToggle) {
    navToggle.addEventListener('click', function() {
      navLinksContainer.classList.toggle('open');
    });

    // Close mobile nav on link click
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        navLinksContainer.classList.remove('open');
      });
    });
  }

  // --- File Tab Switching ---
  const fileTabs = document.querySelectorAll('.file-tab');

  fileTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      const target = this.getAttribute('data-target');

      // Update active tab
      fileTabs.forEach(function(t) { t.classList.remove('active'); });
      this.classList.add('active');

      // Show target content
      document.querySelectorAll('.file-content').forEach(function(content) {
        content.classList.add('hidden');
      });
      var targetEl = document.getElementById(target);
      if (targetEl) {
        targetEl.classList.remove('hidden');
      }
    });
  });

  // --- Smooth Scroll for Nav Links ---
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      var targetId = this.getAttribute('href').substring(1);
      var targetEl = document.getElementById(targetId);
      if (targetEl) {
        var offset = 70; // nav height
        var top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // --- Nav hide on scroll down, show on scroll up ---
  var lastScrollY = 0;
  var nav = document.getElementById('nav');
  var navHidden = false;

  function handleNavVisibility() {
    var currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 200 && !navHidden) {
      nav.style.transform = 'translateY(-100%)';
      navHidden = true;
    } else if (currentScrollY < lastScrollY && navHidden) {
      nav.style.transform = 'translateY(0)';
      navHidden = false;
    }

    lastScrollY = currentScrollY;
  }

  // --- Throttled scroll handler ---
  var scrollTicking = false;

  function onScroll() {
    if (!scrollTicking) {
      requestAnimationFrame(function() {
        updateProgress();
        updateActiveNav();
        handleNavVisibility();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // --- Counter Animation for Stats ---
  function animateCounters() {
    var stats = document.querySelectorAll('.stat-value');
    stats.forEach(function(stat) {
      var target = parseInt(stat.textContent, 10);
      if (isNaN(target)) return;

      var current = 0;
      var increment = Math.max(1, Math.floor(target / 30));
      var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        stat.textContent = current;
      }, 40);
    });
  }

  // Animate counters when hero is visible
  var heroObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCounters();
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  var heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    heroObserver.observe(heroStats);
  }

  // --- SSH Handshake Animation ---
  var sshSteps = document.querySelectorAll('.ssh-step');
  var sshObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        sshSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 300);
        });
        sshObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var sshHandshake = document.getElementById('sshHandshake');
  if (sshHandshake) {
    sshSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    sshObserver.observe(sshHandshake);
  }

  // --- DNS Chain Animation ---
  var dnsSteps = document.querySelectorAll('.dns-step');
  var dnsArrows = document.querySelectorAll('.dns-arrow');
  var dnsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        dnsSteps.forEach(function(step, i) {
          allElements.push(step);
          if (dnsArrows[i]) allElements.push(dnsArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, index * 200);
        });

        var dnsFinal = document.querySelector('.dns-final');
        if (dnsFinal) {
          setTimeout(function() {
            dnsFinal.style.opacity = '1';
            dnsFinal.style.transform = 'translateY(0)';
          }, allElements.length * 200);
        }

        dnsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var dnsSimulation = document.getElementById('dnsSimulation');
  if (dnsSimulation) {
    dnsSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateY(10px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    dnsArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transform = 'translateY(10px)';
      arrow.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    var dnsFinal = document.querySelector('.dns-final');
    if (dnsFinal) {
      dnsFinal.style.opacity = '0';
      dnsFinal.style.transform = 'translateY(10px)';
      dnsFinal.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }
    dnsObserver.observe(dnsSimulation);
  }

  // --- TLS Handshake Animation ---
  var tlsSteps = document.querySelectorAll('.tls-step');
  var tlsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        tlsSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 350);
        });
        tlsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var tlsHandshake = document.getElementById('tlsHandshake');
  if (tlsHandshake) {
    tlsSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    tlsObserver.observe(tlsHandshake);
  }

  // --- Claude Flow Animation ---
  var claudeFlowSteps = document.querySelectorAll('.claude-flow-step');
  var claudeFlowArrows = document.querySelectorAll('.claude-flow-arrow');
  var claudeObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        claudeFlowSteps.forEach(function(step, i) {
          allElements.push(step);
          if (claudeFlowArrows[i]) allElements.push(claudeFlowArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, index * 200);
        });

        claudeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var claudeArch = document.getElementById('claudeArchitecture');
  if (claudeArch) {
    claudeFlowSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateY(15px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    claudeFlowArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transition = 'opacity 0.3s ease';
    });
    claudeObserver.observe(claudeArch);
  }

  // --- Localhost Flow Steps Animation ---
  var localhostSteps = document.querySelectorAll('#localhostFlow .flow-step');
  var localhostObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        localhostSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 200);
        });
        localhostObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var localhostFlow = document.getElementById('localhostFlow');
  if (localhostFlow) {
    localhostSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    localhostObserver.observe(localhostFlow);
  }

  // --- Workflow Steps Animation ---
  var workflowSteps = document.querySelectorAll('.workflow-step');
  var workflowObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        workflowSteps.forEach(function(step, index) {
          setTimeout(function() {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, index * 150);
        });
        workflowObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var workflowContainer = document.querySelector('.workflow-steps');
  if (workflowContainer) {
    workflowSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-10px)';
      step.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    workflowObserver.observe(workflowContainer);
  }

  // --- Agentic Loop Animation ---
  var loopSteps = document.querySelectorAll('.loop-step');
  var loopArrows = document.querySelectorAll('.loop-arrow');
  var loopObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var allElements = [];
        loopSteps.forEach(function(step, i) {
          allElements.push(step);
          if (loopArrows[i]) allElements.push(loopArrows[i]);
        });

        allElements.forEach(function(el, index) {
          setTimeout(function() {
            el.style.opacity = '1';
            el.style.transform = 'scale(1)';
          }, index * 200);
        });

        var loopReturn = document.querySelector('.loop-return');
        if (loopReturn) {
          setTimeout(function() {
            loopReturn.style.opacity = '1';
          }, allElements.length * 200 + 200);
        }

        loopObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var agenticLoop = document.getElementById('agenticLoop');
  if (agenticLoop) {
    loopSteps.forEach(function(step) {
      step.style.opacity = '0';
      step.style.transform = 'scale(0.9)';
      step.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    loopArrows.forEach(function(arrow) {
      arrow.style.opacity = '0';
      arrow.style.transition = 'opacity 0.3s ease';
    });
    var loopReturn = document.querySelector('.loop-return');
    if (loopReturn) {
      loopReturn.style.opacity = '0';
      loopReturn.style.transition = 'opacity 0.5s ease';
    }
    loopObserver.observe(agenticLoop);
  }

  // --- MCP Server Grid Stagger ---
  var mcpServers = document.querySelectorAll('.mcp-server');
  var mcpObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        mcpServers.forEach(function(server, index) {
          setTimeout(function() {
            server.style.opacity = '1';
            server.style.transform = 'translateY(0) scale(1)';
          }, index * 50);
        });
        mcpObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  var mcpGrid = document.querySelector('.mcp-server-grid');
  if (mcpGrid) {
    mcpServers.forEach(function(server) {
      server.style.opacity = '0';
      server.style.transform = 'translateY(10px) scale(0.95)';
      server.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    mcpObserver.observe(mcpGrid);
  }

  // --- Card Glow Mouse Tracking ---
  var glowCards = document.querySelectorAll('.arch-machine, .feature-card, .ip-card');
  glowCards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = this.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.setProperty('--mouse-x', x + '%');
      this.style.setProperty('--mouse-y', y + '%');
    });
  });

  // --- Initial calls ---
  updateProgress();
  updateActiveNav();

})();
