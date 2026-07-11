// ==========================================
// 1. STATE MANAGEMENT (Your Frontend "Database")
// ==========================================
let applicationsArray = [];

// ==========================================
// 2. DOM ELEMENT SELECTORS
// ==========================================
const workspace = document.getElementById('trackingWorkspace');
const openFormBtn = document.getElementById('openFormBtn');
const closeFormBtn = document.getElementById('closeFormBtn');
const saveJobBtn = document.getElementById('saveJobBtn');
const formModal = document.getElementById('formModal');
const resetBtn = document.getElementById('resetBtn');
const statusFilter = document.getElementById('statusFilter');

// Form Input Elements
const companyInput = document.getElementById('companyInput');
const roleInput = document.getElementById('roleInput');
const statusInput = document.getElementById('statusInput');

// Metric Elements
const appliedCountText = document.getElementById('appliedCountText');
const interviewCountText = document.getElementById('interviewCountText');
const offerCountText = document.getElementById('offerCountText');
const totalAppsEl = document.getElementById('totalApps');
const interviewRateEl = document.getElementById('interviewRate');

// ==========================================
// 3. CORE RENDERING ENGINE
// ==========================================
function updateDashboardUI() {
    const activeFilter = statusFilter.value;
    
    // 💡 Fix 1: Re-defined 'filteredJobs' so the browser knows what to filter
    const filteredJobs = applicationsArray.filter(job => {
        if (activeFilter === 'All') return true;
        return job.status === activeFilter;
    });

    // 💡 Fix 2: Re-added the counting system to refresh the top counters
    let appliedCount = 0;
    let interviewCount = 0;
    let offerCount = 0;

    applicationsArray.forEach(job => {
        if (job.status === 'Applied') appliedCount++;
        if (job.status === 'Interviewing') interviewCount++;
        if (job.status === 'Offer') offerCount++;
    });

    // Update Top Counter Text
    appliedCountText.textContent = `Applied: ${appliedCount}`;
    interviewCountText.textContent = `Interviewing: ${interviewCount}`;
    offerCountText.textContent = `Offer: ${offerCount}`;

    // Update Bottom Overview Numbers
    const totalCount = applicationsArray.length;
    totalAppsEl.textContent = totalCount;
    
    const rate = totalCount > 0 ? Math.round((interviewCount / totalCount) * 100) : 0;
    interviewRateEl.textContent = `${rate}%`;

    // CONDITIONAL RENDER: Handle empty state cleanly inside the table body
    if (filteredJobs.length === 0) {
        workspace.innerHTML = `
            <div class="empty-state-message" style="border: none; margin: 0;">
                 Your tracking database is empty. Please apply to a company to begin!
            </div>
        `;
        return;
    }

    // Generate table rows dynamically
    let tableHTML = "";

    filteredJobs.forEach(job => {
        const statusClass = `status-${job.status.toLowerCase()}`;
        
        tableHTML += `
            <div class="table-row">
                <strong>${job.company}</strong>
                <span>${job.role}</span>
                <div>
                    <span class="status-cell ${statusClass}" onclick="cycleJobStatus(${job.id})">
                        ${job.status}
                    </span>
                </div>
                <button class="delete-btn" onclick="deleteJobApplication(${job.id})">Delete</button>
            </div>
        `;
    });

    workspace.innerHTML = tableHTML;
} // 💡 Fix 3: This function now safely closes right here at the very end!

// ==========================================
// 4. DATA MUTATION CONTROLLERS
// ==========================================

// Cycles status configuration values sequentially
window.cycleJobStatus = function(jobId) {
    applicationsArray = applicationsArray.map(job => {
        if (job.id === jobId) {
            let nextStatus = 'Applied';
            if (job.status === 'Applied') nextStatus = 'Interviewing';
            else if (job.status === 'Interviewing') nextStatus = 'Offer';
            else if (job.status === 'Offer') nextStatus = 'Applied';
            
            return { ...job, status: nextStatus };
        }
        return job;
    });
    updateDashboardUI();
};

