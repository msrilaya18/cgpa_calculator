// Constants
const GRADE_POINTS = {
    'S': 10,
    'A': 9,
    'B': 8,
    'C': 7,
    'D': 6,
    'E': 5,
    'F': 0
};

// Standard VIT Recruiters Database
const RECRUITERS = [
    {
        name: 'Google',
        ctc: 35.0,
        cgpaCutoff: 9.0,
        activeBacklogsMax: 0,
        historyBacklogsMax: 0,
        branches: ['CSE', 'ECE'],
        min10th: 80,
        min12th: 80,
        icon: 'fa-brands fa-google',
        tier: 'marquee'
    },
    {
        name: 'Microsoft',
        ctc: 42.0,
        cgpaCutoff: 8.5,
        activeBacklogsMax: 0,
        historyBacklogsMax: 0,
        branches: ['CSE', 'ECE', 'EEE'],
        min10th: 75,
        min12th: 75,
        icon: 'fa-brands fa-microsoft',
        tier: 'marquee'
    },
    {
        name: 'De Shaw',
        ctc: 38.0,
        cgpaCutoff: 9.0,
        activeBacklogsMax: 0,
        historyBacklogsMax: 0,
        branches: ['CSE', 'ECE'],
        min10th: 80,
        min12th: 80,
        icon: 'fa-solid fa-laptop-code',
        tier: 'marquee'
    },
    {
        name: 'Amazon',
        ctc: 28.5,
        cgpaCutoff: 8.0,
        activeBacklogsMax: 0,
        historyBacklogsMax: 1,
        branches: ['CSE', 'ECE', 'EEE'],
        min10th: 70,
        min12th: 70,
        icon: 'fa-brands fa-amazon',
        tier: 'marquee'
    },
    {
        name: 'JP Morgan Chase',
        ctc: 17.7,
        cgpaCutoff: 8.0,
        activeBacklogsMax: 0,
        historyBacklogsMax: 0,
        branches: ['CSE', 'ECE', 'EEE'],
        min10th: 70,
        min12th: 70,
        icon: 'fa-solid fa-building-columns',
        tier: 'superdream'
    },
    {
        name: 'Intel',
        ctc: 14.2,
        cgpaCutoff: 7.8,
        activeBacklogsMax: 0,
        historyBacklogsMax: 1,
        branches: ['CSE', 'ECE', 'EEE', 'MECH'],
        min10th: 65,
        min12th: 65,
        icon: 'fa-solid fa-microchip',
        tier: 'superdream'
    },
    {
        name: 'Schneider Electric',
        ctc: 8.5,
        cgpaCutoff: 7.0,
        activeBacklogsMax: 0,
        historyBacklogsMax: 2,
        branches: ['ECE', 'EEE', 'MECH', 'CIVIL'],
        min10th: 60,
        min12th: 60,
        icon: 'fa-solid fa-bolt-lightning',
        tier: 'dream'
    },
    {
        name: 'Ford Motors',
        ctc: 6.8,
        cgpaCutoff: 6.5,
        activeBacklogsMax: 0,
        historyBacklogsMax: 3,
        branches: ['ECE', 'EEE', 'MECH', 'CSE'],
        min10th: 60,
        min12th: 60,
        icon: 'fa-solid fa-car',
        tier: 'dream'
    },
    {
        name: 'TCS Digital',
        ctc: 7.0,
        cgpaCutoff: 7.0,
        activeBacklogsMax: 0,
        historyBacklogsMax: 0,
        branches: ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'BIO', 'OTHER'],
        min10th: 60,
        min12th: 60,
        icon: 'fa-solid fa-brain',
        tier: 'dream'
    },
    {
        name: 'Wipro Turbo',
        ctc: 6.5,
        cgpaCutoff: 6.5,
        activeBacklogsMax: 0,
        historyBacklogsMax: 1,
        branches: ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'BIO', 'OTHER'],
        min10th: 60,
        min12th: 60,
        icon: 'fa-solid fa-code-branch',
        tier: 'dream'
    },
    {
        name: 'TCS Ninja',
        ctc: 3.6,
        cgpaCutoff: 6.0,
        activeBacklogsMax: 1,
        historyBacklogsMax: 4,
        branches: ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'BIO', 'OTHER'],
        min10th: 60,
        min12th: 60,
        icon: 'fa-solid fa-keyboard',
        tier: 'regular'
    },
    {
        name: 'Cognizant GenC',
        ctc: 4.0,
        cgpaCutoff: 6.0,
        activeBacklogsMax: 2,
        historyBacklogsMax: 5,
        branches: ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'BIO', 'OTHER'],
        min10th: 60,
        min12th: 60,
        icon: 'fa-solid fa-network-wired',
        tier: 'regular'
    }
];

// App State
let appMode = 'detailed';
let semesters = [];
let quickCGPA = 0.0;
let quickCredits = 0;

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    runCalculations();
});

