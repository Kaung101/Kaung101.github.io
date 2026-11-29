import Chart from 'chart.js/auto';

const projects = [
  {
    number: '01', title: 'Decoding Social Media', type: 'Data science · Analytics', year: '2026', color: 'blue',
    image: 'social-insights.png', alt: 'Key insights from the social media analytics study',
    summary: 'An analytical study translating student behavior data into meaningful insights about screen time, mental health, sleep, and academic performance.',
    impact: ['1,705 student records', '11 behavioral variables', '4-hour usage threshold'],
    stack: ['Python', 'Data Analysis', 'Apache Superset', 'Data Storytelling']
  },
  {
    number: '02', title: 'LANPYA', type: 'Intelligent systems', year: '2026', color: 'yellow',
    image: 'lanpya.png', alt: 'Generated nine-week DevOps learning plan',
    summary: 'A multi-agent career planner that turns a target role, current skill level, and available time into a structured learning roadmap.',
    impact: ['5 specialized agents', '10 technology career paths', '3 skill levels'],
    stack: ['Agentic AI', 'Multi-agent systems', 'LLMs']
  },
  {
    number: '03', title: 'Burmese Mental Health Support', type: 'NLP · Personal project', year: '2026', color: 'pink',
    image: 'burmese-response.png', alt: 'Safety-first Burmese chatbot response system',
    summary: 'An emotion-aware Burmese chatbot combining deep learning with priority-ranked safety rules for context-aware support.',
    impact: ['90.28% mean accuracy', '6,200+ training samples', '5-fold cross-validation'],
    stack: ['BiLSTM + Attention', 'NLP', 'Gemini API']
  },
  {
    number: '04', title: 'TrueTint', type: 'Computer vision · Senior project', year: '2025', color: 'purple',
    image: 'truetint-face.png', alt: 'TrueTint face-shape guidance interface',
    summary: 'A virtual cosmetics try-on and recommendation platform with computer vision, responsive customer experiences, and admin analytics.',
    impact: ['5,000 labeled images', '91% oblong-face accuracy', 'Deployed on Google Cloud'],
    stack: ['React', 'YOLOv8', 'MediaPipe', 'GCP']
  },
  {
    number: '05', title: 'Voice Reminder Assistant', type: 'NLP · Individual project', year: '2025', color: 'green',
    image: 'voice-workflow.png', alt: 'Voice reminder assistant system workflow',
    summary: 'A senior-friendly voice assistant that understands natural reminders even when speech recognition introduces errors.',
    impact: ['3,200-sample dataset', 'LoRA fine-tuning', 'Speech-error robustness'],
    stack: ['Whisper', 'Qwen3', 'LoRA']
  },
  {
    number: '06', title: 'Helmet Detection', type: 'Computer vision', year: '2024', color: 'orange',
    image: 'helmet-matrix.png', alt: 'Helmet detection model evaluation matrix',
    summary: 'A video detection system that identifies motorcycle riders with and without helmets using an iteratively tuned vision model.',
    impact: ['14K+ labeled instances', '36 training iterations', 'Semi-automatic annotation'],
    stack: ['YOLOv11', 'Label Studio', 'Computer Vision']
  },
  {
    number: '07', title: 'Flu Shot Learning', type: 'Predictive analytics', year: '2025', color: 'pink',
    image: 'flu-accuracy.png', alt: 'Flu vaccine model competition result',
    summary: 'A vaccine-uptake prediction pipeline covering imputation, feature engineering, imbalance handling, model comparison, and optimization.',
    impact: ['26,707 respondents', '0.8632 ROC-AUC', 'Optuna optimization'],
    stack: ['LightGBM', 'XGBoost', 'CatBoost', 'SMOTE']
  },
  {
    number: '08', title: 'Hotel Performance Email Automation', type: 'Workflow automation · Responsible AI', year: '2026', color: 'yellow',
    visual: 'automation', alt: 'Workflow from hotel data to classification and a personalized performance email',
    summary: 'An n8n workflow that reads hotel performance data, applies a transparent scoring rule, and produces personalized management emails without inventing unsupported business claims.',
    impact: ['Google Sheets input', '85-point decision rule', 'Evidence-only AI prompts'],
    stack: ['n8n', 'Google Sheets', 'LLM Prompting', 'Workflow Automation']
  }
];

const esc = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

document.querySelector('#projects').innerHTML = projects.map((project) => `
  <article class="project-card ${project.color}">
    <div class="project-top"><span>${project.number}</span><span>${project.type}</span><span>${project.year}</span></div>
    <div class="project-image">${project.visual === 'automation' ? `
      <div class="automation-visual" role="img" aria-label="${esc(project.alt)}">
        <div class="automation-node"><span>01</span><strong>Hotel data</strong><small>Google Sheets</small></div>
        <b aria-hidden="true">→</b>
        <div class="automation-node"><span>02</span><strong>Classify</strong><small>Clear score rule</small></div>
        <b aria-hidden="true">→</b>
        <div class="automation-node"><span>03</span><strong>Write</strong><small>Evidence-only AI</small></div>
        <b aria-hidden="true">→</b>
        <div class="automation-node"><span>04</span><strong>Deliver</strong><small>Personalized email</small></div>
      </div>
    ` : `<img src="./projects/${project.image}" alt="${esc(project.alt)}" loading="lazy">`}</div>
    <div class="project-content">
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <ul class="impact-list">${project.impact.map((item) => `<li>${item}</li>`).join('')}</ul>
      <div class="tags">${project.stack.map((item) => `<span>${item}</span>`).join('')}</div>
    </div>
  </article>
`).join('');

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const chartCanvas = document.querySelector('#usageChart');
if (chartCanvas) {
  Chart.defaults.font.family = 'Manrope, Arial, sans-serif';
  Chart.defaults.color = '#111111';
  new Chart(chartCanvas, {
    type: 'bar',
    data: {
      labels: ['0–2 hrs', '2–4 hrs', '4–6 hrs', '6–8 hrs', '8+ hrs'],
      datasets: [{
        label: 'Average mental-health score',
        data: [8.0, 7.6, 6.2, 4.9, 5.1],
        backgroundColor: '#ffd84d',
        borderColor: '#111111',
        borderWidth: 3,
        borderRadius: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 700 },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#111111',
          titleColor: '#fffdf6',
          bodyColor: '#fffdf6',
          displayColors: false,
          callbacks: { label: (context) => ` Score: ${context.raw} / 10` }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { weight: 700 } }, border: { color: '#111111', width: 2 } },
        y: { beginAtZero: true, max: 10, ticks: { stepSize: 2 }, grid: { color: '#11111122' }, border: { color: '#111111', width: 2 } }
      }
    }
  });
}
