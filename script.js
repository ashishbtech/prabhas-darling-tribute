const lenis = new Lenis({
  duration: 1.4,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

function rafLoop(time) {
  lenis.raf(time);
  requestAnimationFrame(rafLoop);
}
requestAnimationFrame(rafLoop);


lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; 
  mouseY = e.clientY;
  gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1 });
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  gsap.set(ring, { x: ringX, y: ringY });
  requestAnimationFrame(animateRing);
})();


document.querySelectorAll('a, .film-card, .stat-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(ring, { width: 60, height: 60, duration: 0.3 });
    gsap.to(cursor, { scale: 0.5, duration: 0.3 });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(ring, { width: 40, height: 40, duration: 0.3 });
    gsap.to(cursor, { scale: 1, duration: 0.3 });
  });
});

gsap.to('#progress-bar', {
  scaleX: 1,
  ease: 'none',
  scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: true }
});

const heroTL = gsap.timeline({ delay: 0.3 });

heroTL.to('.hero-name .char', {
  y: 0, 
  opacity: 1,
  duration: 1.2, 
  ease: 'expo.out',
  stagger: {
    each: 0.08,
    from: 'edges' 
  }
})
.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
.to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
.to('#hero-line', { width: '80px', duration: 0.8, ease: 'power2.out' }, '-=0.4')
.to('#hero-portrait', { opacity: 1, duration: 1.5, ease: 'power2.out' }, '-=1')
.to('#scroll-hint', { opacity: 1, duration: 0.6 }, '-=0.2')
.to('.nav-logo', { opacity: 1, duration: 0.6 }, '-=0.4');


const heroBg = document.getElementById('hero-bg');
const heroPortrait = document.getElementById('hero-portrait');

document.getElementById('hero').addEventListener('mousemove', e => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  gsap.to(heroBg, { x: dx * 25, y: dy * 15, duration: 1.2, ease: 'power2.out' });
  gsap.to(heroPortrait, { x: dx * -18, y: dy * -10, duration: 1.4, ease: 'power2.out' });
});


gsap.to('#hero-portrait', {
  y: 120, ease: 'none',
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
});

gsap.to('.hero-content', {
  y: -60, opacity: 0.3, ease: 'none',
  scrollTrigger: { trigger: '#hero', start: '30% top', end: 'bottom top', scrub: 1 }
});

const dustContainer = document.getElementById('dust-container');
if (dustContainer) {
  for (let i = 0; i < 30; i++) {
    const d = document.createElement('div');
    d.className = 'dust';
    const size = Math.random() * 3 + 1;
    d.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 8 + 6}s;
      animation-delay:${Math.random() * 10}s;
      opacity:0;
    `;
    dustContainer.appendChild(d);
  }
}

document.querySelectorAll('.reveal-up').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 50 },
    {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
    }
  );
});

const particleContainer = document.getElementById('gold-particles');
if (particleContainer) {
  particleContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;';
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'gold-particle';
    const dx = (Math.random() - 0.5) * 200;
    const dy = -(Math.random() * 300 + 100);
    p.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      --dx:${dx}px; --dy:${dy}px;
      animation-duration:${Math.random() * 5 + 4}s;
      animation-delay:${Math.random() * 6}s;
    `;
    particleContainer.appendChild(p);
  }
}


document.querySelectorAll('.counter').forEach(counter => {
  const target = parseFloat(counter.getAttribute('data-target'));
  const duration = parseFloat(counter.getAttribute('data-duration') || 2.5);

  ScrollTrigger.create({
    trigger: counter,
    start: 'top 85%',
    onEnter: () => {
      gsap.fromTo(counter,
        { innerHTML: 0 },
        {
          innerHTML: target,
          duration,
          ease: 'power2.out',
          snap: { innerHTML: target >= 10 ? 1 : 0.1 },
          onUpdate() {
            const val = parseFloat(this.targets()[0].innerHTML);
            counter.textContent = target >= 10 ? Math.round(val) : val.toFixed(1);
          }
        }
      );
    },
    once: true
  });
});

//filmography
const films = [
  { year: "2002", title: "Eeshwar", role: "Eeshwar" },
  { year: "2003", title: "Raghavendra", role: "Raghavendra" },
  { year: "2004", title: "Varsham", role: "Venkat" },
  { year: "2004", title: "Adavi Ramudu", role: "Ramudu" },
  { year: "2005", title: "Chakram", role: "Chakram" },
  { year: "2005", title: "Chatrapathi", role: "Sivaji" },
  { year: "2006", title: "Pournami", role: "Siva Kesava" },
  { year: "2007", title: "Yogi", role: "Eeshwar" },
  { year: "2007", title: "Munna", role: "Munna" },
  { year: "2008", title: "Bujjigadu", role: "Bujji" },
  { year: "2009", title: "Billa", role: "Billa / Ranga" },
  { year: "2009", title: "Ek Niranjan", role: "Chotu" },
  { year: "2010", title: "Darling", role: "Prabha" },
  { year: "2011", title: "Mr. Perfect", role: "Vicky" },
  { year: "2012", title: "Rebel", role: "Rishi" },
  { year: "2013", title: "Mirchi", role: "Jai" },
  { year: "2015", title: "Baahubali: The Beginning", role: "Amarendra / Mahendra" },
  { year: "2017", title: "Baahubali 2: The Conclusion", role: "Amarendra / Mahendra" },
  { year: "2019", title: "Saaho", role: "Ashok / Saaho" },
  { year: "2022", title: "Radhe Shyam", role: "Vikramaditya" },
  { year: "2023", title: "Adipurush", role: "Raghava" },
  { year: "2023", title: "Salaar", role: "Devaratha" },
  { year: "2024", title: "Kalki 2898 AD", role: "Bhairava" },
  { year: "2026", title: "The Raja Saab", role: "Raja Saab" },
  { year: "Upcoming", title: "Fauji", role: "TBA" },
  { year: "Upcoming", title: "Spirit", role: "TBA" },
  { year: "Upcoming", title: "Salaar: Part 2", role: "Devaratha" },
  { year: "Upcoming", title: "Kalki 2", role: "Bhairava" }
];

