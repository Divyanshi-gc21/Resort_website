const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');
const loader = document.getElementById('loader');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const transitionLayer = document.getElementById('page-transition');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('header-scrolled', window.scrollY > 20);
  }

  if (progress) {
    const top = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? (top / height) * 100 : 0;
    progress.style.width = `${ratio}%`;
  }
});

window.addEventListener('load', () => {
  if (loader) {
    loader.animate([
      { opacity: 1 },
      { opacity: 0 }
    ], {
      duration: 800,
      easing: 'ease',
      fill: 'forwards'
    });
    setTimeout(() => loader.remove(), 850);
  }
});

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: i * 0.03,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%'
        }
      }
    );
  });

  gsap.utils.toArray('.parallax-image').forEach((img) => {
    gsap.fromTo(img,
      { y: -15 },
      {
        y: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: img,
          scrub: true
        }
      }
    );
  });
}

const counters = document.querySelectorAll('.counter');
const runCounter = (counter) => {
  const target = Number(counter.dataset.target || 0);
  const duration = 1400;
  const startTime = performance.now();

  const update = (now) => {
    const elapsed = now - startTime;
    const progressRatio = Math.min(elapsed / duration, 1);
    const value = Math.floor(progressRatio * target);
    counter.textContent = String(value);
    if (progressRatio < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
};

if (counters.length) {
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach((counter) => obs.observe(counter));
}

const soundBtn = document.getElementById('sound-toggle');
const ambientAudio = document.getElementById('ambient-audio');
if (soundBtn && ambientAudio) {
  let playing = false;
  soundBtn.addEventListener('click', async () => {
    if (!playing) {
      try {
        await ambientAudio.play();
        playing = true;
        soundBtn.textContent = 'Ambient: On';
      } catch {
        soundBtn.textContent = 'Tap Again';
      }
    } else {
      ambientAudio.pause();
      playing = false;
      soundBtn.textContent = 'Ambient: Off';
    }
  });
}

const links = document.querySelectorAll('a[href$=".html"]');
links.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href === window.location.pathname.split('/').pop()) {
      return;
    }

    event.preventDefault();
    if (!transitionLayer) {
      window.location.href = href;
      return;
    }

    transitionLayer.style.pointerEvents = 'auto';
    transitionLayer.animate([
      { opacity: 0 },
      { opacity: 1 }
    ], {
      duration: 400,
      fill: 'forwards',
      easing: 'ease-out'
    });

    setTimeout(() => {
      window.location.href = href;
    }, 360);
  });
});

