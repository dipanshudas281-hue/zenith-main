(() => {
  'use strict';

  /* ==========================================================================
     1. Floating Pill Header, Scroll Spy & Mobile Drawer
     ========================================================================== */
  const floatingNav = document.querySelector('.floating-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = Array.from(document.querySelectorAll('main section[id]'));

  const updateHeaderState = () => {
    if (floatingNav) {
      floatingNav.classList.toggle('is-scrolled', window.scrollY > 18);
    }
    if (window.scrollY < 260) {
      navLinks.forEach((link) => link.classList.remove('is-active'));
    }
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  document.querySelectorAll('a[href="#top"]').forEach((brandLink) => {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navLinks.forEach((link) => link.classList.remove('is-active'));
    });
  });

  const closeMobileNav = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((item) => {
      item.addEventListener('click', closeMobileNav);
    });
  }

  document.querySelectorAll('[data-focus-kickoff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileNav();
      const nameInput = document.getElementById('kickoff-name');
      if (nameInput) setTimeout(() => nameInput.focus(), 420);
    });
  });

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    observedSections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ==========================================================================
     2. Porcelain-Ice 5-Market Bento Filter Bar
     ========================================================================== */
  const filterPills = Array.from(document.querySelectorAll('[data-market-filter]'));
  const bentoGrid = document.getElementById('bento-grid');
  const bentoCards = Array.from(document.querySelectorAll('.bento-card'));
  const portfolioCount = document.getElementById('portfolio-count');

  const applyMarketFilter = (market) => {
    let visible = 0;
    bentoCards.forEach((card) => {
      const match = market === 'ALL' || card.getAttribute('data-market') === market;
      card.classList.toggle('is-hidden', !match);
      if (match) visible += 1;
    });

    if (bentoGrid) {
      bentoGrid.classList.toggle('is-single-filtered', visible === 1);
    }
    if (portfolioCount) {
      portfolioCount.textContent = `SHOWING ${visible} OF ${bentoCards.length} BUILDS`;
    }

    filterPills.forEach((pill) => {
      const selected = pill.getAttribute('data-market-filter') === market;
      pill.classList.toggle('is-active', selected);
      pill.setAttribute('aria-selected', String(selected));
    });
  };

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      applyMarketFilter(pill.getAttribute('data-market-filter') || 'ALL');
    });
  });

  /* ==========================================================================
     3. Interactive Agency Revenue Lift Simulator (Glowing Sky-Blue Sliders)
     ========================================================================== */
  const spendNum = document.getElementById('sim-spend-num');
  const spendRange = document.getElementById('sim-spend-range');
  const acvNum = document.getElementById('sim-acv-num');
  const acvRange = document.getElementById('sim-acv-range');
  const liftNum = document.getElementById('sim-lift-num');
  const liftRange = document.getElementById('sim-lift-range');
  const simPackage = document.getElementById('sim-package');
  const simCpc = document.getElementById('sim-cpc');

  const outMonthlyGain = document.getElementById('sim-monthly-gain');
  const outFormulaCaption = document.getElementById('sim-formula-caption');
  const outAnnualGain = document.getElementById('sim-annual-gain');
  const outWeek1Gain = document.getElementById('sim-week1-gain');
  const outExtraClients = document.getElementById('sim-extra-clients');
  const outPaybackDays = document.getElementById('sim-payback-days');
  const outPaybackPill = document.getElementById('sim-payback-pill');
  const outBaseRev = document.getElementById('sim-baseline-rev');
  const outProjRev = document.getElementById('sim-projected-rev');
  const outNewCvrLbl = document.getElementById('sim-new-cvr-lbl');
  const outBaseBar = document.getElementById('sim-base-bar');
  const outProjBar = document.getElementById('sim-proj-bar');

  const fmtUSD = (val) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Math.round(val));

  const clampNum = (value, min, max, fallback) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };

  const updateSliderTrack = (rangeEl) => {
    if (!rangeEl) return;
    const min = Number(rangeEl.min) || 0;
    const max = Number(rangeEl.max) || 100;
    const val = Number(rangeEl.value) || min;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    rangeEl.style.setProperty('--fill-pct', `${pct.toFixed(1)}%`);
  };

  const computeLiftSimulation = (adSpend, acv, liftPct, packagePrice, cpc, baselineCvrPct = 2.0) => {
    const clicks = adSpend / cpc;
    const extraClients = clicks * (liftPct / 100);
    const monthlyGain = extraClients * acv;
    const annualGain = monthlyGain * 12;
    const week1Gain = monthlyGain * (7 / 30);
    const baselineRevenue = clicks * (baselineCvrPct / 100) * acv;
    const projectedRevenue = baselineRevenue + monthlyGain;
    const dailyGain = monthlyGain / 30;
    const paybackDays = dailyGain > 0 ? Math.max(1, Math.ceil(packagePrice / dailyGain)) : 999;
    const newCvrPct = baselineCvrPct + liftPct;

    return {
      clicks,
      extraClients,
      monthlyGain,
      annualGain,
      week1Gain,
      baselineRevenue,
      projectedRevenue,
      paybackDays,
      newCvrPct,
    };
  };

  const renderSimulator = () => {
    if (!spendNum || !acvNum || !liftNum) return;

    const adSpend = clampNum(spendNum.value, 500, 100000, 5000);
    const acv = clampNum(acvNum.value, 100, 100000, 2500);
    const liftPct = clampNum(liftNum.value, 0.2, 10, 1.5);
    const pkgPrice = Number(simPackage ? simPackage.value : 850) || 850;
    const cpc = Number(simCpc ? simCpc.value : 5) || 5;

    const sim = computeLiftSimulation(adSpend, acv, liftPct, pkgPrice, cpc);

    outMonthlyGain.textContent = `+${fmtUSD(sim.monthlyGain)}`;
    outFormulaCaption.textContent = `${Math.round(sim.clicks).toLocaleString(
      'en-US'
    )} monthly clicks at $${cpc} CPC with a +${liftPct.toFixed(1)}% conversion lift (+${sim.extraClients.toFixed(1)} booked clients/mo).`;

    outAnnualGain.textContent = `+${fmtUSD(sim.annualGain)}`;
    outWeek1Gain.textContent = `+${fmtUSD(sim.week1Gain)}`;
    outExtraClients.textContent = `+${sim.extraClients.toFixed(1)}`;
    outPaybackDays.textContent =
      sim.paybackDays === 1 ? '~1 Day' : sim.paybackDays > 90 ? '90+ Days' : `~${sim.paybackDays} Days`;

    if (outPaybackPill) {
      if (sim.paybackDays <= 7) {
        outPaybackPill.textContent = 'PAYS BACK IN WEEK 1';
        outPaybackPill.classList.remove('is-muted');
      } else {
        outPaybackPill.textContent = `PAYBACK IN ~${sim.paybackDays} DAYS`;
        outPaybackPill.classList.add('is-muted');
      }
    }

    outNewCvrLbl.textContent = `${sim.newCvrPct.toFixed(1)}%`;
    outBaseRev.textContent = `${fmtUSD(sim.baselineRevenue)} / mo`;
    outProjRev.textContent = `${fmtUSD(sim.projectedRevenue)} / mo`;

    const baseRatio = sim.projectedRevenue > 0 ? Math.max(8, (sim.baselineRevenue / sim.projectedRevenue) * 100) : 50;
    outBaseBar.style.width = `${baseRatio.toFixed(1)}%`;
    outProjBar.style.width = '100%';

    updateSliderTrack(spendRange);
    updateSliderTrack(acvRange);
    updateSliderTrack(liftRange);
  };

  const bindRangePair = (rangeEl, numEl, min, max) => {
    if (!rangeEl || !numEl) return;
    rangeEl.addEventListener('input', () => {
      numEl.value = rangeEl.value;
      renderSimulator();
    });
    numEl.addEventListener('input', () => {
      const val = Number(numEl.value);
      if (Number.isFinite(val)) {
        rangeEl.value = String(Math.min(max, Math.max(min, val)));
      }
      renderSimulator();
    });
  };

  bindRangePair(spendRange, spendNum, 1000, 50000);
  bindRangePair(acvRange, acvNum, 250, 25000);
  bindRangePair(liftRange, liftNum, 0.5, 5.0);

  if (simPackage) simPackage.addEventListener('change', renderSimulator);
  if (simCpc) simCpc.addEventListener('change', renderSimulator);
  renderSimulator();

  /* ==========================================================================
     4. Interactive Live Industry Demo Modal (All 5 Global Market Demos)
     ========================================================================== */
  const demoModal = document.getElementById('demo-modal');
  const demoModalMarket = document.getElementById('demo-modal-market');
  const demoModalTitle = document.getElementById('demo-modal-title');
  const demoUrlPill = document.getElementById('demo-url-pill');
  const demoOpenLiveLink = document.getElementById('demo-open-live-link');
  const demoRenderArea = document.getElementById('demo-render-area');
  const demoFooterNote = document.getElementById('demo-footer-note');
  const demoBrowserWindow = document.getElementById('demo-browser-window');
  const closeDemoBtn = document.getElementById('close-demo-modal');
  const buildSimilarBtn = document.getElementById('demo-build-similar-btn');
  const vpBtns = Array.from(document.querySelectorAll('[data-vp]'));

  let activeDemoMarketOption = 'US • USD';

  const DEMOS = {
    dental: {
      marketTag: '🌐 GLOBAL • AI PRODUCT',
      marketOption: 'Multi-Market Global',
      title: 'SmileCare AI — 24/7 Dental AI Receptionist',
      subdomain: 'dental.zenithlocalmedia.com',
      url: 'https://dental.zenithlocalmedia.com',
      footerNote: '24/7 AI dental clinic receptionist synced live with services, pricing, and insurance knowledge base.',
      theme: 'demo-theme-light',
      accentColor: '#0F766E',
      kicker: 'DENTAL STUDIO EDITION · 24/7 LIVE AI AGENT',
      heroHeading: 'Never Miss Another New-Patient Call or After-Hours Booking.',
      heroDesc:
        'Answers treatment pricing, insurance eligibility, and office-hour questions instantly—and books qualified visits straight into your calendar.',
      badges: ['24/7 LIVE CHAT', 'SYNCED KNOWLEDGE BASE', 'AUTO LEAD BOOKING'],
      renderCalculator(container) {
        container.innerHTML = `
          <h4>Missed-Call Recovery &amp; AI Booking ROI (USD $)</h4>
          <div class="demo-input-row">
            <label for="den-calls">Missed Calls / Inquiries Per Week <span id="den-calls-val">18</span></label>
            <input type="range" id="den-calls" min="5" max="60" step="1" value="18" />
          </div>
          <div class="demo-input-row">
            <label for="den-value">Avg. New Patient Value</label>
            <select id="den-value">
              <option value="850">General Dentistry ($850 LTV)</option>
              <option value="1800" selected>Cosmetic / Whitening ($1,800 LTV)</option>
              <option value="4200">Implants / Aligners ($4,200 LTV)</option>
            </select>
          </div>
          <div class="demo-result-box">
            <span class="demo-result-label">RECOVERED MONTHLY PATIENT REVENUE (35% BOOKED)</span>
            <div class="demo-result-val" id="den-rev">+$45,360 / mo</div>
            <p class="demo-result-sub" id="den-sub">Est. 25.2 additional patients booked monthly from after-hours &amp; missed inquiries.</p>
          </div>
        `;
        const callsInput = container.querySelector('#den-calls');
        const valSelect = container.querySelector('#den-value');
        const update = () => {
          const weeklyCalls = Number(callsInput.value);
          const ltv = Number(valSelect.value);
          container.querySelector('#den-calls-val').textContent = String(weeklyCalls);
          const monthlyPatients = weeklyCalls * 4 * 0.35;
          const monthlyRev = Math.round(monthlyPatients * ltv);
          container.querySelector('#den-rev').textContent = `+$${monthlyRev.toLocaleString('en-US')} / mo`;
          container.querySelector('#den-sub').textContent =
            `Est. ${monthlyPatients.toFixed(1)} additional patients booked monthly from after-hours & missed inquiries.`;
        };
        callsInput.addEventListener('input', update);
        valSelect.addEventListener('change', update);
        update();
      },
    },
    solaris: {
      marketTag: '🇺🇸 MIAMI, US • USD $',
      marketOption: 'US • USD',
      title: 'SOLARIS — Luxury Athletic & Recovery Club',
      subdomain: 'miami.zenithlocalmedia.com',
      url: 'https://miami.zenithlocalmedia.com',
      footerNote: 'Executive wellness positioning + interactive membership & recovery ROI calculator.',
      theme: 'demo-theme-dark',
      accentColor: '#38BDF8',
      kicker: 'BRICKELL, MIAMI · FOUNDING 150 COHORT',
      heroHeading: 'Private Contrast Therapy, Hyperbaric & Strength Under One Roof.',
      heroDesc:
        'Replace four separate Miami wellness subscriptions with one private athletic recovery sanctuary.',
      badges: ['FOUNDER RATE LOCKED', 'DEXA & VO2 LABS', 'CONCIERGE ONBOARDING'],
      renderCalculator(container) {
        container.innerHTML = `
          <h4>Membership &amp; Recovery ROI Calculator (USD $)</h4>
          <div class="demo-input-row">
            <label for="sol-sessions">Recovery Sessions / Month <span id="sol-sessions-val">12</span></label>
            <input type="range" id="sol-sessions" min="4" max="24" step="1" value="12" />
          </div>
          <div class="demo-input-row">
            <label for="sol-tier">Membership Tier</label>
            <select id="sol-tier">
              <option value="420" selected>Executive All-Access ($420/mo)</option>
              <option value="650">Private Lab + Concierge ($650/mo)</option>
            </select>
          </div>
          <div class="demo-result-box">
            <span class="demo-result-label">ANNUAL SAVINGS VS. UNBUNDLED STUDIOS</span>
            <div class="demo-result-val" id="sol-savings">+$6,720 / yr</div>
            <p class="demo-result-sub" id="sol-sub">Unbundled Brickell retail value: $980/mo vs $420/mo Solaris membership.</p>
          </div>
        `;
        const sessionsInput = container.querySelector('#sol-sessions');
        const tierSelect = container.querySelector('#sol-tier');
        const update = () => {
          const sessions = Number(sessionsInput.value);
          const tier = Number(tierSelect.value);
          container.querySelector('#sol-sessions-val').textContent = String(sessions);
          const retailCost = sessions * 72 + 116;
          const annualDiff = Math.max(0, (retailCost - tier) * 12);
          container.querySelector('#sol-savings').textContent = `+$${annualDiff.toLocaleString('en-US')} / yr`;
          container.querySelector('#sol-sub').textContent =
            `Unbundled Miami studio cost: $${retailCost.toLocaleString('en-US')}/mo vs $${tier}/mo Solaris rate.`;
        };
        sessionsInput.addEventListener('input', update);
        tierSelect.addEventListener('change', update);
        update();
      },
    },
    liffey: {
      marketTag: '🇮🇪 DUBLIN, EU • EUR €',
      marketOption: 'Europe • EUR',
      title: 'LIFFEY SYSTEMS — Enterprise AI & Cloud Governance',
      subdomain: 'dublin.zenithlocalmedia.com',
      url: 'https://dublin.zenithlocalmedia.com',
      footerNote: 'EU regulatory compliance architecture + interactive FinOps cloud savings modeler.',
      theme: 'demo-theme-dark',
      accentColor: '#60A5FA',
      kicker: 'DUBLIN · EU AI ACT & DORA COMPLIANCE',
      heroHeading: 'Cut Sovereign Cloud Waste by 24% While Staying EU AI Act Audit-Ready.',
      heroDesc:
        'Automated policy enforcement, GDPR telemetry residency, and real-time GPU cluster cost governance across AWS & Azure EU regions.',
      badges: ['EU AI ACT READY', 'ISO-27001 CERTIFIED', 'DORA RESILIENCE'],
      renderCalculator(container) {
        container.innerHTML = `
          <h4>Enterprise FinOps Savings Modeler (EUR €)</h4>
          <div class="demo-input-row">
            <label for="lif-spend">Monthly EU Cloud &amp; GPU Spend <span id="lif-spend-val">€65,000</span></label>
            <input type="range" id="lif-spend" min="15000" max="250000" step="5000" value="65000" />
          </div>
          <div class="demo-input-row">
            <label for="lif-cluster">Governance Scope</label>
            <select id="lif-cluster">
              <option value="0.24" selected>Multi-Region AI + FinOps (24% avg. cut)</option>
              <option value="0.19">Core Cloud Compliance (19% avg. cut)</option>
              <option value="0.31">LLM Inference Optimization (31% avg. cut)</option>
            </select>
          </div>
          <div class="demo-result-box">
            <span class="demo-result-label">ESTIMATED ANNUAL FINOPS SAVINGS</span>
            <div class="demo-result-val" id="lif-savings">€187,200 / yr</div>
            <p class="demo-result-sub" id="lif-sub">€15,600/mo reclaimed with automated sovereign guardrails.</p>
          </div>
        `;
        const spendInput = container.querySelector('#lif-spend');
        const scopeSelect = container.querySelector('#lif-cluster');
        const update = () => {
          const spend = Number(spendInput.value);
          const rate = Number(scopeSelect.value);
          container.querySelector('#lif-spend-val').textContent = `€${spend.toLocaleString('en-US')}`;
          const monthlySave = Math.round(spend * rate);
          const annualSave = monthlySave * 12;
          container.querySelector('#lif-savings').textContent = `€${annualSave.toLocaleString('en-US')} / yr`;
          container.querySelector('#lif-sub').textContent =
            `€${monthlySave.toLocaleString('en-US')}/mo reclaimed with automated sovereign guardrails.`;
        };
        spendInput.addEventListener('input', update);
        scopeSelect.addEventListener('change', update);
        update();
      },
    },
    aurelia: {
      marketTag: '🇦🇪 DUBAI, UAE • AED',
      marketOption: 'UAE • AED',
      title: 'AURELIA ESTATES — DIFC Waterfront Real Estate',
      subdomain: 'dubai.zenithlocalmedia.com',
      url: 'https://dubai.zenithlocalmedia.com',
      footerNote: '10-Year UAE Golden Visa funnel + multi-currency AED/USD/EUR off-plan yield calculator.',
      theme: 'demo-theme-dark',
      accentColor: '#FCD34D',
      kicker: 'DIFC · DUBAI WATERFRONT RESIDENCES',
      heroHeading: 'Tax-Free Waterfront Yields With 10-Year UAE Golden Visa Eligibility.',
      heroDesc:
        'Direct developer allocation in DIFC & Dubai Creek Harbour with 60/40 post-handover schedules and RERA escrow protection.',
      badges: ['RERA ESCROW VERIFIED', '0% INCOME TAX', '10-YR GOLDEN VISA'],
      renderCalculator(container) {
        container.innerHTML = `
          <h4>Multi-Currency Off-Plan Yield Calculator</h4>
          <div class="demo-input-row">
            <label for="aur-price">Residence Price <span id="aur-price-val">AED 2,800,000</span></label>
            <input type="range" id="aur-price" min="1400000" max="12000000" step="200000" value="2800000" />
          </div>
          <div class="demo-input-row">
            <label for="aur-currency">Display Currency</label>
            <select id="aur-currency">
              <option value="AED" selected>AED (UAE Dirham)</option>
              <option value="USD">USD (US Dollar)</option>
              <option value="EUR">EUR (Euro)</option>
            </select>
          </div>
          <div class="demo-result-box">
            <span class="demo-result-label">ESTIMATED ANNUAL NET RENTAL INCOME (8.4%)</span>
            <div class="demo-result-val" id="aur-yield">AED 235,200 / yr</div>
            <p class="demo-result-sub" id="aur-visa">10-Year UAE Golden Visa: QUALIFIED (Exceeds AED 2.0M threshold).</p>
          </div>
        `;
        const priceInput = container.querySelector('#aur-price');
        const currSelect = container.querySelector('#aur-currency');
        const rates = { AED: 1, USD: 0.27229, EUR: 0.251 };
        const symbols = { AED: 'AED ', USD: '$', EUR: '€' };
        const update = () => {
          const aedPrice = Number(priceInput.value);
          const cur = currSelect.value;
          const converted = Math.round(aedPrice * rates[cur]);
          const netYield = Math.round(converted * 0.084);
          container.querySelector('#aur-price-val').textContent = `${symbols[cur]}${converted.toLocaleString('en-US')}`;
          container.querySelector('#aur-yield').textContent = `${symbols[cur]}${netYield.toLocaleString('en-US')} / yr`;
          container.querySelector('#aur-visa').textContent =
            aedPrice >= 2000000
              ? '10-Year UAE Golden Visa: QUALIFIED (Exceeds AED 2.0M threshold).'
              : '2-Year Investor Visa eligible (AED 2.0M+ required for 10-Yr Golden Visa).';
        };
        priceInput.addEventListener('input', update);
        currSelect.addEventListener('change', update);
        update();
      },
    },
    harbour: {
      marketTag: '🇦🇺 SYDNEY, AU • AUD $',
      marketOption: 'Australia • AUD',
      title: 'HARBOUR SMILE — Private Cosmetic & Implant Dentistry',
      subdomain: 'sydney.zenithlocalmedia.com',
      url: 'https://sydney.zenithlocalmedia.com',
      footerNote: 'AHPRA-compliant clinical trust layout + HICAPS weekly payment planner.',
      theme: 'demo-theme-light',
      accentColor: '#0F766E',
      kicker: 'DOUBLE BAY, SYDNEY · AHPRA REGISTERED CLINICIANS',
      heroHeading: 'Digital Smile Design & Titanium Implants With Transparent Weekly Plans.',
      heroDesc:
        '3D CBCT diagnostics, hand-layered porcelain veneers, and same-day HICAPS health fund rebates in Double Bay.',
      badges: ['AHPRA COMPLIANT', 'HICAPS ON-THE-SPOT', '0% INTEREST PLANS'],
      renderCalculator(container) {
        container.innerHTML = `
          <h4>HICAPS &amp; Weekly Payment Planner (AUD $)</h4>
          <div class="demo-input-row">
            <label for="har-plan">Treatment Plan Value <span id="har-plan-val">AUD $7,200</span></label>
            <input type="range" id="har-plan" min="2000" max="24000" step="400" value="7200" />
          </div>
          <div class="demo-input-row">
            <label for="har-term">Repayment Term (0% Interest)</label>
            <select id="har-term">
              <option value="52">12 Months (52 weeks)</option>
              <option value="104" selected>24 Months (104 weeks)</option>
              <option value="156">36 Months (156 weeks)</option>
            </select>
          </div>
          <div class="demo-result-box">
            <span class="demo-result-label">ESTIMATED WEEKLY REPAYMENT (AFTER HICAPS EST.)</span>
            <div class="demo-result-val" id="har-weekly">AUD $62 / wk</div>
            <p class="demo-result-sub" id="har-sub">Net balance AUD $6,408 after est. $792 HICAPS rebate over 104 weeks.</p>
          </div>
        `;
        const planInput = container.querySelector('#har-plan');
        const termSelect = container.querySelector('#har-term');
        const update = () => {
          const total = Number(planInput.value);
          const weeks = Number(termSelect.value);
          const hicapsRebate = Math.min(1200, Math.round(total * 0.11));
          const netBalance = Math.max(0, total - hicapsRebate);
          const weekly = Math.round(netBalance / weeks);
          container.querySelector('#har-plan-val').textContent = `AUD $${total.toLocaleString('en-US')}`;
          container.querySelector('#har-weekly').textContent = `AUD $${weekly} / wk`;
          container.querySelector('#har-sub').textContent =
            `Net balance AUD $${netBalance.toLocaleString('en-US')} after est. $${hicapsRebate} HICAPS rebate over ${weeks} weeks.`;
        };
        planInput.addEventListener('input', update);
        termSelect.addEventListener('change', update);
        update();
      },
    },
    northline: {
      marketTag: '🇨🇦 TORONTO, CA • CAD $',
      marketOption: 'Canada • CAD',
      title: 'NORTHLINE BUILD — Custom Home Renovations',
      subdomain: 'toronto.zenithlocalmedia.com',
      url: 'https://toronto.zenithlocalmedia.com',
      footerNote: 'Tarion design-build showcase + GTA laneway suite rental ROI estimator.',
      theme: 'demo-theme-dark',
      accentColor: '#7DD3FC',
      kicker: 'TORONTO & GTA · TARION REGISTERED BUILDER',
      heroHeading: 'Turn Your Toronto Laneway Into a Cash-Flowing Architectural Suite.',
      heroDesc:
        'Fixed-price design-build engineering, City of Toronto permit management, and 7-year Tarion structural warranty coverage.',
      badges: ['TARION CERTIFIED', 'FIXED-PRICE CONTRACT', 'PERMITS INCLUDED'],
      renderCalculator(container) {
        container.innerHTML = `
          <h4>GTA Laneway Suite Rental ROI Estimator (CAD $)</h4>
          <div class="demo-input-row">
            <label for="nor-sqft">Suite Footprint <span id="nor-sqft-val">750 sq ft (2-Bed)</span></label>
            <input type="range" id="nor-sqft" min="450" max="1100" step="50" value="750" />
          </div>
          <div class="demo-input-row">
            <label for="nor-district">Toronto Neighbourhood Tier</label>
            <select id="nor-district">
              <option value="4.6" selected>Annex / Trinity Bellwoods / Rosedale</option>
              <option value="4.1">Leslieville / High Park / Danforth</option>
              <option value="3.7">Etobicoke / North York / Scarborough</option>
            </select>
          </div>
          <div class="demo-result-box">
            <span class="demo-result-label">ESTIMATED GROSS RENTAL INCOME</span>
            <div class="demo-result-val" id="nor-rent">CAD $3,450 / mo</div>
            <p class="demo-result-sub" id="nor-sub">CAD $41,400/yr rental yield + est. +$408,750 GTA equity lift.</p>
          </div>
        `;
        const sqftInput = container.querySelector('#nor-sqft');
        const distSelect = container.querySelector('#nor-district');
        const update = () => {
          const sqft = Number(sqftInput.value);
          const ratePerSqFt = Number(distSelect.value);
          const bedLabel = sqft >= 700 ? '2-Bed' : '1-Bed';
          const monthlyRent = Math.round((sqft * ratePerSqFt) / 50) * 50;
          const annualRent = monthlyRent * 12;
          const equityLift = Math.round(sqft * 545);
          container.querySelector('#nor-sqft-val').textContent = `${sqft} sq ft (${bedLabel})`;
          container.querySelector('#nor-rent').textContent = `CAD $${monthlyRent.toLocaleString('en-US')} / mo`;
          container.querySelector('#nor-sub').textContent =
            `CAD $${annualRent.toLocaleString('en-US')}/yr rental yield + est. +$${equityLift.toLocaleString('en-US')} GTA equity lift.`;
        };
        sqftInput.addEventListener('input', update);
        distSelect.addEventListener('change', update);
        update();
      },
    },
  };

  const openDemoModal = (key) => {
    const cfg = DEMOS[key];
    if (!cfg || !demoModal) return;

    activeDemoMarketOption = cfg.marketOption;
    demoModalMarket.textContent = cfg.marketTag;
    demoModalTitle.textContent = cfg.title;
    demoUrlPill.textContent = cfg.subdomain;
    if (demoOpenLiveLink) {
      demoOpenLiveLink.setAttribute('href', cfg.url);
    }
    demoFooterNote.textContent = cfg.footerNote;

    if (demoBrowserWindow) {
      demoBrowserWindow.classList.remove('is-mobile');
      vpBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-vp') === 'desktop'));
    }

    demoRenderArea.innerHTML = `
      <div class="demo-layout">
        <div class="demo-hero-card ${cfg.theme}">
          <span class="demo-kicker" style="color: ${cfg.accentColor}">${cfg.kicker}</span>
          <h4 class="demo-title">${cfg.heroHeading}</h4>
          <p class="demo-desc">${cfg.heroDesc}</p>
          <div class="demo-trust-badges">
            ${cfg.badges.map((b) => `<span class="demo-trust-badge">${b}</span>`).join('')}
          </div>
        </div>
        <div class="demo-calc-card" id="demo-calc-mount"></div>
      </div>
    `;

    const calcMount = document.getElementById('demo-calc-mount');
    if (calcMount) cfg.renderCalculator(calcMount);

    demoModal.hidden = false;
    document.body.classList.add('modal-open');
  };

  const closeDemoModal = () => {
    if (!demoModal) return;
    demoModal.hidden = true;
    document.body.classList.remove('modal-open');
  };

  document.querySelectorAll('[data-external-demo]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  document.querySelectorAll('[data-launch-demo]').forEach((el) => {
    el.addEventListener('click', () => {
      openDemoModal(el.getAttribute('data-launch-demo'));
    });
    el.addEventListener('keydown', (e) => {
      if (e.target !== el) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDemoModal(el.getAttribute('data-launch-demo'));
      }
    });
  });

  vpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const vp = btn.getAttribute('data-vp');
      vpBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (demoBrowserWindow) {
        demoBrowserWindow.classList.toggle('is-mobile', vp === 'mobile');
      }
    });
  });

  if (closeDemoBtn) closeDemoBtn.addEventListener('click', closeDemoModal);
  if (demoModal) {
    demoModal.addEventListener('click', (e) => {
      if (e.target === demoModal) closeDemoModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDemoModal();
      closeMobileNav();
    }
  });

  if (buildSimilarBtn) {
    buildSimilarBtn.addEventListener('click', () => {
      closeDemoModal();
      const marketSelect = document.getElementById('kickoff-market');
      if (marketSelect) marketSelect.value = activeDemoMarketOption;
      const kickoffSection = document.getElementById('kickoff');
      if (kickoffSection) kickoffSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('kickoff-name');
      if (nameInput) setTimeout(() => nameInput.focus(), 420);
    });
  }

  /* ==========================================================================
     5. Studio Package Selection -> Kickoff Form Sync
     ========================================================================== */
  const pkgHiddenInput = document.getElementById('kickoff-package');
  const selectedPkgBadge = document.getElementById('selected-pkg-badge');

  document.querySelectorAll('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-select-package') || 'Growth Funnel System ($850 USD)';
      if (pkgHiddenInput) pkgHiddenInput.value = pkg;
      if (selectedPkgBadge) selectedPkgBadge.textContent = pkg.replace(' USD', '');
      const kickoffSection = document.getElementById('kickoff');
      if (kickoffSection) kickoffSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('kickoff-name');
      if (nameInput) setTimeout(() => nameInput.focus(), 440);
    });
  });

  /* ==========================================================================
     6. Kickoff Form Validation, Email Copy & Confirmation State
     ========================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const emailText = 'dipanshu@zenithlocalmedia.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(emailText);
        }
        copyEmailBtn.textContent = 'Copied ✓';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 1800);
      } catch {
        copyEmailBtn.textContent = emailText;
      }
    });
  }

  const kickoffForm = document.getElementById('kickoff-form');
  const kickoffSuccess = document.getElementById('kickoff-success');
  const resetKickoffBtn = document.getElementById('reset-kickoff-form');

  if (kickoffForm) {
    kickoffForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('kickoff-name').value.trim();
      const email = document.getElementById('kickoff-email').value.trim();
      const market = document.getElementById('kickoff-market').value;
      const errName = document.getElementById('error-name');
      const errEmail = document.getElementById('error-email');
      const errMarket = document.getElementById('error-market');

      let valid = true;
      if (!name) {
        errName.textContent = 'Please enter your name.';
        valid = false;
      } else {
        errName.textContent = '';
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEmail.textContent = 'Please enter a valid work email.';
        valid = false;
      } else {
        errEmail.textContent = '';
      }

      if (!market) {
        errMarket.textContent = 'Select a target market.';
        valid = false;
      } else {
        errMarket.textContent = '';
      }

      if (!valid) return;

      const ticketId = `ZL-${Math.floor(1000 + Math.random() * 8999)}`;
      const pkg = pkgHiddenInput ? pkgHiddenInput.value : 'Growth Funnel System ($850 USD)';
      document.getElementById('success-ref').textContent = `SPRINT TICKET // ${ticketId}`;
      document.getElementById('success-summary').textContent =
        `Thank you, ${name}. Your ${market} teardown request for ${pkg} is queued—check ${email} within 4 business hours.`;

      kickoffForm.hidden = true;
      kickoffSuccess.hidden = false;
    });
  }

  if (resetKickoffBtn && kickoffForm && kickoffSuccess) {
    resetKickoffBtn.addEventListener('click', () => {
      kickoffForm.reset();
      kickoffSuccess.hidden = true;
      kickoffForm.hidden = false;
    });
  }

  /* ==========================================================================
     7. Scroll Reveal Observer
     ========================================================================== */
  const revealItems = Array.from(document.querySelectorAll('.reveal-item'));
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );
    revealItems.forEach((el) => revealObs.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
