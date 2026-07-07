let uploadedFile = null;

// DOM Elements
const uploadZone = document.querySelector(".upload-zone");
const analyzeBtn = document.querySelector(".analyze-btn");

const scoreElement = document.querySelector(".score-inner h2");
const scoreCircle = document.querySelector(".score-circle");
const foundSkillsContainer = document.querySelectorAll(".tags")[0];
const missingSkillsContainer = document.querySelectorAll(".tags")[1];

const fileBadge = document.querySelector(".file-badge");
const previewBox = document.querySelector(".preview-box");
const gradeElement = document.querySelector(".grade");
const scoreDescription = document.querySelector(".score-content p");

// -------------- Initialization ---------------
document.addEventListener("DOMContentLoaded", () => {
    createLoader();
    initializeUpload();
    fileBadge.style.display = "none";
});

// Create Loader
function createLoader() {
    const loader = document.createElement("div");
    loader.id = "loader";
    loader.innerHTML = `
        <div class="loader-content">
            <div class="spinner"></div>
            <h3>Analyzing Resume</h3>
            <p id="loaderText">Reading Resume....</p>
        </div>
    `;
    loader.style.display = "none";
    document.body.appendChild(loader);
}

// Upload Handling
function initializeUpload() {
    uploadZone.addEventListener("click", openFilePicker);
    uploadZone.addEventListener("dragover", handleDragOver);
    uploadZone.addEventListener("dragleave", handleDragLeave);
    uploadZone.addEventListener("drop", handleDrop);
}

function openFilePicker() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,.doc,.docx";

    input.onchange = (event) => {
        const file = event.target.files[0];
        if (file) {
            handleFile(file);
        }
    };

    input.click();
}

function handleDragOver(event) {
    event.preventDefault();
    uploadZone.style.borderColor = "#8B5CF6";
    uploadZone.style.background = "#F5F3FF";
}

function handleDragLeave() {
    uploadZone.style.borderColor = "#6366F1";
    uploadZone.style.background = "";
}

function handleDrop(event) {
    event.preventDefault();
    uploadZone.style.borderColor = "#6366F1";
    uploadZone.style.background = "";

    const file = event.dataTransfer.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Please upload a PDF or DOCX file.");
        return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
        alert("File size must be under 5MB");
        return;
    }

    uploadedFile = file;
    showFileBadge(file);
    showPreview(file);
}

// File Badge
function showFileBadge(file) {
    fileBadge.style.display = "inline-block";
    fileBadge.innerHTML = `✅ ${file.name}`;
}

// Preview
function showPreview(file) {
    if (file.type === "application/pdf") {
        const url = URL.createObjectURL(file);

        previewBox.innerHTML = `
            <iframe src="${url}"
                    width="100%"
                    height="100%"
                    style="border:none; border-radius:12px;"
            ></iframe>
        `;
    } else {
        previewBox.innerHTML = `
            <div style="text-align:center; padding:40px;">
                <h3>📃 ${file.name}</h3>
                <p>DOCX Preview Not Available</p>
            </div>
        `;
    }
}

// Loader
function showLoader() {
    const loader = document.getElementById("loader");
    const loaderText = document.getElementById("loaderText");

    loader.style.display = "flex";

    const messages = [
        "Reading Resume....",
        "Extracting Skills....",
        "Running ATS Analysis....",
        "Matching Job Keywords....",
        "Generating AI Reports...."
    ];

    let index = 0;
    loaderText.textContent = messages[index];

    const interval = setInterval(() => {
        index++;

        if (index < messages.length) {
            loaderText.textContent = messages[index];
        } else {
            clearInterval(interval);
        }
    }, 900);
}

function hideLoader() {
    document.getElementById("loader").style.display = "none";
}

// Score Animation
function animateScore(score) {
    let current = 0;

    const interval = setInterval(() => {
        current++;
        scoreElement.textContent = current;

        if (current >= score) {
            clearInterval(interval);
        }
    }, 20);
}

// Score Circle
function updateScoreCircle(score) {
    const degree = score * 3.6;
    let color = "#10B981";

    if (score < 80) {
        color = "#F59E0B";
    }
    if (score < 60) {
        color = "#EF4444";
    }

    scoreCircle.style.background = `conic-gradient(${color} ${degree}deg, #E2E8F0 ${degree}deg)`;
}

// ATS Progress
function animateProgressBars() {
    const bars = document.querySelectorAll(".progress-bar");
    const targets = [92, 86, 95];

    bars.forEach((bar, index) => {
        let width = 0;

        const interval = setInterval(() => {
            width++;
            bar.style.width = width + "%";

            if (width >= targets[index]) {
                clearInterval(interval);
            }
        }, 15);
    });
}

// Skills
function renderSkills(foundSkills, missingSkills) {
    foundSkillsContainer.innerHTML = "";
    missingSkillsContainer.innerHTML = "";

    foundSkills.forEach(skill => {
        foundSkillsContainer.innerHTML += `
            <div class="tag tag-found">${skill}</div>
        `;
    });

    missingSkills.forEach(skill => {
        missingSkillsContainer.innerHTML += `
            <div class="tag tag-missing">${skill}</div>
        `;
    });
}

// Recommendations
function renderRecommendations(recommendations) {
    const recommendationContainer = document.querySelectorAll(".section-card")[3];
    const oldItems = recommendationContainer.querySelectorAll(".recommendation");
    oldItems.forEach(item => item.remove());

    recommendations.forEach(text => {
        recommendationContainer.insertAdjacentHTML(
            "beforeend",
            `<div class="recommendation">
                <div class="recommendation-icon">💡</div>
                <div>${text}</div>
            </div>`
        );
    });
}

// Result Section
function updateResultInfo(score) {
    if (score >= 85) {
        gradeElement.textContent = "Grade A";
        scoreDescription.textContent = "Excellent ATS Compatibility. Your resume contains strong keywords and formatting.";
    } else if (score >= 70) {
        gradeElement.textContent = "Grade B";
        scoreDescription.textContent = "Good resume but could be improved with stronger keywords.";
    } else {
        gradeElement.textContent = "Grade C";
        scoreDescription.textContent = "Resume requires optimization for ATS systems.";
    }
}

// Mock AI Analysis
function performAIAnalysis() {
    const score = 87;

    animateScore(score);
    updateScoreCircle(score);
    animateProgressBars();
    updateResultInfo(score);

    renderSkills(
        ["Java", "Spring Boot", "React", "MySQL", "REST API", "Git", "JWT"],
        ["Docker", "AWS", "Kubernetes", "Microservices"]
    );

    renderRecommendations([
        "Add measurable achievements with percentages and numbers.",
        "Include AWS and Docker experience to improve ATS ranking.",
        "Add project impact and business outcomes.",
        "Customize resume summary according to the target role.",
        "Include relevant certifications and technical keywords."
    ]);
}

// Analyze Button
analyzeBtn.addEventListener("click", analyzeResume);

function analyzeResume() {
    if (!uploadedFile) {
        alert("Please upload your resume first");
        return;
    }

    showLoader();

    setTimeout(() => {
        hideLoader();
        performAIAnalysis();
    }, 5000);
}