const dustLayer = document.getElementById('dust-layer');
if (dustLayer) {
  const count = window.innerWidth < 768 ? 24 : 40;
  for (let i = 0; i < count; i += 1) {
    const p = document.createElement('span');
    p.className = 'dust-particle';
    const size = Math.random() * 3 + 1;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.bottom = `${Math.random() * 100}%`;
    p.style.animationDuration = `${12 + Math.random() * 22}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    dustLayer.appendChild(p);
  }
}

// Booking page interactions
const bookingPage = document.getElementById('booking-page');
if (bookingPage) {
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const guests = document.getElementById('guests');
  const roomType = document.getElementById('roomType');
  const roomCards = document.querySelectorAll('.room-card');
  const roomButtons = document.querySelectorAll('.room-select-btn');

  const summaryRoom = document.getElementById('summary-room');
  const summaryRoomMeta = document.getElementById('summary-room-meta');
  const summaryDates = document.getElementById('summary-dates');
  const summaryGuests = document.getElementById('summary-guests');
  const summaryNights = document.getElementById('summary-nights');
  const summaryTotal = document.getElementById('summary-total');

  const selectedRoomImage = document.getElementById('selected-room-image');
  const selectedRoomName = document.getElementById('selected-room-name');
  const selectedRoomDescription = document.getElementById('selected-room-description');
  const selectedRoomMeta = document.getElementById('selected-room-meta');
  const selectedRoomFeatures = document.getElementById('selected-room-features');

  const roomMeta = {
    'one-bedroom-pool-villa': {
      label: 'One-Bedroom Pool Villa',
      price: 1380,
      occupancy: '2 Adults',
      size: '95 m2',
      description: 'An intimate sanctuary with private infinity pool and seamless indoor-outdoor luxury living.',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80',
      features: ['Infinity Pool', 'Sun Deck', 'Butler Service']
    },
    'two-bedroom-family-villa': {
      label: 'Two-Bedroom Family Villa',
      price: 1980,
      occupancy: '4 Adults',
      size: '145 m2',
      description: 'Spacious family-focused layout with generous living spaces, private pool, and tranquil garden edges.',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      features: ['Private Pool', 'Outdoor Lounge', 'Spacious Interior']
    },
    
    'lagoon-pool-retreat-villa': {
      label: 'Lagoon Pool Retreat Villa',
      price: 1690,
      occupancy: '3 Adults',
      size: '108 m2',
      description: 'A serene waterside villa with expansive pool terrace and signature open-air lounging zones.',
      image: 'https://images.unsplash.com/photo-1613553497126-a44624272024?auto=format&fit=crop&w=1200&q=80',
      features: ['Lagoon Pool', 'Sun Lounge', 'Butler Service']
    },
    'royal-presidential-pool-villa': {
      label: 'Royal Presidential Pool Villa',
      price: 3400,
      occupancy: '6 Adults',
      size: '220 m2',
      description: 'The pinnacle villa experience with ultra-spacious interiors, privacy, and bespoke luxury service.',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      features: ['Signature Pool', 'Grand Lounge', 'Dedicated Butler']
    },
    'deluxe-ocean-suite': {
      label: 'Deluxe Ocean Suite',
      price: 920,
      occupancy: '2 Adults',
      size: '68 m2',
      description: 'Elegant coastal suite with soft natural textures and uninterrupted sea-facing serenity.',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      features: ['Private Balcony', 'Sea Views', 'Elegant Interior']
    },
    'panoramic-ocean-suite': {
      label: 'Panoramic Ocean Suite',
      price: 1150,
      occupancy: '2 Adults',
      size: '82 m2',
      description: 'Floor-to-ceiling windows frame endless water horizons with a calm, contemporary luxury ambiance.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      features: ['Floor-to-Ceiling Windows', 'Private Balcony', 'Sunset Views']
    },
    
    'signature-sunset-suite': {
      label: 'Signature Sunset Suite',
      price: 1080,
      occupancy: '2 Adults',
      size: '74 m2',
      description: 'A refined suite crafted for glowing evening views and intimate resort tranquility.',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
      features: ['Sunset Terrace', 'Panoramic Window', 'Romantic Setup']
    },
    'grand-horizon-ocean-suite': {
      label: 'Grand Horizon Ocean Suite',
      price: 1420,
      occupancy: '3 Adults',
      size: '96 m2',
      description: 'An elevated suite with dramatic horizon lines, airy luxury interiors, and immersive sea views.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      features: ['Horizon View', 'Private Balcony', 'Premium Lounge']
    },
    'garden-terrace-suite': {
      label: 'Garden Terrace Suite',
      price: 740,
      occupancy: '2 Adults',
      size: '64 m2',
      description: 'A peaceful suite opening to lush private garden views and quiet outdoor seating areas.',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
      features: ['Private Garden View', 'Outdoor Seating', 'Serene Layout']
    },
    
    'family-garden-residence': {
      label: 'Family Garden Residence',
      price: 1020,
      occupancy: '4 Adults',
      size: '118 m2',
      description: 'A spacious family residence designed for comfort, calm routines, and restorative green surroundings.',
      image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=80',
      features: ['Lush Garden Views', 'Family Layout', 'Nature-Inspired Design']
    },
    'botanical-courtyard-residence': {
      label: 'Botanical Courtyard Residence',
      price: 890,
      occupancy: '2 Adults',
      size: '78 m2',
      description: 'A lush courtyard-centered stay blending privacy, greenery, and quiet outdoor living.',
      image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=1200&q=80',
      features: ['Courtyard Garden', 'Outdoor Seating', 'Nature Calm']
    },
    'signature-family-garden-villa': {
      label: 'Signature Family Garden Villa',
      price: 1280,
      occupancy: '5 Adults',
      size: '132 m2',
      description: 'A premium family-focused garden villa balancing spacious comfort and elegant nature-inspired design.',
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      features: ['Garden Terrace', 'Family Spaces', 'Signature Interior']
    }
  };

  const params = new URLSearchParams(window.location.search);
  const preselectedRoom = params.get('room');

  const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  const toDate = (val) => (val ? new Date(`${val}T00:00:00`) : null);
  const formatDate = (val) => {
    const d = toDate(val);
    if (!d) return 'Select dates';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getNights = () => {
    const inDate = toDate(checkin.value);
    const outDate = toDate(checkout.value);
    if (!inDate || !outDate) return 1;
    const diff = Math.round((outDate - inDate) / 86400000);
    return diff > 0 ? diff : 1;
  };

  const setCardState = (selectedRoom) => {
    roomCards.forEach((card) => {
      const active = card.dataset.room === selectedRoom;
      card.classList.toggle('ring-2', active);
      card.classList.toggle('ring-gold', active);
      card.classList.toggle('border-gold', active);
    });
  };

  const syncSelectedRoomPanel = (meta) => {
    if (!meta) return;
    if (selectedRoomImage) selectedRoomImage.src = meta.image;
    if (selectedRoomName) selectedRoomName.textContent = meta.label;
    if (selectedRoomDescription) selectedRoomDescription.textContent = meta.description;
    if (selectedRoomMeta) selectedRoomMeta.textContent = `Max Occupancy: ${meta.occupancy} | Size: ${meta.size}`;
    if (selectedRoomFeatures) selectedRoomFeatures.textContent = meta.features.join(' | ');
  };

  const syncSummary = () => {
    const roomKey = roomType.value;
    const meta = roomMeta[roomKey] || roomMeta['one-bedroom-pool-villa'];
    const nights = getNights();
    const total = meta.price * nights;

    summaryRoom.textContent = meta.label;
    if (summaryRoomMeta) summaryRoomMeta.textContent = `${meta.occupancy} | ${meta.size}`;
    summaryGuests.textContent = guests.value;

    if (checkin.value && checkout.value) {
      summaryDates.textContent = `${formatDate(checkin.value)} - ${formatDate(checkout.value)}`;
    } else {
      summaryDates.textContent = 'Select dates';
    }

    summaryNights.textContent = String(nights);
    summaryTotal.textContent = currency.format(total);

    setCardState(roomKey);
    syncSelectedRoomPanel(meta);
  };

  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  const minDate = `${year}-${month}-${day}`;
  checkin.min = minDate;

  checkin.addEventListener('change', () => {
    const inDate = toDate(checkin.value);
    if (!inDate) {
      syncSummary();
      return;
    }

    const next = new Date(inDate);
    next.setDate(next.getDate() + 1);
    const nDay = String(next.getDate()).padStart(2, '0');
    const nMonth = String(next.getMonth() + 1).padStart(2, '0');
    const nYear = next.getFullYear();
    checkout.min = `${nYear}-${nMonth}-${nDay}`;

    if (!checkout.value || toDate(checkout.value) <= inDate) {
      checkout.value = checkout.min;
    }

    syncSummary();
  });

  checkout.addEventListener('change', syncSummary);
  guests.addEventListener('change', syncSummary);
  roomType.addEventListener('change', syncSummary);

  roomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.room-card');
      if (!card) return;
      roomType.value = card.dataset.room;
      syncSummary();
    });
  });

  if (preselectedRoom && roomMeta[preselectedRoom]) {
    roomType.value = preselectedRoom;
  }

  if (!checkin.value) {
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tDay = String(tomorrow.getDate()).padStart(2, '0');
    const tMonth = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const tYear = tomorrow.getFullYear();
    checkin.value = `${tYear}-${tMonth}-${tDay}`;
  }

  const out = new Date(toDate(checkin.value));
  out.setDate(out.getDate() + 1);
  const oDay = String(out.getDate()).padStart(2, '0');
  const oMonth = String(out.getMonth() + 1).padStart(2, '0');
  const oYear = out.getFullYear();
  checkout.min = `${oYear}-${oMonth}-${oDay}`;
  if (!checkout.value) checkout.value = checkout.min;

  syncSummary();
}



// Accommodations category tabs
const accommodationsPage = document.getElementById('accommodations-page');
if (accommodationsPage) {
  const tabs = document.querySelectorAll('.acc-tab');
  const sections = document.querySelectorAll('.filter-section');

  const setActiveTab = (activeCategory) => {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.category === activeCategory;
      tab.classList.toggle('bg-gold', isActive);
      tab.classList.toggle('text-pearl', isActive);
      tab.classList.toggle('border-gold', isActive);
      tab.classList.toggle('border-sand', !isActive);
      tab.classList.toggle('text-charcoal', !isActive);
    });
  };

  const filterSections = (category) => {
    sections.forEach((section) => {
      if (category === 'all' || section.dataset.category === category) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category || 'all';
      setActiveTab(category);
      filterSections(category);
    });
  });

  setActiveTab('all');
  filterSections('all');
}