// Load Data from LocalStorage or Seed Defaults
function loadSavedData() {
    const saved = localStorage.getItem('v_eligible_data');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            appMode = parsed.appMode || 'detailed';
            semesters = parsed.semesters || [];
            quickCGPA = parsed.quickCGPA || 0.0;
            quickCredits = parsed.quickCredits || 0;
            
            // Sync quick input UI fields
            document.getElementById('quickCurrentCGPA').value = quickCGPA || '';
            document.getElementById('quickTotalCredits').value = quickCredits || '';
            
            // Sync Profile details if saved
            if (parsed.profile) {
                document.getElementById('profileBranch').value = parsed.profile.branch || 'CSE';
                document.getElementById('profile10th').value = parsed.profile.pct10 || '';
                document.getElementById('profile12th').value = parsed.profile.pct12 || '';
                document.getElementById('profileActiveBacklogs').value = parsed.profile.activeBacklogs ?? 0;
                document.getElementById('profileHistoryBacklogs').value = parsed.profile.historyBacklogs ?? 0;
            }
        } catch (e) {
            console.error("Error parsing saved data", e);
            seedDefaultData();
        }
    } else {
        seedDefaultData();
    }
    
    // Set UI Mode state
    setCalculationMode(appMode, false);
}

// Seed Default Semesters for First Time User
function seedDefaultData() {
    semesters = [
        {
            id: 'sem_1',
            name: 'Semester 1',
            courses: [
                { id: 'c_1_1', name: 'Calculus for Engineers', credits: 4, grade: 'A' },
                { id: 'c_1_2', name: 'Engineering Physics', credits: 4, grade: 'B' },
                { id: 'c_1_3', name: 'Basic Electrical Engineering', credits: 3, grade: 'S' },
                { id: 'c_1_4', name: 'Problem Solving & Programming', credits: 4, grade: 'A' }
            ]
        },
        {
            id: 'sem_2',
            name: 'Semester 2',
            courses: [
                { id: 'c_2_1', name: 'Linear Algebra & Diff Equations', credits: 4, grade: 'S' },
                { id: 'c_2_2', name: 'Engineering Chemistry', credits: 4, grade: 'A' },
                { id: 'c_2_3', name: 'Structured Programming in C', credits: 4, grade: 'S' },
                { id: 'c_2_4', name: 'Technical English Communication', credits: 2, grade: 'A' }
            ]
        }
    ];
    quickCGPA = 8.5;
    quickCredits = 29;
    
    document.getElementById('quickCurrentCGPA').value = 8.5;
    document.getElementById('quickTotalCredits').value = 29;
    
    // Set some sample profile inputs
    document.getElementById('profile10th').value = 90;
    document.getElementById('profile12th').value = 88;
    document.getElementById('profileActiveBacklogs').value = 0;
    document.getElementById('profileHistoryBacklogs').value = 0;
}

// Save Current State to LocalStorage
function saveData() {
    const profile = {
        branch: document.getElementById('profileBranch').value,
        pct10: parseFloat(document.getElementById('profile10th').value) || 0,
        pct12: parseFloat(document.getElementById('profile12th').value) || 0,
        activeBacklogs: parseInt(document.getElementById('profileActiveBacklogs').value) ?? 0,
        historyBacklogs: parseInt(document.getElementById('profileHistoryBacklogs').value) ?? 0
    };
    
    const state = {
        appMode,
        semesters,
        quickCGPA,
        quickCredits,
        profile
    };
    
    localStorage.setItem('v_eligible_data', JSON.stringify(state));
}

// Toggle Calculation Modes (Detailed vs Quick)
function setCalculationMode(mode, triggerSave = true) {
    appMode = mode;
    
    const btnDetailed = document.getElementById('btnDetailedMode');
    const btnQuick = document.getElementById('btnQuickMode');
    const panelDetailed = document.getElementById('detailedCalculations');
    const panelQuick = document.getElementById('quickEntryPanel');
    
    if (mode === 'detailed') {
        btnDetailed.classList.add('active');
        btnQuick.classList.remove('active');
        panelDetailed.classList.remove('hidden');
        panelQuick.classList.add('hidden');
    } else {
        btnQuick.classList.add('active');
        btnDetailed.classList.remove('active');
        panelQuick.classList.remove('hidden');
        panelDetailed.classList.add('hidden');
    }
    
    if (triggerSave) saveData();
    runCalculations();
}

// Generate unique IDs
function generateUUID(prefix) {
    return prefix + '_' + Math.random().toString(36).substr(2, 9);
}

// Add New Semester Card
function addNewSemester() {
    const semIndex = semesters.length + 1;
    const semId = generateUUID('sem');
    
    const newSemObj = {
        id: semId,
        name: `Semester ${semIndex}`,
        courses: [
            { id: generateUUID('c'), name: 'New Course', credits: 3, grade: 'S' }
        ]
    };
    
    semesters.push(newSemObj);
    saveData();
    renderSemesters();
    runCalculations();
}