const marqueeTrack = document.getElementById('marquee-track');
const marqueeContainer = document.getElementById('marquee-container');

if (marqueeTrack && marqueeContainer) {
  const cardsHTML = films.map(film => {
    
    const titleSize = film.title.length > 15 ? '1.4rem' : '2rem';
    
    //regax
    const slug = film.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const posterFilename = `${slug}.jpg`;

    return `
      <div class="film-card">
        <div class="film-card-bg">
           <img src="assets/posters/${posterFilename}" alt="${film.title} Poster" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='assets/posters/fallback.jpg';" />
        </div>
        <div class="film-card-overlay"></div>
        <div class="film-card-info">
          <div class="film-year">${film.year}</div>
          <div class="film-title" style="font-size: ${titleSize};">${film.title}</div>
          <div class="film-role">${film.role}</div>
        </div>
      </div>
    `;
  }).join('');

  //duplicate for seamless infinite loop
  marqueeTrack.innerHTML = cardsHTML + cardsHTML;

  //auto-scroll logic
  let currentX = 0;
  let isHovering = false;
  let isDragging = false;
  let speed = 1.2;
  
  function renderMarquee() {
    let tWidth = marqueeTrack.scrollWidth / 2;
    if (!isHovering && !isDragging) {
      currentX -= speed;
    }
    if (currentX <= -tWidth) {
      currentX += tWidth;
    } else if (currentX > 0) {
      currentX -= tWidth;
    }
    gsap.set(marqueeTrack, { x: currentX });
    requestAnimationFrame(renderMarquee);
  }
  
  setTimeout(renderMarquee, 100);

 
  marqueeTrack.addEventListener('mouseenter', () => isHovering = true);
  marqueeTrack.addEventListener('mouseleave', () => isHovering = false);

  marqueeContainer.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > 0 || Math.abs(e.deltaY) > 20) {
      currentX -= (e.deltaX + e.deltaY) * 0.8;
    }
  }, { passive: true });

  let startX, startCurrentX;
  marqueeContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX;
    startCurrentX = currentX;
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const walk = (e.pageX - startX) * 2;
    currentX = startCurrentX + walk;
  });
  window.addEventListener('mouseup', () => isDragging = false);
  window.addEventListener('mouseleave', () => isDragging = false);
}

const carouselTrack = document.getElementById('carousel-track');
if (carouselTrack) {
  const items = carouselTrack.querySelectorAll('.carousel-item');
  const itemW = 300 + 24;
  const totalW = items.length * itemW;

  carouselTrack.innerHTML += carouselTrack.innerHTML;

  gsap.to(carouselTrack, {
    x: -totalW,
    duration: totalW / 60,
    ease: 'none',
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize(x => parseFloat(x) % totalW)
    }
  });
}


const bahuTitle = document.querySelector('.bahu-title');
if (bahuTitle) {
  gsap.fromTo(bahuTitle,
    { x: -40 },
    { x: 40, ease: 'none', scrollTrigger: { trigger: '#baahubali', start: 'top bottom', end: 'bottom top', scrub: 1.5 } }
  );
}

const salaarTitle = document.querySelector('.salaar-title');
if (salaarTitle) {
  gsap.fromTo(salaarTitle,
    { x: 40 },
    { x: -40, ease: 'none', scrollTrigger: { trigger: '#salaar', start: 'top bottom', end: 'bottom top', scrub: 1.5 } }
  );
}


const nav = document.querySelector('nav');
if (nav) {
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate(self) {
      if (self.progress > 0) {
        nav.style.background = 'rgba(5,5,7,0.85)';
        nav.style.backdropFilter = 'blur(12px)';
        nav.style.borderBottom = '1px solid rgba(201,168,76,0.08)';
        nav.style.padding = '16px 48px';
      } else {
        nav.style.background = '';
        nav.style.backdropFilter = '';
        nav.style.borderBottom = '';
        nav.style.padding = '';
      }
    }
  });
}


document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const targetId = a.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) lenis.scrollTo(target, { offset: -80, duration: 1.8 });
  });
});