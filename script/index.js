const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".feature__content .section__subheader", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".feature__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".feature__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".feature__btn", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".feature__card", {
  duration: 1000,
  interval: 500,
  delay: 2000,
});

ScrollReveal().reveal(".banner__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".specs__card", {
  duration: 1000,
  interval: 500,
});

ScrollReveal().reveal(".product__content img", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".product__content p", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".product__btn", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".product__list li", {
  duration: 1000,
  interval: 500,
  delay: 1500,
});

// Upload functionality
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const previewArea = document.getElementById('previewArea');
const previewImage = document.getElementById('previewImage');
const analyzeBtn = document.getElementById('analyzeBtn');
const resetBtn = document.getElementById('resetBtn');
const resultArea = document.getElementById('resultArea');
const resultStatus = document.getElementById('resultStatus');
const resultPercentage = document.getElementById('resultPercentage');

// File input change handler
fileInput.addEventListener('change', function(e) {
  handleFile(e.target.files[0]);
});

// Drag and drop handlers
uploadArea.addEventListener('dragover', function(e) {
  e.preventDefault();
  uploadArea.style.borderColor = '#764ba2';
  uploadArea.style.background = '#f8f9ff';
});

uploadArea.addEventListener('dragleave', function(e) {
  e.preventDefault();
  uploadArea.style.borderColor = '#667eea';
  uploadArea.style.background = 'white';
});

uploadArea.addEventListener('drop', function(e) {
  e.preventDefault();
  uploadArea.style.borderColor = '#667eea';
  uploadArea.style.background = 'white';
  
  const file = e.dataTransfer.files[0];
  handleFile(file);
});

// Handle file function
function handleFile(file) {
  if (!file) return;
  
  // Validate file type
  if (!file.type.startsWith('image/')) {
    alert('Mohon upload file gambar (JPG, PNG, JPEG)');
    return;
  }
  
  // Validate file size (5MB)
  if (file.size > 5 * 1024 * 1024) {
    alert('Ukuran file terlalu besar. Maksimal 5MB');
    return;
  }
  
  // Read and display image
  const reader = new FileReader();
  reader.onload = function(e) {
    previewImage.src = e.target.result;
    uploadArea.style.display = 'none';
    previewArea.style.display = 'block';
    resultArea.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

// Analyze button handler
analyzeBtn.addEventListener('click', function() {
  // Show loading state
  analyzeBtn.textContent = 'Menganalisis...';
  analyzeBtn.disabled = true;
  
  // Simulate AI analysis (replace with actual API call)
  setTimeout(function() {
    // Random result for demonstration
    const hasPneumonia = Math.random() > 0.5;
    const confidence = (Math.random() * 30 + 70).toFixed(1);
    
    // Display results
    resultArea.style.display = 'block';
    
    if (hasPneumonia) {
      resultStatus.textContent = '⚠️ Terdeteksi Indikasi Pneumonia';
      resultStatus.style.background = '#fee';
      resultStatus.style.color = '#c00';
    } else {
      resultStatus.textContent = '✓ Tidak Terdeteksi Pneumonia';
      resultStatus.style.background = '#efe';
      resultStatus.style.color = '#060';
    }
    
    resultPercentage.textContent = `Tingkat Kepercayaan: ${confidence}%`;
    
    // Reset analyze button
    analyzeBtn.textContent = 'Analisis Sekarang';
    analyzeBtn.disabled = false;
    
    // Scroll to results
    resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 2000);
});

// Reset button handler
resetBtn.addEventListener('click', function() {
  fileInput.value = '';
  uploadArea.style.display = 'block';
  previewArea.style.display = 'none';
  resultArea.style.display = 'none';
});