// Captures form records and appends them cleanly
function saveNewJob() {
    const company = companyInput.value.trim();
    const role = roleInput.value.trim();
    const status = statusInput.value;

    if (!company || !role) {
        alert("Please complete all structural form text fields!");
        return;
    }

    const newJob = {
        id: Date.now(), 
        company: company,
        role: role,
        status: status
    };

    applicationsArray.push(newJob);
    
    // Clear forms and dismiss overlays cleanly
    companyInput.value = '';
    roleInput.value = '';
    formModal.classList.add('hidden');
    
    updateDashboardUI();
}

// Added the missing delete function logic back to handle deletions cleanly
window.deleteJobApplication = function(jobId) {
    if (confirm("Are you sure you want to remove this job application?")) {
        applicationsArray = applicationsArray.filter(job => job.id !== jobId);
        updateDashboardUI();
    }
};

// ==========================================
// 5. EVENT LISTENERS
// ==========================================
openFormBtn.addEventListener('click', () => formModal.classList.remove('hidden'));
closeFormBtn.addEventListener('click', () => formModal.classList.add('hidden'));
saveJobBtn.addEventListener('click', saveNewJob);
statusFilter.addEventListener('change', updateDashboardUI);
resetBtn.addEventListener('click', () => {
    applicationsArray = [];
    updateDashboardUI();
});

// Initialize display layers upon initial runtime startup
updateDashboardUI();

// ==========================================
// 7. MATERIAL STORAGE AND SECTION INTERACTIVITY
// ==========================================

// Global Memory Arrays
let materialsArray = []; // New local storage table for study materials
let leetcodeArray = []; // New local storage table for code problems
let notesArray = []; // 📝 Your new local notes database array

// DOM View Panels Selectors
const navItems = document.querySelectorAll('.nav-item');
const jobSection = document.getElementById('jobApplicationsSection');
const reviewSection = document.getElementById('technicalReviewSection');
const leetcodeSection = document.getElementById('leetcodeSection'); // New View Selector
const notesSection = document.getElementById('notesSection'); // New Notes View Selector

// Form Input Selectors for LeetCode Tracker
const saveProblemBtn = document.getElementById('saveProblemBtn');
const problemTitleInput = document.getElementById('problemTitleInput');
const problemPlatformInput = document.getElementById('problemPlatformInput');
const problemDescriptionInput = document.getElementById('problemDescriptionInput');
const problemSolutionInput = document.getElementById('problemSolutionInput');
const problemsWorkspace = document.getElementById('problemsWorkspace');

// Material Form Inputs Selectors
const uploadMaterialBtn = document.getElementById('uploadMaterialBtn');
const materialTitleInput = document.getElementById('materialTitleInput');
const materialCategoryInput = document.getElementById('materialCategoryInput');
const pdfFileInput = document.getElementById('pdfFileInput');

// Form Input Selectors for myNotes Section
const saveNoteBtn = document.getElementById('saveNoteBtn');
const noteTitleInput = document.getElementById('noteTitleInput');
const noteTypeInput = document.getElementById('noteTypeInput');
const notePriorityInput = document.getElementById('notePriorityInput');
const noteContentInput = document.getElementById('noteContentInput');
const notesWorkspace = document.getElementById('notesWorkspace');

const notesFormModal = document.getElementById('notesFormModal');
const openNotesFormBtn = document.getElementById('openNotesFormBtn');
const closeNotesFormBtn = document.getElementById('closeNotesFormBtn');

const listContainers = {
    'Java': document.getElementById('javaList'),
    'Spring Boot': document.getElementById('springList'),
    'JavaScript': document.getElementById('jsList'),
    'Java Enterprise': document.getElementById('eeList'),
    'Docker': document.getElementById('dockerList'),
    'Git': document.getElementById('gitList')
};

