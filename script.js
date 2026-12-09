(() => {
  const projects = [
    { type:'web', title:'AI-Powered Multi-Vendor Collaboration Platform',
      sum:'A full-stack B2B matchmaking portal connecting vendors with corporate clients.',
      tags:['Node.js','Express.js','MongoDB','REST APIs','JWT'],
      points:['Cut onboarding drop-off by 35% with dynamic MongoDB schemas, modular RESTful APIs and responsive ES6+ layouts.',
              'Secured 200+ simulated concurrent users with bcrypt password hashing, JWT verification and role-based access middleware, closing all unauthorized endpoint access.',
              'Improved multi-parameter vendor search speed by 40% by indexing collections and optimizing aggregation pipelines.'] },
    { type:'web', title:'InternTrack, College Internship and Task Portal',
      sum:'A full-stack portal where students log internship tasks and faculty review them.',
      tags:['PHP','MySQL','JavaScript','HTML5/CSS3'],
      points:['Designed role-based access control with separate student and faculty workflows across 6 relational tables.',
              'Blocked SQL injection and XSS with PHP session authentication, MySQLi prepared statements and input validation.',
              'Built a student dashboard with live progress metrics, automatic completion tracking and graded submissions with feedback.'] },
    { type:'embedded', title:'Smart Fog Vision Navigation System',
      sum:'A driver-assist system that detects obstacles in dense fog by fusing four different sensors.',
      tags:['Arduino UNO','Embedded C','IoT','LiDAR','Radar'],
      points:['Achieved under 45 ms obstacle detection latency in simulated dense fog using multi-sensor data fusion across LiDAR, Radar, MQ135 and ultrasonic modules.',
              'Reached 98% hazard detection accuracy in low visibility by calibrating IR sensor array thresholds and ambient LDR triggers for real-time driver safety alerts.'] },
    { type:'embedded', title:'Sun Tracking Solar Panel System',
      sum:'A dual-axis tracker that keeps a solar panel pointed at the sun.',
      tags:['Arduino UNO','Embedded C','Servo Motors'],
      points:['Absorbed 26% more energy than a static panel using differential LDR sensor arrays and servo actuation.',
              'Cut positional overshoot by 95% during rapid light changes with a closed-loop differential voltage feedback controller.'] }
  ];
  const skills = [
    ['Frontend','HTML5, CSS3, JavaScript (ES6+), Bootstrap'],
    ['Backend & APIs','Node.js, Express.js, PHP, REST APIs, JWT authentication'],
    ['Databases','MongoDB, MySQL'],
    ['Programming','Java, Python, C, C++'],
    ['Tools','Git, GitHub, VS Code, XAMPP, phpMyAdmin, AWS Cloud and AI'],
    ['Computer science','Data Structures and Algorithms, OOP, DBMS, Operating Systems, Computer Networks'],
    ['Additional experience','Arduino UNO, Embedded C, sensor interfacing, and IoT systems']
  ];
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

  // projects
  const list = $('#projects');
  list.innerHTML = projects.map((p, i) => `
    <article class="proj" data-type="${p.type}" style="--project-index:'0${i + 1}'">
      <button class="proj-top" aria-expanded="false" aria-controls="p${i}">
        <span class="project-type">${p.type === 'web' ? 'FULL-STACK PROJECT' : 'EMBEDDED SYSTEM'}</span>
        <h3>${esc(p.title)}</h3><span class="plus" aria-hidden="true"></span>
        <p class="sum">${esc(p.sum)}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </button>
      <div class="proj-body" id="p${i}"><div>
        <ul>${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div></div>
    </article>`).join('');
    const firstProject = list.querySelector('.proj');
    if (firstProject) {
      firstProject.classList.add('open');
      firstProject.querySelector('.proj-top').setAttribute('aria-expanded', 'true');
    }
  list.addEventListener('click', e => {
    const b = e.target.closest('.proj-top'); if (!b) return;
    const card = b.parentElement, open = card.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => {
      x.classList.toggle('on', x === c);
      x.setAttribute('aria-pressed', x === c);
    });
    list.querySelectorAll('.proj').forEach(p => p.hidden = c.dataset.f !== 'all' && p.dataset.type !== c.dataset.f);
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.nav nav a[href^="#"]')];
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => link.removeAttribute('aria-current'));
      navLinks.find(link => link.getAttribute('href') === `#${visible.target.id}`)?.setAttribute('aria-current', 'page');
    }, { rootMargin: '-20% 0px -65%', threshold: [.1, .35, .6] });
    sections.forEach(section => navObserver.observe(section));
  }

  // skills
  $('#skillList').innerHTML = skills.map(([h, t]) => `<div class="skill"><h3>${h}</h3><p>${esc(t)}</p></div>`).join('');
  $('#yr').textContent = new Date().getFullYear();

})();
