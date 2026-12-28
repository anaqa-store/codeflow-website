// شاشة التحميل
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hide'), 1300);
});

// شريط الإعلان
document.getElementById('closePromo').addEventListener('click', () => {
  document.getElementById('promoBanner').classList.add('hidden');
});

// الوضع الليلي/النهاري
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
  themeToggle.textContent = '☀️';
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// إرسال الطلب
document.getElementById('orderForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('orderName').value;
  const service = document.getElementById('orderService').value;
  const budget = document.getElementById('orderBudget').value;
  const date = document.getElementById('orderDate').value;
  const msg = document.getElementById('orderMsg').value;
  const text = encodeURIComponent(
    `مرحباً 👋\nالاسم: ${name}\nالخدمة: ${service}\nالميزانية: ${budget}\nالتاريخ المفضل: ${date}\nالتفاصيل: ${msg || 'لا يوجد'}`
  );
  window.open(`https://wa.me/905343283015?text=${text}`, '_blank');
  this.reset();
});

// شريط التقدم
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('progressBar').style.width = (scrollTop / scrollHeight) * 100 + '%';
  document.getElementById('backTop').classList.toggle('show', scrollTop > 500);
});
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// تأثيرات الظهور
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// عدادات
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 60;
      const update = () => {
        current += step;
        if (current < target) {
          el.innerText = Math.floor(current) + (target === 99 ? '%' : '+');
          requestAnimationFrame(update);
        } else {
          el.innerText = (target === 99 ? '99%' : '+' + target);
        }
      };
      update();
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// الأسئلة
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => q.parentElement.classList.toggle('open'));
});

// توهج الماوس + المؤشر
const glow = document.getElementById('mouseGlow');
const cursor = document.getElementById('customCursor');
document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, input, select, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.width = '36px'; cursor.style.height = '36px'; });
  el.addEventListener('mouseleave', () => { cursor.style.width = '20px'; cursor.style.height = '20px'; });
});

// 3D Tilt
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width / 2) / rect.width) * 10;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
  });
});