// --- MULTI-VIEW SWAP MECHANICS ---
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        const targetView = item.textContent.trim();
        
        // Universal View State Visibility Reset
        jobSection.classList.add('hidden-panel');
        reviewSection.classList.add('hidden-panel');
        leetcodeSection.classList.add('hidden-panel');
        notesSection.classList.add('hidden-panel');
        
        if (targetView.includes('Job Applications')) {
            jobSection.classList.remove('hidden-panel');
        } else if (targetView.includes('Technical Review')) {
            reviewSection.classList.remove('hidden-panel');
        } else if (targetView.includes('LeetCode Progress')) {
            leetcodeSection.classList.remove('hidden-panel');
            updateLeetCodeUI(); // Triggers UI compilation update loop
        } else if (targetView.includes('myNotes')) {
            notesSection.classList.remove('hidden-panel');
            updateNotesUI(); // Triggers UI compilation update loop
        }
    });
});


// ==========================================
// 8. LEETCODE CORE RENDER ENGINE & LISTENERS
// ==========================================

function updateLeetCodeUI() {
    if (leetcodeArray.length === 0) {
        problemsWorkspace.innerHTML = `
            <div class="empty-state-message" style="border: none; margin: 0;">
                 Empty List - Time to practice coding :P
            </div>
        `;
        return;
    }

    let cardsHTML = "";
    leetcodeArray.forEach(prob => {
        const statusClass = prob.done ? 'status-done' : 'status-todo';
        const statusLabel = prob.done ? 'Done 🟢' : 'Todo 🔴';

        cardsHTML += `
            <div class="problem-card">
                <div class="card-top-row">
                    <div class="problem-meta">
                        <span class="platform-badge">${prob.platform}</span>
                        <h3>${prob.title}</h3>
                    </div>
                    <span class="challenge-status ${statusClass}" onclick="toggleProblemStatus(${prob.id})">
                        ${statusLabel}
                    </span>
                </div>
                
                <p class="problem-prompt">${prob.description}</p>
                
                <div>
                    <div class="code-window-header">Editable Script</div>
                    <!-- Inline value tracking binds inputs directly back into data items -->
                    <textarea id="code-${prob.id}" rows="6" oninput="saveLiveCodeChanges(${prob.id})">${prob.solution}</textarea>
                </div>

                <div class="card-actions">
                    <a href="https://www.jdoodle.com/online-java-compiler/" target="_blank" class="action-btn compiler-btn">
                        🚀 Run in Online Compiler
                    </a>
                    <button class="delete-btn" onclick="deleteProblemChallenge(${prob.id})">Delete</button>
                </div>
            </div>
        `;
    });

    problemsWorkspace.innerHTML = cardsHTML;
}

// Form Submission Actions Hook
saveProblemBtn.addEventListener('click', () => {
    const title = problemTitleInput.value.trim();
    const platform = problemPlatformInput.value;
    const description = problemDescriptionInput.value.trim();
    const solution = problemSolutionInput.value.trim();

    if (!title || !description) {
        alert("Please append a problem summary title and prompt statement text!");
        return;
    }

    const newProblem = {
        id: Date.now(),
        title: title,
        platform: platform,
        description: description,
        solution: solution,
        done: false // Defaults to incomplete open status flag
    };

    leetcodeArray.unshift(newProblem); // Appends new challenges to top of list

    // Clear tracking panel input forms
    problemTitleInput.value = "";
    problemDescriptionInput.value = "";
    problemSolutionInput.value = "";

    updateLeetCodeUI();
});

// Interactive state toggling for Todo vs Done
window.toggleProblemStatus = function(probId) {
    leetcodeArray = leetcodeArray.map(prob => {
        if (prob.id === probId) {
            return { ...prob, done: !prob.done };
        }
        return prob;
    });
    updateLeetCodeUI();
};

// Auto-Saves typed keyboard changes inside the card window back to your state arrays instantly
window.saveLiveCodeChanges = function(probId) {
    const freshCodeText = document.getElementById(`code-${probId}`).value;
    leetcodeArray = leetcodeArray.map(prob => {
        if (prob.id === probId) {
            return { ...prob, solution: freshCodeText };
        }
        return prob;
    });
};