// Delete Semester Card
function deleteSemester(semId) {
    semesters = semesters.filter(s => s.id !== semId);
    
    // Rename semesters so they sequence nicely
    semesters.forEach((sem, idx) => {
        if (sem.name.startsWith('Semester')) {
            sem.name = `Semester ${idx + 1}`;
        }
    });
    
    saveData();
    renderSemesters();
    runCalculations();
}

// Add Course Row to Semester
function addNewCourse(semId) {
    const sem = semesters.find(s => s.id === semId);
    if (!sem) return;
    
    sem.courses.push({
        id: generateUUID('c'),
        name: 'New Course',
        credits: 3,
        grade: 'S'
    });
    
    saveData();
    renderSemesters();
    runCalculations();
}

// Delete Course Row
function deleteCourse(semId, courseId) {
    const sem = semesters.find(s => s.id === semId);
    if (!sem) return;
    
    sem.courses = sem.courses.filter(c => c.id !== courseId);
    saveData();
    renderSemesters();
    runCalculations();
}

// Update individual course data row
function updateCourseData(semId, courseId, field, value) {
    const sem = semesters.find(s => s.id === semId);
    if (!sem) return;
    
    const course = sem.courses.find(c => c.id === courseId);
    if (!course) return;
    
    if (field === 'name') {
        course.name = value;
    } else if (field === 'credits') {
        course.credits = parseInt(value) || 0;
    } else if (field === 'grade') {
        course.grade = value;
    }
    
    saveData();
    
    // Calculate SGPAs and CGPAs dynamically without re-rendering HTML structure (prevents focus losses)
    calculateDetailedCGPA(false); 
}