// Canvas
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);
for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
  });
}
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.7)';
    ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      const dx = p.x - particles[j].x;
      const dy = p.y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(56,189,248,${0.15 * (1 - dist / 130)})`;
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animate);
}
animate();

// قائمة الجوال
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('mainNav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// التنقل النشط
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  nav.querySelectorAll('a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// فلترة المشاريع
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('#workCards .project-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hide-card');
      } else {
        card.classList.add('hide-card');
      }
    });
  });
});

// إشعارات النشاط
const names = ['أحمد من إسطنبول', 'سارة من أنقرة', 'محمد من إزمير', 'ليلى من برلين', 'عمر من دبي', 'نور من لندن'];
const popup = document.getElementById('activityPopup');
const popupName = document.getElementById('popupName');
function showActivity() {
  popupName.textContent = names[Math.floor(Math.random() * names.length)];
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), 4000);
}
setTimeout(showActivity, 5000);
setInterval(showActivity, 15000);

// السلايدر
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(idx) { slides.forEach((s, i) => s.classList.toggle('active', i === idx)); }
document.getElementById('nextSlide').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide);
});
document.getElementById('prevSlide').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length; showSlide(currentSlide);
});
setInterval(() => { currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide); }, 6000);

// Ripple
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const circle = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
    circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
    circle.classList.add('ripple-effect');
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});

// شات بوت
const chatToggle = document.getElementById('chatToggle');
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const chatBody = document.getElementById('chatBody');

chatToggle.addEventListener('click', () => chatBox.classList.toggle('open'));

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendChat();
});
document.getElementById('chatSend').addEventListener('click', sendChat);

function sendChat() {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  chatInput.value = '';
  setTimeout(() => {
    const reply = getBotReply(text.toLowerCase());
    addMessage(reply, 'bot');
  }, 700);
}

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'chat-msg ' + sender;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotReply(text) {
  if (text.includes('سعر') || text.includes('كم') || text.includes('price')) {
    return 'الأسعار تبدأ من 99$ للباقة الأساسية، و199$ للاحترافية، و399$ للمتكاملة 💰';
  }
  if (text.includes('وقت') || text.includes('مدة') || text.includes('time')) {
    return 'مدة التنفيذ من 3 إلى 7 أيام حسب حجم المشروع ⏱️';
  }
  if (text.includes('دعم') || text.includes('support')) {
    return 'نعم، دعم فني مجاني لمدة شهر بعد التسليم 🛠️';
  }
  if (text.includes('دفع') || text.includes('payment')) {
    return 'نقبل التحويل البنكي، PayPal، و USDT 💳';
  }
  return 'شكراً لسؤالك! للتواصل المباشر: واتساب +90 534 328 30 15 😊';
}

// الترجمات (نفس النسخة السابقة + مفاتيح جديدة)
const translations = {
  ar: {
    promo_text: "🔥 خصم 20% لأول 3 عملاء هذا الشهر!",
    nav_services: "الخدمات", nav_process: "خطوات العمل", nav_pricing: "الأسعار", nav_work: "أعمالنا", nav_faq: "الأسئلة", nav_contact: "اطلب الآن",
    hero_badge: "🚀 متاح لمشاريع 2027",
    hero_title_typing: "نبني مواقع سريعة وعصرية",
    hero_p: "مواقع متجاوبة، سريعة، ومحسّنة لمحركات البحث — بأحدث التقنيات",
    hero_btn1: "اطلب مشروعك الآن", hero_btn2: "شاهد أعمالنا",
    services_title: "خدماتنا",
    service1_t: "مواقع تعريفية", service1_p: "موقع احترافي يعرض خدماتك",
    service2_t: "متاجر إلكترونية", service2_p: "متجر متكامل مع سلة ودفع",
    service3_t: "تطبيقات ويب", service3_p: "تطبيقات تفاعلية حسب طلبك",
    process_title: "كيف نعمل؟",
    step1_t: "التواصل", step1_p: "نتفق على الفكرة والمتطلبات",
    step2_t: "التصميم", step2_p: "نصمم واجهة عصرية تناسب علامتك",
    step3_t: "البرمجة", step3_p: "نكتب كوداً نظيفاً وسريعاً",
    step4_t: "التسليم", step4_p: "نسلمك الموقع جاهزاً مع الدعم",
    why_title: "لماذا تختار CodeFlow؟",
    why1_t: "سرعة فائقة", why1_p: "مواقع خفيفة تفتح في أقل من ثانية",
    why2_t: "متجاوب 100%", why2_p: "يعمل بشكل مثالي على الجوال والكمبيوتر",
    why3_t: "SEO متقدم", why3_p: "تصدر نتائج البحث بسهولة",
    why4_t: "أمان ودعم", why4_p: "حماية كاملة ودعم فني مستمر",
    stat1: "مشروع مكتمل", stat2: "رضا العملاء", stat3: "سنوات خبرة", stat4: "دعم فني",
    pricing_title: "باقات الأسعار",
    plan1_t: "الباقة الأساسية", plan1_p: "صفحة واحدة متجاوبة + نموذج تواصل",
    plan2_t: "الباقة الاحترافية", plan2_p: "موقع متعدد الأقسام + SEO + سرعة عالية",
    plan3_t: "الباقة المتكاملة", plan3_p: "متجر إلكتروني كامل + لوحة تحكم + دعم",
    plan_btn: "اطلب هذه الباقة", plan_featured: "الأكثر طلباً 🔥",
    work_title: "أعمالنا",
    filter_all: "الكل", filter_web: "مواقع", filter_store: "متاجر", filter_app: "تطبيقات",
    work1_t: "متجر ملابس", work1_p: "متجر إلكتروني متكامل",
    work2_t: "موقع شركة", work2_p: "موقع تعريفي احترافي",
    work3_t: "تطبيق حجز", work3_p: "نظام حجوزات تفاعلي",
    work4_t: "متجر إلكتروني", work4_p: "متجر متكامل مع دفع",
    work5_t: "موقع مطعم", work5_p: "موقع عصري مع قائمة طعام",
    work6_t: "لوحة تحكم", work6_p: "لوحة إدارة متكاملة",
    certs_title: "شهادات وجوائز",
    cert1_t: "أفضل مطور 2026", cert1_p: "جائزة التميز من مجتمع المطورين",
    cert2_t: "شهادة Google", cert2_p: "UX Design Certified",
    cert3_t: "تقييم 5 نجوم", cert3_p: "من أكثر من 50 عميلاً",
    blog_title: "آخر المقالات",
    blog1_t: "لماذا تحتاج موقعاً في 2027؟", blog1_p: "دليلك الشامل لأهمية الوجود الرقمي",
    blog2_t: "7 نصائح لتحسين SEO", blog2_p: "تصدر نتائج جوجل بخطوات بسيطة",
    blog3_t: "كيف تختار مستضيفاً؟", blog3_p: "مقارنة بين أفضل الاستضافات",
    test_title: "ماذا يقول عملاؤنا؟",
    test1_p: '"عمل احترافي وسريع، والنتيجة فاقت التوقعات."', test1_n: "— أحمد، صاحب متجر",
    test2_p: '"تعامل راقٍ وتسليم في الوقت المحدد."', test2_n: "— سارة، مديرة تسويق",
    test3_p: '"أفضل استثمار قمت به لمشروعي."', test3_n: "— خالد، مؤسس شركة",
    faq_title: "الأسئلة الشائعة",
    faq1_q: "كم يستغرق تنفيذ الموقع؟", faq1_a: "من 3 إلى 7 أيام حسب حجم المشروع.",
    faq2_q: "هل الموقع يشتغل على الجوال؟", faq2_a: "نعم، جميع مواقعنا متجاوبة 100% مع كل الأجهزة.",
    faq3_q: "هل أحصل على دعم بعد التسليم؟", faq3_a: "نعم، دعم فني مجاني لمدة شهر بعد التسليم.",
    faq4_q: "ما هي طرق الدفع المتاحة؟", faq4_a: "تحويل بنكي، PayPal، أو USDT.",
    contact_title: "اطلب مشروعك الآن",
    form_name: "الاسم", form_msg: "تفاصيل المشروع", form_btn: "إرسال الطلب عبر واتساب 🚀",
    form_service: "اختر الخدمة", form_budget: "الميزانية",
    opt1: "موقع تعريفي", opt2: "متجر إلكتروني", opt3: "تطبيق ويب",
    bud1: "99$ - 199$", bud2: "200$ - 399$", bud3: "أكثر من 400$",
    popup_msg: "طلب موقعاً قبل دقيقتين",
    chat_title: "مساعد CodeFlow",
    chat_welcome: "مرحباً! كيف أقدر أساعدك؟",
    chat_placeholder: "اكتب رسالتك...",
    footer_p: "© 2027 CodeFlow. جميع الحقوق محفوظة."
  },
  en: {
    promo_text: "🔥 20% OFF for first 3 clients this month!",
    nav_services: "Services", nav_process: "Process", nav_pricing: "Pricing", nav_work: "Our Work", nav_faq: "FAQ", nav_contact: "Order Now",
    hero_badge: "🚀 Available for 2027 projects",
    hero_title_typing: "We build fast & modern websites",
    hero_p: "Responsive, fast, and SEO-optimized websites — using the latest technologies",
    hero_btn1: "Order Your Project", hero_btn2: "View Our Work",
    services_title: "Our Services",
    service1_t: "Business Websites", service1_p: "A professional website showcasing your services",
    service2_t: "E-commerce Stores", service2_p: "Complete store with cart and checkout",
    service3_t: "Web Applications", service3_p: "Interactive apps tailored to your needs",
    process_title: "How We Work?",
    step1_t: "Contact", step1_p: "We agree on the idea and requirements",
    step2_t: "Design", step2_p: "We design a modern UI that fits your brand",
    step3_t: "Development", step3_p: "We write clean and fast code",
    step4_t: "Delivery", step4_p: "We deliver the site ready with support",
    why_title: "Why Choose CodeFlow?",
    why1_t: "Blazing Fast", why1_p: "Lightweight sites that load in under a second",
    why2_t: "100% Responsive", why2_p: "Works perfectly on mobile and desktop",
    why3_t: "Advanced SEO", why3_p: "Rank in search results easily",
    why4_t: "Security & Support", why4_p: "Full protection and ongoing support",
    stat1: "Completed Projects", stat2: "Client Satisfaction", stat3: "Years of Experience", stat4: "Technical Support",
    pricing_title: "Pricing Plans",
    plan1_t: "Basic Plan", plan1_p: "One responsive page + contact form",
    plan2_t: "Professional Plan", plan2_p: "Multi-section website + SEO + high speed",
    plan3_t: "Complete Plan", plan3_p: "Full e-commerce store + dashboard + support",
    plan_btn: "Order This Plan", plan_featured: "Most Popular 🔥",
    work_title: "Our Work",
    filter_all: "All", filter_web: "Websites", filter_store: "Stores", filter_app: "Apps",
    work1_t: "Clothing Store", work1_p: "Complete e-commerce store",
    work2_t: "Company Website", work2_p: "Professional business website",
    work3_t: "Booking App", work3_p: "Interactive booking system",
    work4_t: "E-commerce Store", work4_p: "Full store with payment",
    work5_t: "Restaurant Website", work5_p: "Modern website with menu",
    work6_t: "Dashboard", work6_p: "Complete admin dashboard",
    certs_title: "Certificates & Awards",
    cert1_t: "Best Developer 2026", cert1_p: "Excellence Award from Developers Community",
    cert2_t: "Google Certificate", cert2_p: "UX Design Certified",
    cert3_t: "5-Star Rating", cert3_p: "From 50+ clients",
    blog_title: "Latest Articles",
    blog1_t: "Why do you need a website in 2027?", blog1_p: "Your complete guide to digital presence",
    blog2_t: "7 Tips to Boost SEO", blog2_p: "Rank on Google with simple steps",
    blog3_t: "How to Choose a Host?", blog3_p: "Comparison of the best hosts",
    test_title: "What Our Clients Say?",
    test1_p: '"Professional and fast work, results exceeded expectations."', test1_n: "— Ahmed, Store Owner",
    test2_p: '"Great communication and on-time delivery."', test2_n: "— Sarah, Marketing Manager",
    test3_p: '"Best investment I made for my business."', test3_n: "— Khaled, Company Founder",
    faq_title: "Frequently Asked Questions",
    faq1_q: "How long does it take to build a website?", faq1_a: "From 3 to 7 days depending on project size.",
    faq2_q: "Does the website work on mobile?", faq2_a: "Yes, all our websites are 100% responsive on all devices.",
    faq3_q: "Do I get support after delivery?", faq3_a: "Yes, free technical support for one month after delivery.",
    faq4_q: "What payment methods are available?", faq4_a: "Bank transfer, PayPal, or USDT.",
    contact_title: "Order Your Project Now",
    form_name: "Name", form_msg: "Project Details", form_btn: "Send via WhatsApp 🚀",
    form_service: "Select Service", form_budget: "Budget",
    opt1: "Business Website", opt2: "E-commerce Store", opt3: "Web App",
    bud1: "$99 - $199", bud2: "$200 - $399", bud3: "$400+",
    popup_msg: "ordered a website 2 minutes ago",
    chat_title: "CodeFlow Assistant",
    chat_welcome: "Hello! How can I help you?",
    chat_placeholder: "Type your message...",
    footer_p: "© 2027 CodeFlow. All rights reserved."
  },
  tr: {
    promo_text: "🔥 Bu ay ilk 3 müşteriye %20 İNDİRİM!",
    nav_services: "Hizmetler", nav_process: "Süreç", nav_pricing: "Fiyatlar", nav_work: "Çalışmalarımız", nav_faq: "SSS", nav_contact: "Sipariş Ver",
    hero_badge: "🚀 2027 projeleri için müsait",
    hero_title_typing: "Hızlı ve modern web siteleri yapıyoruz",
    hero_p: "Duyarlı, hızlı ve SEO uyumlu web siteleri — en son teknolojilerle",
    hero_btn1: "Projenizi Sipariş Edin", hero_btn2: "Çalışmalarımızı Gör",
    services_title: "Hizmetlerimiz",
    service1_t: "Kurumsal Siteler", service1_p: "Hizmetlerinizi sergileyen profesyonel site",
    service2_t: "E-Ticaret Mağazaları", service2_p: "Sepet ve ödeme ile eksiksiz mağaza",
    service3_t: "Web Uygulamaları", service3_p: "İhtiyacınıza göre etkileşimli uygulamalar",
    process_title: "Nasıl Çalışıyoruz?",
    step1_t: "İletişim", step1_p: "Fikir ve gereksinimler üzerinde anlaşırız",
    step2_t: "Tasarım", step2_p: "Markanıza uygun modern arayüz tasarlarız",
    step3_t: "Geliştirme", step3_p: "Temiz ve hızlı kod yazarız",
    step4_t: "Teslimat", step4_p: "Siteyi destekle birlikte teslim ederiz",
    why_title: "Neden CodeFlow?",
    why1_t: "Süper Hızlı", why1_p: "Bir saniyeden kısa sürede açılan hafif siteler",
    why2_t: "%100 Duyarlı", why2_p: "Mobil ve masaüstünde mükemmel çalışır",
    why3_t: "Gelişmiş SEO", why3_p: "Arama sonuçlarında kolayca sıralanın",
    why4_t: "Güvenlik ve Destek", why4_p: "Tam koruma ve sürekli destek",
    stat1: "Tamamlanan Proje", stat2: "Müşteri Memnuniyeti", stat3: "Yıllık Deneyim", stat4: "Teknik Destek",
    pricing_title: "Fiyat Paketleri",
    plan1_t: "Temel Paket", plan1_p: "Tek duyarlı sayfa + iletişim formu",
    plan2_t: "Profesyonel Paket", plan2_p: "Çok bölümlü site + SEO + yüksek hız",
    plan3_t: "Kapsamlı Paket", plan3_p: "Tam e-ticaret mağazası + panel + destek",
    plan_btn: "Bu Paketi Sipariş Et", plan_featured: "En Çok Tercih Edilen 🔥",
    work_title: "Çalışmalarımız",
    filter_all: "Tümü", filter_web: "Siteler", filter_store: "Mağazalar", filter_app: "Uygulamalar",
    work1_t: "Giyim Mağazası", work1_p: "Eksiksiz e-ticaret mağazası",
    work2_t: "Şirket Sitesi", work2_p: "Profesyonel kurumsal site",
    work3_t: "Rezervasyon Uygulaması", work3_p: "Etkileşimli rezervasyon sistemi",
    work4_t: "E-Ticaret Mağazası", work4_p: "Ödeme ile tam mağaza",
    work5_t: "Restoran Sitesi", work5_p: "Menülü modern site",
    work6_t: "Kontrol Paneli", work6_p: "Eksiksiz yönetim paneli",
    certs_title: "Sertifikalar ve Ödüller",
    cert1_t: "En İyi Geliştirici 2026", cert1_p: "Geliştiriciler Topluluğundan Mükemmellik Ödülü",
    cert2_t: "Google Sertifikası", cert2_p: "UX Design Certified",
    cert3_t: "5 Yıldız Değerlendirme", cert3_p: "50+ müşteriden",
    blog_title: "Son Makaleler",
    blog1_t: "2027'te neden bir web sitesine ihtiyacınız var?", blog1_p: "Dijital varlığın önemi için eksiksiz rehber",
    blog2_t: "SEO'yu artırmak için 7 ipucu", blog2_p: "Basit adımlarla Google'da sıralanın",
    blog3_t: "Nasıl hosting seçilir?", blog3_p: "En iyi hostinglerin karşılaştırması",
    test_title: "Müşterilerimiz Ne Diyor?",
    test1_p: '"Profesyonel ve hızlı çalışma, sonuçlar beklentileri aştı."', test1_n: "— Ahmed, Mağaza Sahibi",
    test2_p: '"Harika iletişim ve zamanında teslimat."', test2_n: "— Sarah, Pazarlama Müdürü",
    test3_p: '"İşim için yaptığım en iyi yatırım."', test3_n: "— Khaled, Şirket Kurucusu",
    faq_title: "Sıkça Sorulan Sorular",
    faq1_q: "Web sitesi yapımı ne kadar sürer?", faq1_a: "Proje boyutuna göre 3 ila 7 gün.",
    faq2_q: "Web sitesi mobilde çalışır mı?", faq2_a: "Evet, tüm sitelerimiz tüm cihazlarda %100 duyarlıdır.",
    faq3_q: "Teslimden sonra destek alıyor muyum?", faq3_a: "Evet, teslimden sonra bir ay ücretsiz teknik destek.",
    faq4_q: "Hangi ödeme yöntemleri mevcut?", faq4_a: "Banka havalesi, PayPal veya USDT.",
    contact_title: "Projenizi Şimdi Sipariş Edin",
    form_name: "Ad", form_msg: "Proje Detayları", form_btn: "WhatsApp ile Gönder 🚀",
    form_service: "Hizmet Seçin", form_budget: "Bütçe",
    opt1: "Kurumsal Site", opt2: "E-Ticaret Mağazası", opt3: "Web Uygulaması",
    bud1: "99$ - 199$", bud2: "200$ - 399$", bud3: "400$+",
    popup_msg: "2 dakika önce bir web sitesi sipariş etti",
    chat_title: "CodeFlow Asistanı",
    chat_welcome: "Merhaba! Size nasıl yardımcı olabilirim?",
    chat_placeholder: "Mesajınızı yazın...",
    footer_p: "© 2027 CodeFlow. Tüm hakları saklıdır."
  }
};

let typingInterval;
function setLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.body.classList.toggle('ltr', lang !== 'ar');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });

  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('btn-' + lang).classList.add('active');

  startTyping(translations[lang].hero_title_typing);
  localStorage.setItem('lang', lang);
}

function startTyping(text) {
  const el = document.getElementById('typingText');
  clearInterval(typingInterval);
  el.textContent = '';
  let i = 0;
  typingInterval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typingInterval);
    }
  }, 50);
}

// استرجاع اللغة المحفوظة
const savedLang = localStorage.getItem('lang') || 'ar';
setLang(savedLang);