// Target row item entries removals
window.deleteProblemChallenge = function(probId) {
    if (confirm("Permanently eliminate this logged code solution?")) {
        leetcodeArray = leetcodeArray.filter(prob => prob.id !== probId);
        updateLeetCodeUI();
    }
};

// ==========================================
// TECHNICAL REVIEW VIEW MODIFICATIONS (VIEWING ENGINE)
// ==========================================

// New Selectors for the Document Viewer Modal
const documentViewerModal = document.getElementById('documentViewerModal');
const docViewerIframe = document.getElementById('docViewerIframe');
const viewerModalTitle = document.getElementById('viewerModalTitle');
const closeViewerBtn = document.getElementById('closeViewerBtn');

// Opens the uploaded document directly in a new browser tab
window.viewDocument = function(docId) {
    const doc = materialsArray.find(d => d.id === docId);
    if (doc && doc.fileUrl) {
        // Open the object URL in a new tab so Brave's native PDF viewer can handle it
        const newTab = window.open(doc.fileUrl, '_blank');
        if (!newTab) {
            alert("Popup blocked! Please allow popups for this site to view documents.");
        }
    } else {
        alert("Material document could not be found.");
    }
};

// --- EXISTING TECHNICAL REVIEW FUNCTION CODES (Keep underneath safely) ---
function updateMaterialsUI() {
    Object.keys(listContainers).forEach(key => {
        if(listContainers[key]) listContainers[key].innerHTML = `<p class="empty-text">No documents uploaded yet</p>`;
    });

    materialsArray.forEach(doc => {
        const container = listContainers[doc.category];
        if (!container) return;
        if (container.querySelector('.empty-text')) container.innerHTML = '';

        let fileEmoji = "📄";
        const lowerName = doc.fileName.toLowerCase();
        if (lowerName.endsWith('.pdf')) fileEmoji = "📕";
        else if (lowerName.endsWith('.doc') || lowerName.endsWith('.docx')) fileEmoji = "📘";
        else if (lowerName.endsWith('.txt')) fileEmoji = "📝";

        const docDiv = document.createElement('div');
        docDiv.className = 'doc-item';

        docDiv.innerHTML = `
            <span class="doc-link" style="cursor: pointer;" onclick="viewDocument(${doc.id})">
                ${fileEmoji} ${doc.title}
            </span>
            <button class="delete-btn" onclick="deleteMaterialDoc(${doc.id})">Delete</button>
        `;
        container.appendChild(docDiv);
    });
}

uploadMaterialBtn.addEventListener('click', () => {
    const title = materialTitleInput.value.trim();
    const category = materialCategoryInput.value;
    const file = pdfFileInput.files[0];
    if (!title || !file) return alert("Please assign a title and choose a file!");

    const newMaterial = { id: Date.now(), title: title, category: category, fileName: file.name, fileUrl: URL.createObjectURL(file) };
    materialsArray.push(newMaterial);
    materialTitleInput.value = ''; pdfFileInput.value = '';
    updateMaterialsUI();
});

window.deleteMaterialDoc = function(docId) {
    if (confirm("Remove this study material?")) {
        materialsArray = materialsArray.filter(doc => doc.id !== docId);
        updateMaterialsUI();
    }
};

// ==========================================
// 9. MYNOTES ENGINE (STICKY BOARD LOGIC)
// ==========================================

function updateNotesUI() {
    if (notesArray.length === 0) {
        notesWorkspace.innerHTML = `
            <div class="empty-state-message" style="border: none; margin: 0; grid-column: 1 / -1;">
                 Your sticky workspace is blank. Jot down a thought or project sprint task!
            </div>
        `;
        return;
    }

    let boardHTML = "";
    notesArray.forEach(note => {
        boardHTML += `
            <div class="sticky-note">
                <div class="note-top">
                    <span class="note-badge">${note.type}</span>
                    <div class="priority-indicator priority-${note.priority}" title="${note.priority} Priority"></div>
                </div>
                <div class="note-title">${note.title}</div>
                
                <!-- Editable area for updates -->
                <textarea class="note-body" rows="4" id="notecontent-${note.id}" oninput="saveLiveNoteText(${note.id})">${note.content}</textarea>
                
                <div class="note-footer">
                    <span class="note-timestamp">${note.date}</span>
                    <button class="delete-btn" style="padding: 0.15rem 0.5rem; font-size: 0.75rem;" onclick="deleteStickyNote(${note.id})">Remove</button>
                </div>
            </div>
        `;
    });

    notesWorkspace.innerHTML = boardHTML;
}

