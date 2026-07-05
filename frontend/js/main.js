// ===================================================
// ResumeAI Pro — Main JavaScript
// Enterprise ATS Resume Analyzer
// ===================================================

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveNav();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
    if (navLink) {
      if (scrollY >= top && scrollY < top + height) navLink.classList.add('active');
      else navLink.classList.remove('active');
    }
  });
}

// ===== SCROLL TO ANALYZER =====
function scrollToAnalyzer() {
  document.getElementById('analyzer').scrollIntoView({ behavior: 'smooth' });
}

// ===== AUTH MODAL =====
document.getElementById('loginBtn').addEventListener('click', () => openModal('login'));
document.getElementById('getStartedBtn').addEventListener('click', () => openModal('signup'));

function openModal(tab) {
  document.getElementById('authModal').style.display = 'flex';
  switchAuth(tab);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('authModal').style.display = 'none';
  document.body.style.overflow = '';
}

function switchAuth(tab) {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const loginTabBtn = document.getElementById('loginTabBtn');
  const signupTabBtn = document.getElementById('signupTabBtn');
  if (tab === 'login') {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    loginTabBtn.classList.add('active');
    signupTabBtn.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    signupTabBtn.classList.add('active');
    loginTabBtn.classList.remove('active');
  }
}

document.getElementById('authModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('authModal')) closeModal();
});

// ===== FILE UPLOAD =====
const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');
const filePreview = document.getElementById('filePreview');
let uploadedFile = null;

uploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));

uploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadZone.classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file) handleFile(file);
});

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) handleFile(file);
});