// Render the semester cards into container
function renderSemesters() {
    const container = document.getElementById('semestersContainer');
    container.innerHTML = '';
    
    if (semesters.length === 0) {
        container.innerHTML = `
            <div class="empty-sem-state">
                <i class="fa-solid fa-folder-open"></i>
                <p>No semester records added yet. Click 'Add Semester' above to start.</p>
            </div>
        `;
        return;
    }
    
    semesters.forEach((sem) => {
        const semCard = document.createElement('div');
        semCard.className = 'sem-card';
        semCard.id = `card_${sem.id}`;
        
        let courseRowsHtml = '';
        sem.courses.forEach((c) => {
            courseRowsHtml += `
                <div class="course-row" id="row_${c.id}">
                    <input type="text" value="${c.name}" placeholder="Course Title" oninput="updateCourseData('${sem.id}', '${c.id}', 'name', this.value)">
                    <select onchange="updateCourseData('${sem.id}', '${c.id}', 'credits', this.value)">
                        <option value="1" ${c.credits === 1 ? 'selected' : ''}>1 Cr</option>
                        <option value="2" ${c.credits === 2 ? 'selected' : ''}>2 Cr</option>
                        <option value="3" ${c.credits === 3 ? 'selected' : ''}>3 Cr</option>
                        <option value="4" ${c.credits === 4 ? 'selected' : ''}>4 Cr</option>
                        <option value="5" ${c.credits === 5 ? 'selected' : ''}>5 Cr</option>
                    </select>
                    <select onchange="updateCourseData('${sem.id}', '${c.id}', 'grade', this.value)">
                        <option value="S" ${c.grade === 'S' ? 'selected' : ''}>S (10)</option>
                        <option value="A" ${c.grade === 'A' ? 'selected' : ''}>A (9)</option>
                        <option value="B" ${c.grade === 'B' ? 'selected' : ''}>B (8)</option>
                        <option value="C" ${c.grade === 'C' ? 'selected' : ''}>C (7)</option>
                        <option value="D" ${c.grade === 'D' ? 'selected' : ''}>D (6)</option>
                        <option value="E" ${c.grade === 'E' ? 'selected' : ''}>E (5)</option>
                        <option value="F" ${c.grade === 'F' ? 'selected' : ''}>F (0)</option>
                    </select>
                    <button type="button" class="btn-delete-course" onclick="deleteCourse('${sem.id}', '${c.id}')" title="Delete Course">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        });
        
        semCard.innerHTML = `
            <div class="sem-header">
                <span class="sem-title">${sem.name}</span>
                <div class="sem-actions">
                    <span class="sem-gpa-badge" id="gpa_${sem.id}">SGPA: 0.00</span>
                    <button type="button" class="btn-delete-sem" onclick="deleteSemester('${sem.id}')" title="Delete Semester">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
            <div class="course-rows">
                ${courseRowsHtml}
            </div>
            <button type="button" class="btn-add-course" onclick="addNewCourse('${sem.id}')">
                <i class="fa-solid fa-plus-circle"></i> Add Course
            </button>
        `;
        
        container.appendChild(semCard);
    });
}

// Core calculation entry point
function runCalculations() {
    if (appMode === 'detailed') {
        calculateDetailedCGPA(true);
    } else {
        calculateQuickCGPA();
    }
}

// Recalculates CGPA and SGPA when in Detailed Mode
function calculateDetailedCGPA(shouldRenderList = true) {
    if (shouldRenderList) {
        renderSemesters();
    }
    
    let totalGradeCreditsSum = 0;
    let totalCreditsSum = 0;
    
    semesters.forEach((sem) => {
        let semGradeCreditsSum = 0;
        let semCreditsSum = 0;
        
        sem.courses.forEach((c) => {
            const points = GRADE_POINTS[c.grade] ?? 0;
            semGradeCreditsSum += points * c.credits;
            semCreditsSum += c.credits;
        });
        
        const sgpa = semCreditsSum > 0 ? (semGradeCreditsSum / semCreditsSum) : 0.0;
        const gpaElement = document.getElementById(`gpa_${sem.id}`);
        if (gpaElement) {
            gpaElement.innerText = `SGPA: ${sgpa.toFixed(2)}`;
        }
        
        totalGradeCreditsSum += semGradeCreditsSum;
        totalCreditsSum += semCreditsSum;
    });
    
    const cgpa = totalCreditsSum > 0 ? (totalGradeCreditsSum / totalCreditsSum) : 0.0;
    
    // Update Dashboard State
    updateDashboardUI(cgpa, totalCreditsSum);
}

// Recalculates CGPA from Quick Input Fields
function calculateQuickCGPA() {
    const cgpaVal = parseFloat(document.getElementById('quickCurrentCGPA').value) || 0.0;
    const creditsVal = parseInt(document.getElementById('quickTotalCredits').value) || 0;
    
    quickCGPA = Math.min(10, Math.max(0, cgpaVal));
    quickCredits = Math.max(0, creditsVal);
    
    updateDashboardUI(quickCGPA, quickCredits);
}

// Helper to calculate CGPA from quick inputs
function updateQuickCGPA() {
    calculateQuickCGPA();
    saveData();
}

// Updates the top standing dashboard and triggers placement checks
function updateDashboardUI(cgpa, credits) {
    const dashboardCGPAVal = document.getElementById('dashboardCGPA');
    const dashboardCreditsVal = document.getElementById('dashboardCredits');
    const dashboardBacklogsVal = document.getElementById('dashboardBacklogs');
    
    dashboardCGPAVal.innerText = cgpa.toFixed(2);
    dashboardCreditsVal.innerText = credits;
    
    const activeBacklogs = parseInt(document.getElementById('profileActiveBacklogs').value) || 0;
    dashboardBacklogsVal.innerText = activeBacklogs;
    
    // Add text color indicators for CGPA
    if (cgpa >= 9.0) {
        dashboardCGPAVal.className = 'stat-val text-primary'; // purple
    } else if (cgpa >= 8.0) {
        dashboardCGPAVal.className = 'stat-val text-accent'; // cyan
    } else if (cgpa >= 6.0) {
        dashboardCGPAVal.style.color = '#10b981'; // green
    } else {
        dashboardCGPAVal.className = 'stat-val text-error'; // red
    }
    
    runPlacementAssessment();
}

// Core Eligibility Assessor
function runPlacementAssessment() {
    // Retrieve metrics from calculations & inputs
    let cgpa = 0.0;
    let credits = 0;
    
    if (appMode === 'detailed') {
        let totalGradeCreditsSum = 0;
        let totalCreditsSum = 0;
        semesters.forEach((sem) => {
            sem.courses.forEach((c) => {
                const points = GRADE_POINTS[c.grade] ?? 0;
                totalGradeCreditsSum += points * c.credits;
                totalCreditsSum += c.credits;
            });
        });
        cgpa = totalCreditsSum > 0 ? (totalGradeCreditsSum / totalCreditsSum) : 0.0;
        credits = totalCreditsSum;
    } else {
        cgpa = parseFloat(document.getElementById('quickCurrentCGPA').value) || 0.0;
        credits = parseInt(document.getElementById('quickTotalCredits').value) || 0;
    }
    
    const branch = document.getElementById('profileBranch').value;
    const pct10 = parseFloat(document.getElementById('profile10th').value) || 0;
    const pct12 = parseFloat(document.getElementById('profile12th').value) || 0;
    const activeBacklogs = parseInt(document.getElementById('profileActiveBacklogs').value) || 0;
    const historyBacklogs = parseInt(document.getElementById('profileHistoryBacklogs').value) || 0;
    
    // Calculate eligibility percentages & states for Tiers
    updateTierUI('Marquee', checkTierEligibility('marquee', cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch));
    updateTierUI('SuperDream', checkTierEligibility('superdream', cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch));
    updateTierUI('Dream', checkTierEligibility('dream', cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch));
    updateTierUI('Regular', checkTierEligibility('regular', cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch));
    
    // Render and filter standard recruiters list
    renderCompanies(cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch);
    
    saveData();
}

// Specific check for each tier
function checkTierEligibility(tier, cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch) {
    let cgpaReq = 0.0;
    let maxActiveBacklogs = 0;
    let maxHistoryBacklogs = 99;
    let min10th = 60;
    let min12th = 60;
    
    switch (tier) {
        case 'marquee':
            cgpaReq = 8.5;
            maxActiveBacklogs = 0;
            maxHistoryBacklogs = 0;
            min10th = 75;
            min12th = 75;
            break;
        case 'superdream':
            cgpaReq = 8.0;
            maxActiveBacklogs = 0;
            maxHistoryBacklogs = 1;
            min10th = 70;
            min12th = 70;
            break;
        case 'dream':
            cgpaReq = 7.0;
            maxActiveBacklogs = 0;
            maxHistoryBacklogs = 3;
            min10th = 60;
            min12th = 60;
            break;
        case 'regular':
            cgpaReq = 6.0;
            maxActiveBacklogs = 2;
            maxHistoryBacklogs = 5;
            min10th = 60;
            min12th = 60;
            break;
    }
    
    const errors = [];
    if (cgpa < cgpaReq) errors.push(`CGPA < ${cgpaReq.toFixed(2)}`);
    if (activeBacklogs > maxActiveBacklogs) errors.push(`Active Backlogs > ${maxActiveBacklogs}`);
    if (historyBacklogs > maxHistoryBacklogs) errors.push(`History of Backlogs > ${maxHistoryBacklogs}`);
    if (pct10 < min10th) errors.push(`10th Class < ${min10th}%`);
    if (pct12 < min12th) errors.push(`12th Class < ${min12th}%`);
    
    // Special branch restrictions for Marquee (typically only CSE/ECE/EEE allowed)
    if (tier === 'marquee' && !['CSE', 'ECE', 'EEE'].includes(branch)) {
        errors.push(`Branch ${branch} ineligible`);
    }
    
    // Progress calculation toward cutoff (normalized to 100%)
    let progressPct = 0;
    if (errors.length === 0) {
        progressPct = 100;
    } else {
        // Calculate a visual progress bar indicating how close the student is to meeting requirements
        let cgpaWeight = Math.min(100, (cgpa / cgpaReq) * 100);
        let backlogsWeight = activeBacklogs > maxActiveBacklogs ? 20 : 100;
        let schoolWeight = ((pct10 / min10th) + (pct12 / min12th)) * 50;
        progressPct = Math.round((cgpaWeight * 0.6) + (backlogsWeight * 0.2) + (schoolWeight * 0.2));
        progressPct = Math.min(95, Math.max(15, progressPct)); // cap at 95% if there are errors, minimum 15%
    }
    
    return {
        isEligible: errors.length === 0,
        progress: progressPct,
        reasons: errors
    };
}

// Updates visual indicator for each Placement tier
function updateTierUI(tierName, statusObj) {
    const statusBadge = document.getElementById(`status${tierName}`);
    const progressBar = document.getElementById(`progress${tierName}`);
    const descText = document.getElementById(`desc${tierName}`);
    
    if (statusObj.isEligible) {
        statusBadge.innerText = "Eligible";
        statusBadge.className = "tier-status badge badge-eligible";
        progressBar.style.width = "100%";
    } else {
        statusBadge.innerText = "Ineligible";
        statusBadge.className = "tier-status badge badge-ineligible";
        progressBar.style.width = `${statusObj.progress}%`;
    }
    
    // Include specific failure reasons in description if any
    let reqText = '';
    switch (tierName) {
        case 'Marquee':
            reqText = "Requires CGPA &ge; 8.50, 0 Active Backlogs, CSE/ECE/EEE";
            break;
        case 'SuperDream':
            reqText = "Requires CGPA &ge; 8.00, 0 Active Backlogs";
            break;
        case 'Dream':
            reqText = "Requires CGPA &ge; 7.00, 0 Active Backlogs";
            break;
        case 'Regular':
            reqText = "Requires CGPA &ge; 6.00, &le; 2 Active Backlogs";
            break;
    }
    
    if (statusObj.reasons.length > 0) {
        descText.innerHTML = `<span class="text-error"><i class="fa-solid fa-triangle-exclamation"></i> Failures: ${statusObj.reasons.join(', ')}</span>`;
    } else {
        descText.innerHTML = `<span class="text-success"><i class="fa-solid fa-circle-check"></i> Meets all criteria</span>`;
    }
}

// Render company cards based on current academic profile
function renderCompanies(cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch) {
    const grid = document.getElementById('companiesGrid');
    
    // Save scroll position
    const scrollPos = grid.scrollTop;
    
    // Run search filter
    const query = document.getElementById('companySearch').value.toLowerCase();
    const filter = document.getElementById('eligibilityFilter').value;
    
    // Evaluate eligibility for each company
    const evaluated = RECRUITERS.map(c => {
        const errors = [];
        if (cgpa < c.cgpaCutoff) errors.push(`CGPA < ${c.cgpaCutoff.toFixed(2)}`);
        if (activeBacklogs > c.activeBacklogsMax) errors.push(`Backlogs > ${c.activeBacklogsMax}`);
        if (historyBacklogs > c.historyBacklogsMax) errors.push(`History > ${c.historyBacklogsMax}`);
        if (pct10 < c.min10th) errors.push(`10th < ${c.min10th}%`);
        if (pct12 < c.min12th) errors.push(`12th < ${c.min12th}%`);
        if (!c.branches.includes(branch) && c.branches[0] !== 'All') {
            errors.push(`Branch ${branch} unsupported`);
        }
        
        return {
            ...c,
            isEligible: errors.length === 0,
            reasons: errors
        };
    });
    
    // Filter
    let filtered = evaluated.filter(c => {
        return c.name.toLowerCase().includes(query);
    });
    
    if (filter === 'eligible') {
        filtered = filtered.filter(c => c.isEligible);
    } else if (filter === 'ineligible') {
        filtered = filtered.filter(c => !c.isEligible);
    }
    
    // Render
    grid.innerHTML = '';
    
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-sem-state" style="grid-column: span 2;">
                <i class="fa-solid fa-magnifying-glass-minus"></i>
                <p>No companies match your filters.</p>
            </div>
        `;
        document.getElementById('recruitersCount').innerText = '0 Companies';
        return;
    }
    
    document.getElementById('recruitersCount').innerText = `${filtered.length} Companies`;
    
    filtered.forEach(c => {
        const card = document.createElement('div');
        card.className = 'company-card';
        
        const badgeClass = c.isEligible ? 'badge-eligible' : 'badge-ineligible';
        const badgeLabel = c.isEligible ? 'Eligible' : 'Ineligible';
        
        let reasonsHtml = '';
        if (!c.isEligible) {
            reasonsHtml = `<div class="text-error" style="font-size: 0.7rem; margin-top: 2px;">
                <i class="fa-solid fa-circle-xmark"></i> ${c.reasons.join(', ')}
            </div>`;
        } else {
            reasonsHtml = `<div class="text-success" style="font-size: 0.7rem; margin-top: 2px;">
                <i class="fa-solid fa-circle-check"></i> Qualified
            </div>`;
        }
        
        card.innerHTML = `
            <div class="comp-header">
                <div>
                    <span class="comp-name"><i class="${c.icon}" style="margin-right: 0.4rem; color: var(--color-primary);"></i>${c.name}</span>
                    ${reasonsHtml}
                </div>
                <span class="comp-ctc">${c.ctc.toFixed(1)} LPA</span>
            </div>
            
            <div class="comp-meta-info">
                <div>
                    <span>Min CGPA:</span>
                    <span class="info-val">${c.cgpaCutoff.toFixed(2)}</span>
                </div>
                <div>
                    <span>Max Backlogs:</span>
                    <span class="info-val">${c.activeBacklogsMax}</span>
                </div>
                <div>
                    <span>Academics (10/12):</span>
                    <span class="info-val">${c.min10th}% / ${c.min12th}%</span>
                </div>
            </div>
            
            <div class="comp-footer">
                <span class="comp-tier-lbl">Tier: <span style="text-transform: capitalize; font-weight:700;" class="text-${c.tier}">${c.tier}</span></span>
                <span class="badge ${badgeClass}">${badgeLabel}</span>
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    // Restore scroll position
    grid.scrollTop = scrollPos;
}

// Filter triggers on input change
function filterCompanies() {
    // Run recalculations which includes rendering filtered list
    let cgpa = 0.0;
    if (appMode === 'detailed') {
        let totalGradeCreditsSum = 0;
        let totalCreditsSum = 0;
        semesters.forEach((sem) => {
            sem.courses.forEach((c) => {
                const points = GRADE_POINTS[c.grade] ?? 0;
                totalGradeCreditsSum += points * c.credits;
                totalCreditsSum += c.credits;
            });
        });
        cgpa = totalCreditsSum > 0 ? (totalGradeCreditsSum / totalCreditsSum) : 0.0;
    } else {
        cgpa = parseFloat(document.getElementById('quickCurrentCGPA').value) || 0.0;
    }
    
    const branch = document.getElementById('profileBranch').value;
    const pct10 = parseFloat(document.getElementById('profile10th').value) || 0;
    const pct12 = parseFloat(document.getElementById('profile12th').value) || 0;
    const activeBacklogs = parseInt(document.getElementById('profileActiveBacklogs').value) || 0;
    const historyBacklogs = parseInt(document.getElementById('profileHistoryBacklogs').value) || 0;
    
    renderCompanies(cgpa, activeBacklogs, historyBacklogs, pct10, pct12, branch);
}

// Target CGPA Solver Algorithm
function calculateTargetPlan() {
    const targetCGPA = parseFloat(document.getElementById('planTargetCGPA').value);
    const futureCredits = parseInt(document.getElementById('planFutureCredits').value);
    
    const targetBox = document.getElementById('targetResults');
    targetBox.classList.remove('hidden');
    
    if (isNaN(targetCGPA) || isNaN(futureCredits) || targetCGPA <= 0 || futureCredits <= 0) {
        targetBox.className = 'target-results-box error-plan';
        targetBox.innerHTML = `
            <div class="proj-title"><i class="fa-solid fa-triangle-exclamation"></i> Input Error</div>
            <p>Please enter valid numbers for Target CGPA (0-10) and Remaining Credits (>0).</p>
        `;
        return;
    }
    
    if (targetCGPA > 10.0) {
        targetBox.className = 'target-results-box error-plan';
        targetBox.innerHTML = `
            <div class="proj-title"><i class="fa-solid fa-triangle-exclamation"></i> Invalid Target</div>
            <p>Target CGPA cannot exceed VIT's maximum grade point of 10.00.</p>
        `;
        return;
    }
    
    let currentCGPA = 0.0;
    let currentCredits = 0;
    
    if (appMode === 'detailed') {
        let totalGradeCreditsSum = 0;
        let totalCreditsSum = 0;
        semesters.forEach((sem) => {
            sem.courses.forEach((c) => {
                const points = GRADE_POINTS[c.grade] ?? 0;
                totalGradeCreditsSum += points * c.credits;
                totalCreditsSum += c.credits;
            });
        });
        currentCGPA = totalCreditsSum > 0 ? (totalGradeCreditsSum / totalCreditsSum) : 0.0;
        currentCredits = totalCreditsSum;
    } else {
        currentCGPA = parseFloat(document.getElementById('quickCurrentCGPA').value) || 0.0;
        currentCredits = parseInt(document.getElementById('quickTotalCredits').value) || 0;
    }
    
    if (currentCredits === 0 && currentCGPA === 0) {
        // First semester student projection
        targetBox.className = 'target-results-box success-plan';
        targetBox.innerHTML = `
            <div class="proj-title"><i class="fa-solid fa-circle-info"></i> Freshman Mode</div>
            <p>Since you have 0 credits earned, you need an average SGPA of <strong>${targetCGPA.toFixed(2)}</strong> in your upcoming courses to achieve your goal.</p>
        `;
        return;
    }
    
    const totalCredits = currentCredits + futureCredits;
    const requiredGradePoints = (targetCGPA * totalCredits) - (currentCGPA * currentCredits);
    const requiredSGPA = requiredGradePoints / futureCredits;
    
    if (requiredSGPA > 10.0) {
        targetBox.className = 'target-results-box error-plan';
        targetBox.innerHTML = `
            <div class="proj-title"><i class="fa-solid fa-circle-xmark"></i> Mathematically Impossible</div>
            <p>To reach a CGPA of <strong>${targetCGPA.toFixed(2)}</strong>, you would need an average SGPA of <strong>${requiredSGPA.toFixed(2)}</strong> in your remaining courses. Since the maximum grade point is 10.0, this goal is out of reach.</p>
            <p style="margin-top:0.4rem; font-size:0.75rem; color:var(--text-muted);">Suggestion: Try increasing your remaining credits count or setting a slightly lower CGPA target.</p>
        `;
    } else if (requiredSGPA < 0) {
        targetBox.className = 'target-results-box success-plan';
        targetBox.innerHTML = `
            <div class="proj-title"><i class="fa-solid fa-circle-check"></i> Goal Secured</div>
            <p>You have already secured enough credits and grade points. Even with an SGPA of <strong>0.00</strong>, your final CGPA will remain above your target of ${targetCGPA.toFixed(2)}!</p>
        `;
    } else {
        const isHigh = requiredSGPA >= 9.0;
        const isMedium = requiredSGPA >= 8.0 && requiredSGPA < 9.0;
        
        if (isHigh) {
            targetBox.className = 'target-results-box warning-plan';
            targetBox.innerHTML = `
                <div class="proj-title"><i class="fa-solid fa-triangle-exclamation"></i> High Difficulty</div>
                <p>To reach a CGPA of <strong>${targetCGPA.toFixed(2)}</strong>, you need to score an average SGPA of <strong>${requiredSGPA.toFixed(2)}</strong> across your next <strong>${futureCredits}</strong> credits. This requires consistent S and A grades.</p>
            `;
        } else if (isMedium) {
            targetBox.className = 'target-results-box success-plan';
            targetBox.innerHTML = `
                <div class="proj-title"><i class="fa-solid fa-circle-check"></i> Moderately Achievable</div>
                <p>To reach a CGPA of <strong>${targetCGPA.toFixed(2)}</strong>, you need to maintain an average SGPA of <strong>${requiredSGPA.toFixed(2)}</strong> across your next <strong>${futureCredits}</strong> credits. This is very doable with focused study.</p>
            `;
        } else {
            targetBox.className = 'target-results-box success-plan';
            targetBox.innerHTML = `
                <div class="proj-title"><i class="fa-solid fa-circle-check"></i> Easily Achievable</div>
                <p>To reach a CGPA of <strong>${targetCGPA.toFixed(2)}</strong>, you need to maintain an average SGPA of <strong>${requiredSGPA.toFixed(2)}</strong> across your next <strong>${futureCredits}</strong> credits.</p>
            `;
        }
    }
}

// Toggle accordion elements
function toggleAccordion(id) {
    const el = document.getElementById(id);
    const arrow = document.getElementById(`arrow${id}`);
    
    if (el.classList.contains('hidden')) {
        el.classList.remove('hidden');
        arrow.classList.add('rotate');
    } else {
        el.classList.add('hidden');
        arrow.classList.remove('rotate');
    }
}

// Custom Company Simulation
function simulateCustomCompany() {
    const ctc = parseFloat(document.getElementById('simCTC').value) || 0;
    const cgpaReq = parseFloat(document.getElementById('simCGPA').value) || 0;
    const activeBacklogsMax = parseInt(document.getElementById('simBacklogs').value) ?? 0;
    const min10th = parseFloat(document.getElementById('sim10th').value) || 0;
    const min12th = parseFloat(document.getElementById('sim12th').value) || 0;
    
    const resultBox = document.getElementById('simResult');
    resultBox.classList.remove('hidden');
    
    // Get current student standing
    let currentCGPA = 0.0;
    if (appMode === 'detailed') {
        let totalGradeCreditsSum = 0;
        let totalCreditsSum = 0;
        semesters.forEach((sem) => {
            sem.courses.forEach((c) => {
                const points = GRADE_POINTS[c.grade] ?? 0;
                totalGradeCreditsSum += points * c.credits;
                totalCreditsSum += c.credits;
            });
        });
        currentCGPA = totalCreditsSum > 0 ? (totalGradeCreditsSum / totalCreditsSum) : 0.0;
    } else {
        currentCGPA = parseFloat(document.getElementById('quickCurrentCGPA').value) || 0.0;
    }
    
    const branch = document.getElementById('profileBranch').value;
    const pct10 = parseFloat(document.getElementById('profile10th').value) || 0;
    const pct12 = parseFloat(document.getElementById('profile12th').value) || 0;
    const activeBacklogs = parseInt(document.getElementById('profileActiveBacklogs').value) || 0;
    
    const checks = [
        { label: `CGPA (${currentCGPA.toFixed(2)} vs Min ${cgpaReq.toFixed(2)})`, pass: currentCGPA >= cgpaReq },
        { label: `Active Backlogs (${activeBacklogs} vs Max ${activeBacklogsMax})`, pass: activeBacklogs <= activeBacklogsMax },
        { label: `10th Grade (${pct10}% vs Min ${min10th}%)`, pass: pct10 >= min10th },
        { label: `12th Grade (${pct12}% vs Min ${min12th}%)`, pass: pct12 >= min12th }
    ];
    
    const eligible = checks.every(c => c.pass);
    
    let checksHtml = '';
    checks.forEach(c => {
        const icon = c.pass ? 'fa-solid fa-circle-check text-success' : 'fa-solid fa-circle-xmark text-error';
        checksHtml += `<li><i class="${icon}"></i> ${c.label}</li>`;
    });
    
    if (eligible) {
        resultBox.className = 'sim-result-box eligible';
        resultBox.innerHTML = `
            <div class="sim-status text-success"><i class="fa-solid fa-circle-check"></i> Eligible for this role!</div>
            <ul class="sim-details">
                ${checksHtml}
            </ul>
            <p style="margin-top: 0.4rem; font-size: 0.75rem; color: var(--text-secondary);">This company falls under the <strong>${ctc >= 20 ? 'Marquee' : ctc >= 10 ? 'Super Dream' : ctc >= 6 ? 'Dream' : 'Regular'}</strong> tier.</p>
        `;
    } else {
        resultBox.className = 'sim-result-box ineligible';
        resultBox.innerHTML = `
            <div class="sim-status text-error"><i class="fa-solid fa-circle-xmark"></i> Ineligible for this role</div>
            <ul class="sim-details">
                ${checksHtml}
            </ul>
        `;
    }
}