// Hook Form Submit
saveNoteBtn.addEventListener('click', () => {
    const title = noteTitleInput.value.trim() || "Untitled Scratchpad";
    const type = noteTypeInput.value;
    const priority = notePriorityInput.value;
    const content = noteContentInput.value.trim();

    if (!content) {
        alert("Please add details or content text to your note!");
        return;
    }

    const timestamp = new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    });

    const newNote = {
        id: Date.now(),
        title: title,
        type: type,
        priority: priority,
        content: content,
        date: timestamp
    };

    notesArray.unshift(newNote); // Put newest reminders at the start of the grid

    // Reset forms cleanly
    noteTitleInput.value = "";
    noteContentInput.value = "";

    // HIDE MODAL IMMEDIATELY ON SAVE
    notesFormModal.classList.add('hidden');

    updateNotesUI();
});

// Auto-saves typed changes back to state arrays instantly
window.saveLiveNoteText = function(noteId) {
    const freshText = document.getElementById(`notecontent-${noteId}`).value;
    notesArray = notesArray.map(note => {
        if (note.id === noteId) {
            return { ...note, content: freshText };
        }
        return note;
    });
};

// Remove card pinning from array tables
window.deleteStickyNote = function(noteId) {
    notesArray = notesArray.filter(note => note.id !== noteId);
    updateNotesUI();
};

// Toggle Note Modal Visibility
openNotesFormBtn.addEventListener('click', () => notesFormModal.classList.remove('hidden'));
closeNotesFormBtn.addEventListener('click', () => notesFormModal.classList.add('hidden'));

// ==========================================
// 10. INTERVIEW PRACTICE ENGINE (STAR CONFIGURATION)
// ==========================================
let interviewArray = [];

// Selectors
const interviewSection = document.getElementById('interviewSection');
const interviewWorkspace = document.getElementById('interviewWorkspace');
const interviewFormModal = document.getElementById('interviewFormModal');
const openInterviewFormBtn = document.getElementById('openInterviewFormBtn');
const closeInterviewFormBtn = document.getElementById('closeInterviewFormBtn');
const saveInterviewBtn = document.getElementById('saveInterviewBtn');

// Inputs
const interviewQuestionInput = document.getElementById('interviewQuestionInput');
const interviewCategoryInput = document.getElementById('interviewCategoryInput');
const interviewTriggersInput = document.getElementById('interviewTriggersInput');
const starSituationInput = document.getElementById('starSituationInput');
const starTaskInput = document.getElementById('starTaskInput');
const starActionInput = document.getElementById('starActionInput');
const starResultInput = document.getElementById('starResultInput');

// Update Multi-View Swap Mechanics to look out for the new screen
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        const targetView = item.textContent.trim();
        if (targetView.includes('Interview Practice')) {
            // Hide all panels
            jobSection.classList.add('hidden-panel');
            reviewSection.classList.add('hidden-panel');
            leetcodeSection.classList.add('hidden-panel');
            notesSection.classList.add('hidden-panel');
            
            // Reveal interview panel
            interviewSection.classList.remove('hidden-panel');
            updateInterviewUI();
        } else {
            interviewSection.classList.add('hidden-panel');
        }
    });
});