function handleFile(file) {
  const allowedTypes = ['application/pdf', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
  if (!allowedTypes.includes(file.type)) {
    showNotification('Please upload PDF, DOCX, or TXT file only.', 'error');
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showNotification('File size must be under 10MB.', 'error');
    return;
  }
  uploadedFile = file;
  document.getElementById('fileName').textContent = file.name;
  document.getElementById('fileSize').textContent = formatFileSize(file.size);
  uploadZone.style.display = 'none';
  filePreview.style.display = 'flex';
  // Set icon based on file type
  const icon = filePreview.querySelector('.file-icon i');
  if (file.type === 'application/pdf') icon.className = 'fas fa-file-pdf';
  else if (file.name.endsWith('.docx') || file.name.endsWith('.doc')) icon.className = 'fas fa-file-word';
  else icon.className = 'fas fa-file-lines';
  showNotification(`${file.name} uploaded successfully!`, 'success');
}

function removeFile() {
  uploadedFile = null;
  fileInput.value = '';
  uploadZone.style.display = 'block';
  filePreview.style.display = 'none';
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// ===== JD TEMPLATES =====
const jdTemplates = {
  java: `We are looking for a Senior Java Developer with 5+ years of hands-on experience.

Requirements:
- Strong proficiency in Java 11+, Spring Boot, Spring Security, Microservices
- Experience with RESTful API design and development
- Hands-on experience with Kubernetes, Docker, and CI/CD pipelines
- Database experience with PostgreSQL, MySQL, and Redis
- Knowledge of message brokers like Kafka or RabbitMQ
- AWS/GCP cloud platform experience
- Strong understanding of SOLID principles and Design Patterns
- Experience with Git, Maven/Gradle

Nice to have:
- React or Angular frontend experience
- GraphQL API experience
- Agile/Scrum methodology`,

  python: `Senior Python Developer — AI/ML Team

We need a Python developer with expertise in:
- Python 3.x, FastAPI, Flask/Django
- Machine Learning: TensorFlow, PyTorch, scikit-learn
- Data processing: pandas, NumPy, Spark
- API integration and REST/GraphQL services
- SQL & NoSQL databases (PostgreSQL, MongoDB)
- Cloud platforms: AWS SageMaker, GCP AI Platform
- Experience with LangChain, OpenAI API, Hugging Face
- Docker, Kubernetes, MLflow
- 4+ years experience required`,

  data: `Data Scientist — Analytics & ML

Required Skills:
- Advanced knowledge of Statistics and ML algorithms
- Python (pandas, scikit-learn, TensorFlow/PyTorch)
- SQL for complex data querying and analysis
- Experience with data visualization (Tableau, Power BI, matplotlib)
- A/B testing and experimental design
- Feature engineering and model deployment
- Experience with big data tools (Spark, Hive, Hadoop)
- Strong communication skills for business stakeholder presentation
- 3+ years in data science role`,

  fullstack: `Full Stack Developer — Product Team

Tech Stack Requirements:
- Frontend: React.js, Next.js, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js or NestJS
- Database: PostgreSQL, Redis, MongoDB
- API: REST, GraphQL, WebSockets
- DevOps: Docker, Kubernetes, AWS/Azure
- Authentication: JWT, OAuth2, Google Sign-In
- Performance optimization and SEO best practices
- 3-5 years full stack experience
- Bonus: React Native mobile app experience`
};

function loadTemplate(type) {
  document.getElementById('jdInput').value = jdTemplates[type];
}

// ===== ANALYSIS LOGIC =====
let analysisData = null;

async function startAnalysis() {
  if (!uploadedFile) {
    showNotification('Please upload your resume first!', 'warning');
    document.getElementById('analyzer').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const jdText = document.getElementById('jdInput').value.trim();
  showLoadingOverlay();

  // Simulate API call with realistic timing
  await simulateAnalysis(jdText);
}

function showLoadingOverlay() {
  const overlay = document.getElementById('loadingOverlay');
  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  runLoadingSteps();
}

function hideLoadingOverlay() {
  document.getElementById('loadingOverlay').style.display = 'none';
  document.body.style.overflow = '';
}

async function runLoadingSteps() {
  const steps = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6'];
  const totalTime = 5000;
  const stepTime = totalTime / steps.length;

  for (let i = 0; i < steps.length; i++) {
    await delay(stepTime);
    // Mark current done
    if (i > 0) {
      document.getElementById(steps[i - 1]).classList.remove('active');
      document.getElementById(steps[i - 1]).classList.add('done');
      document.getElementById(steps[i - 1]).querySelector('.step-dot').innerHTML = '✓';
    }
    if (i < steps.length) {
      document.getElementById(steps[i]).classList.add('active');
    }
    const pct = Math.round(((i + 1) / steps.length) * 100);
    document.getElementById('progressBar').style.width = pct + '%';
    document.getElementById('loadingPct').textContent = pct + '%';
  }
  // Last step done
  document.getElementById(steps[steps.length - 1]).classList.remove('active');
  document.getElementById(steps[steps.length - 1]).classList.add('done');
}

async function simulateAnalysis(jdText) {
  await delay(6000); // Match loading steps
  const hasJD = jdText.length > 20;

  // Generate realistic scores
  analysisData = generateAnalysisData(hasJD, jdText);

  hideLoadingOverlay();
  showResults(analysisData);
}

function generateAnalysisData(hasJD, jdText) {
  // Realistic ATS scoring breakdown
  const sections = {
    'Contact Information': { score: rand(85, 100), color: '#10b981' },
    'Work Experience': { score: rand(65, 90), color: '#6366f1' },
    'Education': { score: rand(70, 95), color: '#a855f7' },
    'Skills Section': { score: rand(60, 88), color: '#06b6d4' },
    'Resume Format': { score: rand(75, 95), color: '#f59e0b' },
    'Keywords Density': { score: rand(55, 82), color: '#ec4899' },
    'Quantifiable Achievements': { score: rand(40, 75), color: '#ef4444' },
    'Action Verbs Usage': { score: rand(65, 90), color: '#10b981' },
  };

  const atsScore = Math.round(Object.values(sections).reduce((a, b) => a + b.score, 0) / Object.keys(sections).length);

  const jdMatch = hasJD ? rand(58, 88) : null;
  const selectionProb = hasJD ? Math.round(atsScore * 0.6 + jdMatch * 0.4) : Math.round(atsScore * 0.65);

  const presentKeywords = ['Java', 'Spring Boot', 'REST API', 'SQL', 'Git', 'Agile', 'Docker', 'Microservices'];
  const missingKeywords = ['Kubernetes', 'AWS', 'Redis', 'Kafka', 'CI/CD', 'GraphQL'];
  const partialKeywords = ['React', 'PostgreSQL', 'Jenkins'];

  const suggestions = [
    {
      icon: 'fas fa-chart-bar',
      priority: 'high',
      title: 'Add Quantifiable Achievements',
      desc: 'Replace "Managed team projects" with "Led a team of 8 engineers, delivering 3 major features on time, reducing deployment time by 40%."'
    },
    {
      icon: 'fas fa-key',
      priority: 'high',
      title: 'Add Missing Keywords',
      desc: 'Your resume is missing "Kubernetes", "AWS", and "CI/CD" which are required in the job description. Add these to relevant experience sections.'
    },
    {
      icon: 'fas fa-align-left',
      priority: 'medium',
      title: 'Strengthen Professional Summary',
      desc: 'Your summary is too generic. Tailor it to the target role by mentioning specific technologies and years of experience with key tools.'
    },
    {
      icon: 'fas fa-list-check',
      priority: 'medium',
      title: 'Use Stronger Action Verbs',
      desc: 'Replace "Responsible for" and "Worked on" with power verbs like "Architected", "Engineered", "Optimized", "Spearheaded".'
    },
    {
      icon: 'fas fa-graduation-cap',
      priority: 'low',
      title: 'Add Certifications Section',
      desc: 'Add relevant certifications (AWS Certified, Spring Professional, etc.) to increase ATS score and recruiter trust.'
    },
    {
      icon: 'fas fa-file',
      priority: 'low',
      title: 'Optimize Resume Length',
      desc: 'Your resume is optimal at 1-2 pages. Ensure most impactful experience is on page 1 visible to ATS and recruiters.'
    }
  ];

  return {
    atsScore,
    jdMatch,
    selectionProb,
    sections,
    presentKeywords,
    missingKeywords,
    partialKeywords,
    suggestions,
    grammar: {
      'Readability Score': '72/100',
      'Flesch-Kincaid': 'Professional',
      'Passive Voice': '12% (Good)',
      'Spelling Errors': '0 Found',
      'Grammar Issues': '2 Minor',
      'Sentence Length': 'Optimal'
    }
  };
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showResults(data) {
  // Show results section
  const resultsSection = document.getElementById('resultsSection');
  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth' });

  // Animate ATS Score
  animateScore('atsCircle', 'atsScoreValue', data.atsScore, 100);
  setScoreGrade('atsGrade', data.atsScore, 'ats');

  // JD Match
  if (data.jdMatch) {
    animateScore('jdCircle', 'jdScoreValue', data.jdMatch, 100);
    setScoreGrade('jdGrade', data.jdMatch, 'match');
  } else {
    document.getElementById('jdScoreValue').textContent = 'N/A';
    document.getElementById('jdGrade').textContent = 'No JD provided';
    document.getElementById('jdGrade').style.color = 'var(--text-muted)';
  }

  // Selection Probability
  animateScore('selCircle', 'selValue', data.selectionProb, 100);
  setScoreGrade('selGrade', data.selectionProb, 'selection');

  // Populate tabs
  populateATSBreakdown(data.sections);
  populateJDMatch(data);
  populateKeywords(data);
  populateSkillGap(data);
  populateSuggestions(data.suggestions);
  populateGrammar(data.grammar);
}

function animateScore(circleId, valueId, score, max) {
  const circumference = 408; // 2 * PI * 65
  const offset = circumference - (score / max) * circumference;
  const circle = document.getElementById(circleId);
  const valueEl = document.getElementById(valueId);

  circle.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = offset;

  // Count up
  let current = 0;
  const duration = 1500;
  const step = score / (duration / 16);
  const counter = setInterval(() => {
    current = Math.min(current + step, score);
    valueEl.textContent = Math.round(current);
    if (current >= score) clearInterval(counter);
  }, 16);
}

function setScoreGrade(gradeId, score, type) {
  const el = document.getElementById(gradeId);
  let label, cls;
  if (score >= 85) { label = '🏆 Excellent'; cls = 'excellent'; }
  else if (score >= 70) { label = '✅ Good'; cls = 'good'; }
  else if (score >= 55) { label = '⚠️ Average'; cls = 'average'; }
  else { label = '❌ Needs Work'; cls = 'poor'; }

  el.textContent = label;
  const colors = { excellent: '#10b981', good: '#6366f1', average: '#f59e0b', poor: '#ef4444' };
  const bgs = { excellent: 'rgba(16,185,129,0.15)', good: 'rgba(99,102,241,0.15)', average: 'rgba(245,158,11,0.15)', poor: 'rgba(239,68,68,0.15)' };
  el.style.color = colors[cls];
  el.style.background = bgs[cls];
  el.style.padding = '0.3rem 0.75rem';
  el.style.borderRadius = '50px';
  el.style.border = `1px solid ${colors[cls]}40`;
}

function populateATSBreakdown(sections) {
  const container = document.getElementById('atsBreakdown');
  container.innerHTML = '';
  Object.entries(sections).forEach(([name, data]) => {
    const item = document.createElement('div');
    item.className = 'breakdown-item';
    item.innerHTML = `
      <div class="breakdown-item-header">
        <span class="breakdown-name">${name}</span>
        <span class="breakdown-score" style="color:${data.color}">${data.score}/100</span>
      </div>
      <div class="breakdown-bar">
        <div class="breakdown-bar-fill" style="width:${data.score}%;background:${data.color}"></div>
      </div>
    `;
    container.appendChild(item);
  });
}

function populateJDMatch(data) {
  const grid = document.getElementById('jdMatchGrid');
  if (!data.jdMatch) {
    grid.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem">No job description provided. Paste a JD in the analyzer for detailed match report.</p>';
    return;
  }
  const categories = [
    { label: 'Skills Match', val: rand(65, 92), color: '#6366f1' },
    { label: 'Experience Match', val: rand(60, 85), color: '#a855f7' },
    { label: 'Education Match', val: rand(80, 100), color: '#10b981' },
    { label: 'Keyword Match', val: rand(55, 80), color: '#06b6d4' },
    { label: 'Responsibilities', val: rand(50, 78), color: '#f59e0b' },
    { label: 'Tech Stack', val: rand(60, 88), color: '#ec4899' },
  ];
  grid.innerHTML = categories.map(c => `
    <div class="match-item">
      <div class="match-item-label">${c.label}</div>
      <div class="match-item-value" style="color:${c.color}">${c.val}%</div>
    </div>
  `).join('');
  document.getElementById('matchSummary').innerHTML = `
    <strong>Summary:</strong> Your resume has a ${data.jdMatch}% match with this job description. 
    Key strengths include core technical skills and education requirements. 
    To improve your match score, add missing keywords like Kubernetes, AWS, and CI/CD 
    and quantify your achievements with specific metrics and impact.
  `;
}

function populateKeywords(data) {
  const container = document.getElementById('keywordGroups');
  container.innerHTML = `
    <div class="keyword-group">
      <div class="keyword-group-label" style="color:var(--color-green)">✅ Present Keywords (${data.presentKeywords.length})</div>
      <div class="keyword-chips">
        ${data.presentKeywords.map(k => `<span class="keyword-chip present">${k}</span>`).join('')}
      </div>
    </div>
    <div class="keyword-group" style="margin-top:1.5rem">
      <div class="keyword-group-label" style="color:var(--color-red)">❌ Missing Keywords (${data.missingKeywords.length})</div>
      <div class="keyword-chips">
        ${data.missingKeywords.map(k => `<span class="keyword-chip missing">${k}</span>`).join('')}
      </div>
    </div>
    <div class="keyword-group" style="margin-top:1.5rem">
      <div class="keyword-group-label" style="color:var(--color-orange)">⚠️ Partial Match (${data.partialKeywords.length})</div>
      <div class="keyword-chips">
        ${data.partialKeywords.map(k => `<span class="keyword-chip partial">${k}</span>`).join('')}
      </div>
    </div>
  `;
}

function populateSkillGap(data) {
  const container = document.getElementById('skillsGrid');
  const skills = [
    { name: 'Java / Spring Boot', status: 'have' },
    { name: 'REST API Development', status: 'have' },
    { name: 'SQL / Database Design', status: 'have' },
    { name: 'Docker', status: 'have' },
    { name: 'Git / Version Control', status: 'have' },
    { name: 'Kubernetes / K8s', status: 'missing' },
    { name: 'AWS / Cloud Services', status: 'missing' },
    { name: 'Apache Kafka', status: 'missing' },
    { name: 'Redis / Caching', status: 'missing' },
    { name: 'React.js', status: 'partial' },
    { name: 'CI/CD Pipelines', status: 'partial' },
  ];
  container.innerHTML = skills.map(s => `
    <div class="skill-item">
      <span class="skill-name">${s.name}</span>
      <span class="skill-status ${s.status}">
        ${s.status === 'have' ? '✓ Present' : s.status === 'missing' ? '✗ Missing' : '~ Partial'}
      </span>
    </div>
  `).join('');
}

function populateSuggestions(suggestions) {
  const container = document.getElementById('suggestionsList');
  container.innerHTML = suggestions.map(s => `
    <div class="suggestion-item">
      <div class="suggestion-icon"><i class="${s.icon}"></i></div>
      <div class="suggestion-content">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.4rem">
          <h4>${s.title}</h4>
          <span class="keyword-chip priority-${s.priority}" style="padding:0.15rem 0.6rem;font-size:0.7rem">
            ${s.priority.toUpperCase()}
          </span>
        </div>
        <p>${s.desc}</p>
      </div>
    </div>
  `).join('');
}

function populateGrammar(grammar) {
  const container = document.getElementById('grammarGrid');
  container.innerHTML = Object.entries(grammar).map(([k, v]) => `
    <div class="grammar-item">
      <div class="grammar-item-label">${k}</div>
      <div class="grammar-item-value">${v}</div>
    </div>
  `).join('');
}

// ===== TABS =====
function showTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.remove('hidden');
  event.currentTarget.classList.add('active');
}

// ===== DOWNLOAD REPORT =====
function downloadReport() {
  showNotification('Generating PDF report... Download will start shortly.', 'success');
  // In production: send to backend API to generate PDF
  setTimeout(() => {
    const content = `ResumeAI Pro — Analysis Report\n\nATS Score: ${analysisData?.atsScore}/100\nJD Match: ${analysisData?.jdMatch || 'N/A'}%\nSelection Probability: ${analysisData?.selectionProb}%\n\nGenerated by ResumeAI Pro`;
    const blob = new Blob([content], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ResumeAI_Analysis_Report.txt';
    a.click();
  }, 1500);
}

function copyReport() {
  const text = `ResumeAI Pro Report | ATS: ${analysisData?.atsScore}/100 | JD Match: ${analysisData?.jdMatch || 'N/A'}% | Selection: ${analysisData?.selectionProb}%`;
  navigator.clipboard.writeText(text);
  showNotification('Report summary copied to clipboard!', 'success');
}

// ===== NOTIFICATION =====
function showNotification(message, type = 'info') {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const colors = { success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#6366f1' };
  const icons = { success: 'fas fa-check-circle', error: 'fas fa-circle-xmark', warning: 'fas fa-triangle-exclamation', info: 'fas fa-circle-info' };

  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem; z-index: 5000;
    background: #0d0d18; border: 1px solid ${colors[type]}40;
    border-left: 3px solid ${colors[type]};
    border-radius: 12px; padding: 1rem 1.5rem;
    display: flex; align-items: center; gap: 0.75rem;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
    animation: slideIn 0.3s ease; max-width: 350px;
    font-size: 0.875rem; color: #f1f5f9;
    backdrop-filter: blur(20px);
  `;
  notif.innerHTML = `<i class="${icons[type]}" style="color:${colors[type]};font-size:1.1rem"></i><span>${message}</span>`;

  const style = document.createElement('style');
  style.textContent = `@keyframes slideIn { from { opacity: 0; transform: translateX(100%); } to { opacity: 1; transform: translateX(0); } }`;
  document.head.appendChild(style);
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 4000);
}

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .step-content, .pricing-card').forEach(el => {
  observer.observe(el);
});

// ===== UTILITY =====
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Initial nav state
  updateActiveNav();
  // Animate hero score ring on load
  setTimeout(() => {
    const heroCircle = document.querySelector('.score-circle');
    if (heroCircle) heroCircle.style.strokeDashoffset = '56';
  }, 500);
});