function updateInterviewUI() {
    if (interviewArray.length === 0) {
        interviewWorkspace.innerHTML = `
            <div class="empty-state-message" style="border: none; margin: 0;">
                 No practice records logged. Build trigger responses to avoid memory scripts!
            </div>
        `;
        return;
    }

    let cardsHTML = "";
    interviewArray.forEach(item => {
        // Build Flash trigger badges UI elements
        const words = item.triggers.split(',').map(w => w.trim()).filter(w => w.length > 0);
        let badgeHTML = words.map(w => `<span class="platform-badge" style="background:#238636; color:#fff;">🔑 ${w}</span>`).join(' ');

        cardsHTML += `
            <div class="problem-card">
                <div class="card-top-row">
                    <div class="problem-meta" style="flex-direction:column; align-items:flex-start; gap:0.25rem;">
                        <span class="platform-badge" style="color:#58a6ff;">${item.category}</span>
                        <h3>${item.question}</h3>
                    </div>
                </div>
                
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin: 0.25rem 0;">
                    ${badgeHTML || '<span style="font-size:0.8rem; color:#484f58;">No flash triggers defined</span>'}
                </div>
                
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem; margin-top:0.5rem;">
                    <div>
                        <div class="code-window-header">Situation</div>
                        <textarea id="sit-${item.id}" rows="3" style="min-height:80px;" oninput="saveLiveInterviewText(${item.id}, 'situation')">${item.situation}</textarea>
                    </div>
                    <div>
                        <div class="code-window-header">Task</div>
                        <textarea id="task-${item.id}" rows="3" style="min-height:80px;" oninput="saveLiveInterviewText(${item.id}, 'task')">${item.task}</textarea>
                    </div>
                    <div>
                        <div class="code-window-header">Action (The Core Tech)</div>
                        <textarea id="act-${item.id}" rows="4" style="min-height:120px;" oninput="saveLiveInterviewText(${item.id}, 'action')">${item.action}</textarea>
                    </div>
                    <div>
                        <div class="code-window-header">Result</div>
                        <textarea id="res-${item.id}" rows="4" style="min-height:120px;" oninput="saveLiveInterviewText(${item.id}, 'result')">${item.result}</textarea>
                    </div>
                </div>

                <div class="card-actions">
                    <button class="delete-btn" onclick="deleteInterviewQuestion(${item.id})">Delete</button>
                </div>
            </div>
        `;
    });

    interviewWorkspace.innerHTML = cardsHTML;
}

// Create Handler Hook
saveInterviewBtn.addEventListener('click', () => {
    const question = interviewQuestionInput.value.trim();
    if (!question) return alert("Please clarify the question target!");

    const newQuestionRecord = {
        id: Date.now(),
        question: question,
        category: interviewCategoryInput.value,
        triggers: interviewTriggersInput.value.trim(),
        situation: starSituationInput.value.trim(),
        task: starTaskInput.value.trim(),
        action: starActionInput.value.trim(),
        result: starResultInput.value.trim()
    };

    interviewArray.unshift(newQuestionRecord);

    // Form resets
    interviewQuestionInput.value = "";
    interviewTriggersInput.value = "";
    starSituationInput.value = "";
    starTaskInput.value = "";
    starActionInput.value = "";
    starResultInput.value = "";

    interviewFormModal.classList.add('hidden');
    updateInterviewUI();
});

// Update Handler Hooks (Auto-saves typed inputs inline inside grid fields layout)
window.saveLiveInterviewText = function(id, structuralField) {
    const textVal = document.getElementById(`${structuralField.substring(0,3)}-${id}`).value;
    interviewArray = interviewArray.map(item => {
        if (item.id === id) {
            item[structuralField] = textVal;
        }
        return item;
    });
};

// Delete Handler Hook
window.deleteInterviewQuestion = function(id) {
    if (confirm("Remove this target practice interview record?")) {
        interviewArray = interviewArray.filter(item => item.id !== id);
        updateInterviewUI();
    }
};

// Modal toggles listeners
openInterviewFormBtn.addEventListener('click', () => interviewFormModal.classList.remove('hidden'));
closeInterviewFormBtn.addEventListener('click', () => interviewFormModal.classList.add('hidden'));

