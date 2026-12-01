// =====================================================
// STUDYFLOW - STUDENT STUDY MANAGER
// COMPLETE SCRIPT.JS
// =====================================================


// ===============================
// GET HTML ELEMENTS
// ===============================

const themeBtn = document.getElementById("themeBtn");

const totalSubjects = document.getElementById("totalSubjects");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");
const studyProgress = document.getElementById("studyProgress");


// ===============================
// SUBJECT ELEMENTS
// ===============================

const addSubjectBtn = document.getElementById("addSubjectBtn");
const subjectForm = document.getElementById("subjectForm");
const subjectInput = document.getElementById("subjectInput");
const saveSubjectBtn = document.getElementById("saveSubjectBtn");
const subjectList = document.getElementById("subjectList");


// ===============================
// TASK ELEMENTS
// ===============================

const addTaskBtn = document.getElementById("addTaskBtn");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const saveTaskBtn = document.getElementById("saveTaskBtn");
const taskList = document.getElementById("taskList");


// ===============================
// QUICK ACTIONS
// ===============================

const quickAddSubject = document.getElementById("quickAddSubject");
const quickAddTask = document.getElementById("quickAddTask");
const quickTimetable = document.getElementById("quickTimetable");
const quickNotes = document.getElementById("quickNotes");


// ===============================
// TIMETABLE ELEMENTS
// ===============================

const addScheduleBtn = document.getElementById("addScheduleBtn");
const scheduleForm = document.getElementById("scheduleForm");
const scheduleTime = document.getElementById("scheduleTime");
const scheduleSubject = document.getElementById("scheduleSubject");
const scheduleType = document.getElementById("scheduleType");
const saveScheduleBtn = document.getElementById("saveScheduleBtn");
const scheduleList = document.getElementById("scheduleList");


// ===============================
// NOTES ELEMENTS
// ===============================

const addNoteBtn = document.getElementById("addNoteBtn");
const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const notesList = document.getElementById("notesList");


// ===============================
// DATA
// ===============================

let subjects =
    JSON.parse(localStorage.getItem("studyflowSubjects")) || [];

let tasks =
    JSON.parse(localStorage.getItem("studyflowTasks")) || [];

let schedules =
    JSON.parse(localStorage.getItem("studyflowSchedules")) || [];

let notes =
    JSON.parse(localStorage.getItem("studyflowNotes")) || [];


// Note edit mode
let editingNoteId = null;


// ===============================
// SAVE ALL DATA
// ===============================

function saveAllData() {

    localStorage.setItem(
        "studyflowSubjects",
        JSON.stringify(subjects)
    );

    localStorage.setItem(
        "studyflowTasks",
        JSON.stringify(tasks)
    );

    localStorage.setItem(
        "studyflowSchedules",
        JSON.stringify(schedules)
    );

    localStorage.setItem(
        "studyflowNotes",
        JSON.stringify(notes)
    );
}


// ===============================
// UPDATE DASHBOARD STATS
// ===============================

function updateStats() {

    totalSubjects.textContent = subjects.length;

    const completed =
        tasks.filter(task => task.completed).length;

    const pending =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

    let progress = 0;

    if (tasks.length > 0) {

        progress = Math.round(
            (completed / tasks.length) * 100
        );

    }

    studyProgress.textContent = progress + "%";
}


// =====================================================
// SUBJECT SECTION
// =====================================================


// Show subject form

function showSubjectForm() {

    subjectForm.style.display = "flex";

    subjectInput.focus();
}


// Add subject

function addSubject() {

    const name = subjectInput.value.trim();

    if (!name) {

        alert("Please enter subject name.");

        subjectInput.focus();

        return;
    }

    subjects.push({

        id: Date.now(),

        name: name

    });

    saveAllData();

    renderSubjects();

    updateStats();

    subjectInput.value = "";

    subjectForm.style.display = "none";
}


// Render subjects

function renderSubjects() {

    subjectList.innerHTML = "";

    if (subjects.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No subjects added yet.";

        message.className =
            "empty-message";

        subjectList.appendChild(message);

        return;
    }


    subjects.forEach(subject => {

        const item =
            document.createElement("div");

        item.className =
            "subject-item";


        const name =
            document.createElement("span");

        name.textContent =
            "📚 " + subject.name;


        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent = "✕";

        deleteBtn.className =
            "delete-btn";


        deleteBtn.addEventListener(
            "click",
            () => {

                subjects =
                    subjects.filter(
                        item =>
                            item.id !== subject.id
                    );

                saveAllData();

                renderSubjects();

                updateStats();

            }
        );


        item.appendChild(name);

        item.appendChild(deleteBtn);

        subjectList.appendChild(item);

    });
}


// =====================================================
// TASK SECTION
// =====================================================


// Show task form

function showTaskForm() {

    taskForm.style.display = "flex";

    taskInput.focus();
}


// Add task

function addTask() {

    const name =
        taskInput.value.trim();


    if (!name) {

        alert("Please enter a task.");

        taskInput.focus();

        return;
    }


    tasks.push({

        id: Date.now(),

        name: name,

        completed: false

    });


    saveAllData();

    renderTasks();

    updateStats();


    taskInput.value = "";

    taskForm.style.display = "none";
}


// Render tasks

function renderTasks() {

    taskList.innerHTML = "";


    if (tasks.length === 0) {

        const message =
            document.createElement("p");

        message.textContent =
            "No tasks added yet.";

        message.className =
            "empty-message";

        taskList.appendChild(message);

        return;
    }


    tasks.forEach(task => {

        const item =
            document.createElement("div");

        item.className =
            "task-item";


        if (task.completed) {

            item.classList.add("completed");

        }


        // Checkbox

        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked =
            task.completed;


        checkbox.addEventListener(
            "change",
            () => {

                task.completed =
                    checkbox.checked;

                saveAllData();

                renderTasks();

                updateStats();

            }
        );


        // Task name

        const name =
            document.createElement("span");

        name.textContent =
            task.name;


        // Delete button

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent = "✕";

        deleteBtn.className =
            "delete-btn";


        deleteBtn.addEventListener(
            "click",
            () => {

                tasks =
                    tasks.filter(
                        item =>
                            item.id !== task.id
                    );

                saveAllData();

                renderTasks();

                updateStats();

            }
        );


        item.appendChild(checkbox);

        item.appendChild(name);

        item.appendChild(deleteBtn);

        taskList.appendChild(item);

    });
}


// =====================================================
// DARK MODE
// =====================================================


function toggleTheme() {

    document.body.classList.toggle("dark");


    const dark =
        document.body.classList.contains("dark");


    themeBtn.textContent =
        dark ? "☀️" : "🌙";


    localStorage.setItem(
        "studyflowTheme",
        dark ? "dark" : "light"
    );
}


function loadTheme() {

    const theme =
        localStorage.getItem(
            "studyflowTheme"
        );


    if (theme === "dark") {

        document.body.classList.add("dark");

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }
}


// =====================================================
// TIMETABLE SECTION
// =====================================================


// Show timetable form

function showScheduleForm() {

    scheduleForm.style.display =
        "grid";

    scheduleTime.focus();
}


// Add timetable item

function addSchedule() {

    const time =
        scheduleTime.value;

    const subject =
        scheduleSubject.value.trim();

    const type =
        scheduleType.value;


    if (!time || !subject) {

        alert(
            "Please enter time and subject."
        );

        return;
    }


    schedules.push({

        id: Date.now(),

        time: time,

        subject: subject,

        type: type

    });


    saveAllData();

    renderSchedules();


    scheduleTime.value = "";

    scheduleSubject.value = "";

    scheduleType.value = "Class";

    scheduleForm.style.display =
        "none";
}


// Render timetable

function renderSchedules() {

    scheduleList.innerHTML = "";


    if (schedules.length === 0) {

        const row =
            document.createElement("tr");

        const cell =
            document.createElement("td");


        cell.colSpan = 4;

        cell.textContent =
            "No timetable added yet.";


        row.appendChild(cell);

        scheduleList.appendChild(row);

        return;
    }


    // Sort by time

    schedules.sort(
        (a, b) =>
            a.time.localeCompare(b.time)
    );


    schedules.forEach(schedule => {

        const row =
            document.createElement("tr");


        // Time

        const timeCell =
            document.createElement("td");

        timeCell.textContent =
            formatTime(schedule.time);


        // Subject

        const subjectCell =
            document.createElement("td");

        subjectCell.textContent =
            schedule.subject;


        // Type

        const typeCell =
            document.createElement("td");


        const badge =
            document.createElement("span");

        badge.textContent =
            schedule.type;

        badge.className =
            schedule.type === "Study"
                ? "badge study"
                : "badge";


        typeCell.appendChild(badge);


        // Delete

        const deleteCell =
            document.createElement("td");


        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent =
            "✕";

        deleteBtn.className =
            "delete-btn";


        deleteBtn.addEventListener(
            "click",
            () => {

                schedules =
                    schedules.filter(
                        item =>
                            item.id !== schedule.id
                    );

                saveAllData();

                renderSchedules();

            }
        );


        deleteCell.appendChild(
            deleteBtn
        );


        row.appendChild(timeCell);

        row.appendChild(subjectCell);

        row.appendChild(typeCell);

        row.appendChild(deleteCell);


        scheduleList.appendChild(row);

    });
}


// Convert 24-hour time to 12-hour

function formatTime(time) {

    const [hours, minutes] =
        time.split(":");


    let hour =
        parseInt(hours, 10);


    const ampm =
        hour >= 12 ? "PM" : "AM";


    hour =
        hour % 12 || 12;


    return `${hour}:${minutes} ${ampm}`;
}


// =====================================================
// NOTES SECTION
// =====================================================


// Show note form

function showNoteForm() {

    noteForm.style.display =
        "flex";

    noteTitle.focus();
}


// Reset note form

function resetNoteForm() {

    editingNoteId = null;

    noteTitle.value = "";

    noteContent.value = "";

    saveNoteBtn.textContent =
        "Save Note";

    noteForm.style.display =
        "none";
}


// Add or update note

function addOrUpdateNote() {

    const title =
        noteTitle.value.trim();

    const content =
        noteContent.value.trim();


    if (!title || !content) {

        alert(
            "Please enter title and note."
        );

        return;
    }


    // New note

    if (editingNoteId === null) {

        notes.push({

            id: Date.now(),

            title: title,

            content: content

        });

    }


    // Update note

    else {

        notes =
            notes.map(note => {

                if (
                    note.id ===
                    editingNoteId
                ) {

                    return {

                        ...note,

                        title: title,

                        content: content

                    };

                }

                return note;

            });

    }


    saveAllData();

    renderNotes();

    resetNoteForm();
}


// Edit note

function startEditNote(note) {

    editingNoteId =
        note.id;


    noteTitle.value =
        note.title;


    noteContent.value =
        note.content;


    saveNoteBtn.textContent =
        "Update Note";


    noteForm.style.display =
        "flex";


    noteTitle.focus();
}


// Render notes

function renderNotes() {

    notesList.innerHTML = "";


    if (notes.length === 0) {

        const message =
            document.createElement("p");

        message.textContent =
            "No notes added yet.";

        message.className =
            "empty-message";

        notesList.appendChild(message);

        return;
    }


    notes.forEach(note => {

        const card =
            document.createElement("div");

        card.className =
            "note-card";


        // Title

        const title =
            document.createElement("h3");

        title.textContent =
            note.title;


        // Content

        const content =
            document.createElement("p");

        content.textContent =
            note.content;


        // Edit button

        const editBtn =
            document.createElement("button");

        editBtn.textContent =
            "✏️";

        editBtn.className =
            "delete-btn";

        editBtn.title =
            "Edit note";


        editBtn.addEventListener(
            "click",
            () => {

                startEditNote(note);

            }
        );


        // Delete button

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent =
            "🗑️";

        deleteBtn.className =
            "delete-btn";

        deleteBtn.title =
            "Delete note";


        deleteBtn.addEventListener(
            "click",
            () => {

                notes =
                    notes.filter(
                        item =>
                            item.id !== note.id
                    );


                if (
                    editingNoteId ===
                    note.id
                ) {

                    resetNoteForm();

                }


                saveAllData();

                renderNotes();

            }
        );


        card.appendChild(title);

        card.appendChild(content);

        card.appendChild(editBtn);

        card.appendChild(deleteBtn);


        notesList.appendChild(card);

    });
}


// =====================================================
// QUICK ACTIONS
// =====================================================


// =====================================================
// QUICK ACTIONS
// =====================================================

quickAddSubject.addEventListener("click", () => {

    document.getElementById("subjects").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    showSubjectForm();

});


quickAddTask.addEventListener("click", () => {

    document.getElementById("tasks").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    showTaskForm();

});


quickTimetable.addEventListener("click", () => {

    document.getElementById("timetable").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    showScheduleForm();

});


quickNotes.addEventListener("click", () => {

    document.getElementById("notes").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    showNoteForm();

});

// =====================================================
// BUTTON EVENTS
// =====================================================


// Subject

addSubjectBtn.addEventListener(
    "click",
    showSubjectForm
);


saveSubjectBtn.addEventListener(
    "click",
    addSubject
);


// Task

addTaskBtn.addEventListener(
    "click",
    showTaskForm
);


saveTaskBtn.addEventListener(
    "click",
    addTask
);


// Theme

themeBtn.addEventListener(
    "click",
    toggleTheme
);


// Timetable

addScheduleBtn.addEventListener(
    "click",
    showScheduleForm
);


saveScheduleBtn.addEventListener(
    "click",
    addSchedule
);


// Notes

addNoteBtn.addEventListener(
    "click",
    () => {

        if (editingNoteId !== null) {

            resetNoteForm();

        }

        showNoteForm();

    }
);


saveNoteBtn.addEventListener(
    "click",
    addOrUpdateNote
);


// =====================================================
// ENTER KEY SUPPORT
// =====================================================


subjectInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            addSubject();

        }

    }
);


taskInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


// =====================================================
// INITIALIZE APPLICATION
// =====================================================


loadTheme();

renderSubjects();

renderTasks();

renderSchedules();

renderNotes();

updateStats();
// =====================================================
// POMODORO TIMER
// =====================================================

// =====================================================
// PRO STUDY HOURS TRACKER (DAILY / MONTHLY / YEARLY + GOAL)
// =====================================================
function formatDurationHM(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    return `${hrs}h ${String(mins).padStart(2, "0")}m`;
}

function getStudyLogs() {
    try {
        return JSON.parse(localStorage.getItem("studyflowStudyLogs") || "[]");
    } catch {
        return [];
    }
}

function saveStudyLogs(logs) {
    localStorage.setItem("studyflowStudyLogs", JSON.stringify(logs));
    const stats = JSON.parse(localStorage.getItem("studyflowPomodoroStats") || "{}");
    stats.logs = logs;
    stats.todaySeconds = Number(localStorage.getItem("studyflowTodaySeconds") || 0);
    stats.allTimeSeconds = Number(localStorage.getItem("studyflowAllTimeSeconds") || 0);
    stats.dailyGoalHours = Number(localStorage.getItem("studyflowDailyGoalHours") || 4);
    localStorage.setItem("studyflowPomodoroStats", JSON.stringify(stats));

    if (typeof syncStudyDataToCloud === "function") {
        syncStudyDataToCloud();
    }
}

function updateDailyGoalUI(dailySecs) {
    const goalSelect = document.getElementById("dailyStudyGoalSelect");
    const savedGoal = Number(localStorage.getItem("studyflowDailyGoalHours") || 4);
    if (goalSelect) goalSelect.value = String(savedGoal);

    const completedHrs = dailySecs / 3600;
    const pct = Math.min(100, Math.round((completedHrs / savedGoal) * 100));
    const remainingHrs = Math.max(0, savedGoal - completedHrs);

    const barEl = document.getElementById("dailyGoalProgressBar");
    const pillEl = document.getElementById("goalStatusPill");
    const progTextEl = document.getElementById("dailyGoalProgressText");
    const remTextEl = document.getElementById("dailyGoalRemainingText");

    if (barEl) barEl.style.width = `${pct}%`;
    if (progTextEl) progTextEl.textContent = `${completedHrs.toFixed(1)} hrs completed today`;

    if (pillEl) {
        if (pct >= 100) {
            pillEl.textContent = "🎉 Goal Achieved!";
            pillEl.style.background = "rgba(16, 185, 129, 0.2)";
            pillEl.style.color = "#34d399";
        } else {
            pillEl.textContent = `${pct}% Completed`;
            pillEl.style.background = "rgba(56, 189, 248, 0.15)";
            pillEl.style.color = "#38bdf8";
        }
    }

    if (remTextEl) {
        remTextEl.textContent = pct >= 100
            ? "Target reached! Keep going 🚀"
            : `${remainingHrs.toFixed(1)} hrs remaining`;
    }
}

function renderStudyAnalyticsAndLogs() {
    const logs = getStudyLogs();
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];
    const currentMonthStr = todayStr.slice(0, 7);
    const currentYearStr = todayStr.slice(0, 4);

    let dailySecs = 0;
    let monthlySecs = 0;
    let yearlySecs = 0;
    let allTimeSecs = 0;

    logs.forEach(item => {
        const secs = Math.round((Number(item.hours) || 0) * 3600);
        allTimeSecs += secs;
        if (item.date === todayStr) dailySecs += secs;
        if (item.date && item.date.startsWith(currentMonthStr)) monthlySecs += secs;
        if (item.date && item.date.startsWith(currentYearStr)) yearlySecs += secs;
    });

    localStorage.setItem("studyflowTodaySeconds", dailySecs);
    localStorage.setItem("studyflowAllTimeSeconds", allTimeSecs);

    const todayEl = document.getElementById("todayStudyTime");
    const monthEl = document.getElementById("monthlyStudyTime");
    const yearEl = document.getElementById("yearlyStudyTime");
    const totalEl = document.getElementById("totalStudyTime");

    if (todayEl) todayEl.textContent = formatDurationHM(dailySecs);
    if (monthEl) monthEl.textContent = formatDurationHM(monthlySecs);
    if (yearEl) yearEl.textContent = formatDurationHM(yearlySecs);
    if (totalEl) totalEl.textContent = formatDurationHM(allTimeSecs);

    updateDailyGoalUI(dailySecs);

    const listEl = document.getElementById("studyLogHistoryList");
    const badgeEl = document.getElementById("studyLogCountBadge");
    if (badgeEl) badgeEl.textContent = `${logs.length} ${logs.length === 1 ? "entry" : "entries"}`;

    if (listEl) {
        if (logs.length === 0) {
            listEl.innerHTML = `<p style="margin: 0; font-size: 0.85rem; color: #64748b; text-align: center; padding: 16px;">No study sessions logged yet. Add your first session above!</p>`;
            return;
        }

        listEl.innerHTML = logs.slice().reverse().map((log, revIdx) => {
            const actualIndex = logs.length - 1 - revIdx;
            const displayDate = new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
            const sourceTag = log.source || "📘 Self Study";
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; padding: 12px 15px; border-radius: 12px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255,255,255,0.07);">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span style="width: 26px; height: 26px; border-radius: 50%; background: rgba(16, 185, 129, 0.16); color: #34d399; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.82rem;">✓</span>
                        <div>
                            <div style="font-size: 0.94rem; font-weight: 600; color: #f1f5f9;">${log.topic}</div>
                            <div style="display: flex; align-items: center; gap: 8px; margin-top: 3px; font-size: 0.76rem; color: #94a3b8;">
                                <span>${displayDate}</span>
                                <span>•</span>
                                <span style="padding: 1px 8px; border-radius: 6px; background: rgba(56, 189, 248, 0.12); color: #7dd3fc;">${sourceTag}</span>
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="padding: 5px 12px; border-radius: 8px; background: rgba(99, 102, 241, 0.18); color: #a5b4fc; font-weight: 700; font-size: 0.84rem;">
                            +${log.hours} hr${log.hours > 1 ? "s" : ""}
                        </span>
                        <button type="button" onclick="deleteStudyLogEntry(${actualIndex})" title="Delete entry"
                            style="border: none; background: rgba(239, 68, 68, 0.14); color: #f87171; border-radius: 8px; padding: 5px 9px; cursor: pointer; font-size: 0.8rem;">
                            ✕
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }
}

function addManualStudyEntry() {
    const topicInput = document.getElementById("studyLogTopicInput");
    const sourceSelect = document.getElementById("studyLogSourceSelect");
    const hoursInput = document.getElementById("studyLogHoursInput");

    const hrs = parseFloat(hoursInput?.value);
    if (!hrs || hrs <= 0 || hrs > 16) {
        alert("Please enter valid study hours (0.25 to 16).");
        return;
    }

    const topic = (topicInput?.value.trim()) || "Focused Study Session";
    const source = sourceSelect?.value || "📘 Self Study";
    const todayStr = new Date().toISOString().split("T")[0];

    const logs = getStudyLogs();
    logs.push({
        id: Date.now(),
        topic: topic,
        source: source,
        hours: hrs,
        date: todayStr
    });

    saveStudyLogs(logs);
    renderStudyAnalyticsAndLogs();

    if (topicInput) topicInput.value = "";
    if (hoursInput) hoursInput.value = "";
    document.querySelectorAll(".quick-hour-chip").forEach(c => {
        c.style.background = "rgba(99,102,241,0.12)";
        c.style.color = "#a5b4fc";
    });
}

window.deleteStudyLogEntry = function (index) {
    const logs = getStudyLogs();
    logs.splice(index, 1);
    saveStudyLogs(logs);
    renderStudyAnalyticsAndLogs();
};

// Quick Select Chips + Active Visual Feedback
document.querySelectorAll(".quick-hour-chip").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".quick-hour-chip").forEach(c => {
            c.style.background = "rgba(99,102,241,0.12)";
            c.style.color = "#a5b4fc";
        });
        btn.style.background = "#6366f1";
        btn.style.color = "#ffffff";

        const hoursInput = document.getElementById("studyLogHoursInput");
        if (hoursInput) {
            hoursInput.value = btn.dataset.hrs;
            hoursInput.focus();
        }
    });
});

// Daily Goal Dropdown Change
const dailyGoalSelect = document.getElementById("dailyStudyGoalSelect");
if (dailyGoalSelect) {
    dailyGoalSelect.addEventListener("change", () => {
        localStorage.setItem("studyflowDailyGoalHours", dailyGoalSelect.value);
        renderStudyAnalyticsAndLogs();
        saveStudyLogs(getStudyLogs());
    });
}

// Mark & Save Button + Enter Key Support
const markStudyLogBtn = document.getElementById("markStudyLogBtn");
if (markStudyLogBtn) {
    markStudyLogBtn.addEventListener("click", addManualStudyEntry);
}

["studyLogTopicInput", "studyLogHoursInput"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                e.preventDefault();
                addManualStudyEntry();
            }
        });
    }
});

// INITIAL LOAD
renderStudyAnalyticsAndLogs();

// =====================================================
// SETTINGS
// =====================================================
// SETTINGS
// =====================================================

// =====================================================
// SETTINGS
// =====================================================

const studentNameInput = document.getElementById("studentNameInput");
const saveNameBtn = document.getElementById("saveNameBtn");
const settingsThemeCheckbox = document.getElementById("settingsThemeCheckbox");
const settingsThemeBtn = document.getElementById("settingsThemeBtn");
const clearDataBtn = document.getElementById("clearDataBtn");
const resetAppBtn = document.getElementById("resetAppBtn");


// =====================================================
// LOAD STUDENT NAME
// =====================================================

function loadStudentName() {
    const userObj = JSON.parse(localStorage.getItem("studyflowUser") || "{}");
    const savedName = localStorage.getItem("studyflowStudentName") || userObj.name || "";

    if (studentNameInput) {
        studentNameInput.value = savedName;
    }

    const emailInput = document.getElementById("studentEmailInput");
    if (emailInput) {
        emailInput.value = userObj.email || "Not available";
    }

    const genderInput = document.getElementById("studentGenderInput");
    if (genderInput) {
        const savedGender = localStorage.getItem("studyflowStudentGender") || userObj.gender || "";
        const formattedGender = savedGender
            ? savedGender.charAt(0).toUpperCase() + savedGender.slice(1).toLowerCase()
            : "";
        genderInput.value = formattedGender;
    }
}

const saveGenderBtn = document.getElementById("saveGenderBtn");
if (saveGenderBtn) {
    saveGenderBtn.addEventListener("click", () => {
        const genderInput = document.getElementById("studentGenderInput");
        if (!genderInput) return;
        const selectedGender = genderInput.value;
        localStorage.setItem("studyflowStudentGender", selectedGender);

        const userObj = JSON.parse(localStorage.getItem("studyflowUser") || "{}");
        userObj.gender = selectedGender;
        localStorage.setItem("studyflowUser", JSON.stringify(userObj));

        alert("✅ Gender updated successfully!");
    });
}


// =====================================================
// SAVE STUDENT NAME
// =====================================================

function saveStudentName() {
    const name = studentNameInput.value.trim();

    if (!name) {
        alert("Please enter your name.");
        studentNameInput.focus();
        return;
    }

    localStorage.setItem("studyflowStudentName", name);

    loadProfile();
    loadStudentGreeting();

    alert("Name saved successfully! ✅");
}


// =====================================================
// SETTINGS DARK MODE
// =====================================================

function syncSettingsTheme() {
    const isDark = document.body.classList.contains("dark");
    if (settingsThemeCheckbox) {
        settingsThemeCheckbox.checked = isDark;
    }
}

function toggleSettingsTheme() {
    toggleTheme();
    syncSettingsTheme();
}


// =====================================================
// CLEAR ALL DATA
// =====================================================

function clearAllData() {
    const confirmClear = confirm(
        "Are you sure you want to delete subjects, tasks, notes and timetable?"
    );

    if (!confirmClear) {
        return;
    }

    subjects = [];
    tasks = [];
    schedules = [];
    notes = [];

    saveAllData();

    renderSubjects();
    renderTasks();
    renderSchedules();
    renderNotes();
    updateStats();

    alert("All study data has been cleared. 🗑️");
}


// =====================================================
// RESET COMPLETE APPLICATION
// =====================================================

function resetApplication() {
    const confirmReset = confirm(
        "This will reset StudyFlow completely. Continue?"
    );

    if (!confirmReset) {
        return;
    }

    localStorage.clear();
    location.reload();
}


// =====================================================
// SETTINGS EVENTS
// =====================================================

if (saveNameBtn) {
    saveNameBtn.addEventListener("click", saveStudentName);
}

if (settingsThemeCheckbox) {
    settingsThemeCheckbox.addEventListener("change", toggleSettingsTheme);
}

if (settingsThemeBtn) {
    settingsThemeBtn.addEventListener("click", toggleSettingsTheme);
}

if (clearDataBtn) {
    clearDataBtn.addEventListener("click", clearAllData);
}

if (resetAppBtn) {
    resetAppBtn.addEventListener("click", resetApplication);
}


// =====================================================
// LOAD SETTINGS
// =====================================================

loadStudentName();
syncSettingsTheme();


loadStudentName();
// =====================================================
// SIDEBAR NAVIGATION
// =====================================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});
// =====================================================
// STUDENT NAME ON DASHBOARD
// =====================================================

const studentGreeting = document.getElementById("studentGreeting");

function loadStudentGreeting() {
    const savedName = localStorage.getItem("studyflowStudentName") || "Student";
    if (!studentGreeting) return;

    const hour = new Date().getHours();
    let greetingText = "Good Morning";

    if (hour >= 5 && hour < 12) {
        greetingText = "Good Morning";
    } else if (hour >= 12 && hour < 17) {
        greetingText = "Good Afternoon";
    } else if (hour >= 17 && hour < 21) {
        greetingText = "Good Evening";
    } else {
        greetingText = "Good Night";
    }

    const heading = studentGreeting.parentElement;
    if (heading) {
        heading.innerHTML = `${greetingText}, <span id="studentGreeting">${savedName}</span> 👋`;
    } else {
        studentGreeting.textContent = savedName;
    }
}


loadStudentGreeting();
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("mobile-open");
});

// Sidebar ke bahar click karne par close
document.addEventListener("click", (e) => {
    if (
        sidebar.classList.contains("mobile-open") &&
        !sidebar.contains(e.target) &&
        e.target !== menuBtn
    ) {
        sidebar.classList.remove("mobile-open");
    }
});

// Navigation par click karne ke baad sidebar close
const mobileNavLinks = document.querySelectorAll(".sidebar .nav-link");

mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("mobile-open");
    });
});
// PROFILE
const profileName = document.getElementById("profileName");
const profileAvatar = document.getElementById("profileAvatar");

function loadProfile() {

    const savedName = localStorage.getItem("studyflowStudentName");

    if (savedName) {

        profileName.textContent = savedName;
        profileAvatar.textContent = savedName.charAt(0).toUpperCase();

    } else {

        profileName.textContent = "Student";
        profileAvatar.textContent = "S";

    }
}

loadProfile();


// PROFILE -> SETTINGS

// =====================================================
// COURSE / BRANCH SAVE & LOAD
// =====================================================

const studentCourseInput = document.getElementById("studentCourseInput");
const saveCourseBtn = document.getElementById("saveCourseBtn");
const profileCourseText = document.querySelector(".profile-info span");

function loadStudentCourse() {
    const savedCourse = localStorage.getItem("studyflowStudentCourse") || "B.Tech CSE IoT";
    if (profileCourseText) {
        profileCourseText.textContent = savedCourse;
    }
    if (studentCourseInput) {
        studentCourseInput.value = savedCourse;
    }
}

if (saveCourseBtn) {
    saveCourseBtn.addEventListener("click", function () {
        const course = studentCourseInput.value.trim();
        if (!course) {
            alert("Please enter your course or branch.");
            studentCourseInput.focus();
            return;
        }
        localStorage.setItem("studyflowStudentCourse", course);
        loadStudentCourse();
        alert("Course updated successfully! ✅");
    });
}

loadStudentCourse();


// =====================================================
// SETTINGS PAGE OPEN & CLOSE (CLEAN TOGGLE)
// =====================================================

const profileCard = document.querySelector(".profile-card");
const editProfileBtn = document.getElementById("editProfileBtn");
const sidebarSettingsBtn = document.getElementById("sidebarSettingsBtn");
const backToHomeBtn = document.getElementById("backToHomeBtn");

function openSettingsPage() {
    const main = document.querySelector(".main");
    const settingsSection = document.getElementById("settings");
    if (!main || !settingsSection) return;

    Array.from(main.children).forEach(function (child) {
        if (child !== settingsSection) {
            child.style.display = "none";
        }
    });

    settingsSection.style.display = "block";

    document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
    if (sidebarSettingsBtn) {
        sidebarSettingsBtn.classList.add("active");
    }

    const sidebar = document.querySelector(".sidebar");
    if (sidebar) {
        sidebar.classList.remove("mobile-open");
    }

    window.scrollTo(0, 0);
}

function closeSettingsPage() {
    const main = document.querySelector(".main");
    const settingsSection = document.getElementById("settings");
    if (!main || !settingsSection) return;

    Array.from(main.children).forEach(function (child) {
        if (child !== settingsSection) {
            child.style.removeProperty("display");
        }
    });

    settingsSection.style.display = "none";

    if (sidebarSettingsBtn) {
        sidebarSettingsBtn.classList.remove("active");
    }

    window.scrollTo(0, 0);
}

if (sidebarSettingsBtn) {
    sidebarSettingsBtn.addEventListener("click", function (e) {
        e.preventDefault();
        openSettingsPage();
    });
}

if (profileCard) {
    profileCard.addEventListener("click", openSettingsPage);
}

if (editProfileBtn) {
    editProfileBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openSettingsPage();
    });
}

if (backToHomeBtn) {
    backToHomeBtn.addEventListener("click", closeSettingsPage);
}

document.querySelectorAll(".sidebar .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        const settingsSection = document.getElementById("settings");
        if (settingsSection && settingsSection.style.display === "block") {
            closeSettingsPage();
        }
    });
});




// =====================================================
// BACKEND API CONFIG & CLOUD SYNC HELPER
// =====================================================
const API_BASE_URL = "https://unitrack-r412.onrender.com/api";
let isCloudDataLoaded = false;

function getAuthToken() {
    return localStorage.getItem("studyflowToken");
}

// Cloud se user ka saara study data load karna
async function loadStudyDataFromCloud() {
    const token = getAuthToken();
    if (!token) return;

    try {
        const res = await fetch(`${API_BASE_URL}/study-data`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (!res.ok) return;

        const data = await res.json();

        // 1. LocalStorage me save karein
        if (data.subjects) localStorage.setItem("studyflowSubjects", JSON.stringify(data.subjects));
        if (data.tasks) localStorage.setItem("studyflowTasks", JSON.stringify(data.tasks));
        if (data.schedules) localStorage.setItem("studyflowSchedules", JSON.stringify(data.schedules));
        if (data.notes) localStorage.setItem("studyflowNotes", JSON.stringify(data.notes));
        if (data.pomodoro) localStorage.setItem("studyflowPomodoroStats", JSON.stringify(data.pomodoro));

        // 2. Global JS variables ko bhi update karein (agar defined hain)
        try { if (typeof subjects !== "undefined" && data.subjects) subjects = data.subjects; } catch (e) {}
        try { if (typeof tasks !== "undefined" && data.tasks) tasks = data.tasks; } catch (e) {}
        try { if (typeof schedules !== "undefined" && data.schedules) schedules = data.schedules; } catch (e) {}
        try { if (typeof notes !== "undefined" && data.notes) notes = data.notes; } catch (e) {}
        try {
            if (typeof pomodoroStats !== "undefined" && data.pomodoro) {
                pomodoroStats = { ...pomodoroStats, ...data.pomodoro };
            }
        } catch (e) {}

        isCloudDataLoaded = true;

        // 3. UI refresh functions call karein
        if (typeof renderSubjects === "function") renderSubjects();
        if (typeof renderTasks === "function") renderTasks();
        if (typeof renderSchedules === "function") renderSchedules();
        if (typeof renderNotes === "function") renderNotes();
        if (typeof updateDashboardStats === "function") updateDashboardStats();
        if (typeof updatePomodoroUI === "function") updatePomodoroUI();
    } catch (err) {
        console.warn("Offline mode: using local cache", err);
    }
}

// Local data ko MongoDB Cloud par sync karna
async function syncStudyDataToCloud() {
    const token = getAuthToken();
    // Jab tak cloud se data load na ho jaye, khali data sync mat karein
    if (!token || !isCloudDataLoaded) return;

    try {
        const payload = {
            subjects: JSON.parse(localStorage.getItem("studyflowSubjects") || "[]"),
            tasks: JSON.parse(localStorage.getItem("studyflowTasks") || "[]"),
            schedules: JSON.parse(localStorage.getItem("studyflowSchedules") || "[]"),
            notes: JSON.parse(localStorage.getItem("studyflowNotes") || "[]"),
            pomodoro: JSON.parse(localStorage.getItem("studyflowPomodoroStats") || "{}")
        };

        await fetch(`${API_BASE_URL}/study-data`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(payload)
        });
    } catch (err) {
        console.warn("Cloud sync skipped:", err);
    }
}

// Har 15 second me background auto-sync
setInterval(syncStudyDataToCloud, 15000);

// =====================================================
// LOGIN / REGISTER SYSTEM (CONNECTED TO MONGODB BACKEND)
// =====================================================

const registerPage = document.getElementById("registerPage");
const loginPage = document.getElementById("loginPage");
const showLoginBtn = document.getElementById("showLoginBtn");
const showRegisterBtn = document.getElementById("showRegisterBtn");
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
const rememberMeCheckbox = document.getElementById("rememberMeCheckbox");

function showAuthMessage(elementId, text, type) {
    const box = document.getElementById(elementId);
    if (!box) return;
    box.style.display = "flex";
    box.className = "auth-message " + type;
    box.textContent = (type === "error" ? "⚠️ " : "✅ ") + text;
}

function clearAuthMessages() {
    ["registerMessage", "loginMessage"].forEach(id => {
        const box = document.getElementById(id);
        if (box) {
            box.style.display = "none";
            box.textContent = "";
        }
    });
}

// Eye Button Toggle
document.querySelectorAll(".toggle-eye-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const targetInput = document.getElementById(this.dataset.target);
        if (!targetInput) return;

        if (targetInput.type === "password") {
            targetInput.type = "text";
            this.textContent = "🙈";
            this.setAttribute("aria-label", "Hide password");
        } else {
            targetInput.type = "password";
            this.textContent = "👁️";
            this.setAttribute("aria-label", "Show password");
        }
    });
});

function showRegisterPage() {
    clearAuthMessages();
    document.body.classList.add("auth-mode");
    if (registerPage) registerPage.style.display = "flex";
    if (loginPage) loginPage.style.display = "none";
}

function showLoginPage() {
    clearAuthMessages();
    document.body.classList.add("auth-mode");
    if (registerPage) registerPage.style.display = "none";
    if (loginPage) loginPage.style.display = "flex";

    const rememberedEmail = localStorage.getItem("studyflowRememberedEmail");
    const loginEmail = document.getElementById("loginEmail");
    if (rememberedEmail && loginEmail && !loginEmail.value) {
        loginEmail.value = rememberedEmail;
    }
}

function showDashboard() {
    if (registerPage) registerPage.style.display = "none";
    if (loginPage) loginPage.style.display = "none";
    document.body.classList.remove("auth-mode");

    const main = document.querySelector(".main");
    const sidebar = document.querySelector(".sidebar");
    if (main) main.style.display = "";
    if (sidebar) sidebar.style.display = "";
}

if (showLoginBtn) showLoginBtn.addEventListener("click", showLoginPage);
if (showRegisterBtn) showRegisterBtn.addEventListener("click", showRegisterPage);

// REGISTER SUBMIT -> MONGODB API
if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        clearAuthMessages();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const gender = document.getElementById("registerGender").value;
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password.length < 6) {
            showAuthMessage("registerMessage", "Password must be at least 6 characters long.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showAuthMessage("registerMessage", "Passwords do not match. Please check again.", "error");
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, gender, password })
            });

            const data = await response.json();

            if (!response.ok) {
                showAuthMessage("registerMessage", data.message || "Registration failed.", "error");
                return;
            }

            localStorage.setItem("studyflowRememberedEmail", email);
            registerForm.reset();
            showLoginPage();

            const loginEmail = document.getElementById("loginEmail");
            if (loginEmail) loginEmail.value = email;

            showAuthMessage("loginMessage", "Account created in MongoDB! Please sign in.", "success");
        } catch (error) {
            showAuthMessage("registerMessage", "Cannot connect to server. Make sure backend is running.", "error");
        }
    });
}

// LOGIN SUBMIT -> MONGODB API
if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        clearAuthMessages();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                showAuthMessage("loginMessage", data.message || "Login failed.", "error");
                const passInput = document.getElementById("loginPassword");
                if (passInput) {
                    passInput.value = "";
                    passInput.focus();
                }
                return;
            }

            // Save JWT Token & User Profile
            localStorage.setItem("studyflowToken", data.token);
            localStorage.setItem("studyflowLoggedIn", "true");
            localStorage.setItem("studyflowUser", JSON.stringify(data.user));
            localStorage.setItem("studyflowToken", data.token);
localStorage.setItem("studyflowLoggedIn", "true");
localStorage.setItem("studyflowUser", JSON.stringify(data.user));
localStorage.setItem("studyflowStudentName", data.user.name);

if (data.user.course) {
    localStorage.setItem("studyflowStudentCourse", data.user.course);
} else {
    localStorage.removeItem("studyflowStudentCourse");
}

if (rememberMeCheckbox && rememberMeCheckbox.checked) {
    localStorage.setItem("studyflowRememberedEmail", email);
} else {
    localStorage.removeItem("studyflowRememberedEmail");
}

if (typeof loadProfile === "function") loadProfile();
if (typeof loadStudentName === "function") loadStudentName();
if (typeof loadStudentCourse === "function") loadStudentCourse();
if (typeof loadStudentGreeting === "function") loadStudentGreeting();
            localStorage.setItem("studyflowStudentName", data.user.name);
            if (data.user.course) localStorage.setItem("studyflowCourse", data.user.course);

            if (rememberMeCheckbox && rememberMeCheckbox.checked) {
                localStorage.setItem("studyflowRememberedEmail", email);
            } else {
                localStorage.removeItem("studyflowRememberedEmail");
            }

            if (typeof loadProfile === "function") loadProfile();
            if (typeof loadStudentGreeting === "function") loadStudentGreeting();

            await loadStudyDataFromCloud();
            showDashboard();
            loginForm.reset();
        } catch (error) {
            showAuthMessage("loginMessage", "Cannot connect to server. Make sure backend is running.", "error");
        }
    });
}

// FORGOT PASSWORD -> MONGODB API
if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener("click", async function () {
        const enteredEmail = prompt("Enter your registered email address to reset password:");
        if (!enteredEmail) return;

        const newPassword = prompt("Enter your new password (minimum 6 characters):");
        if (!newPassword || newPassword.length < 6) {
            showAuthMessage("loginMessage", "Password reset cancelled. Must be at least 6 characters.", "error");
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: enteredEmail.trim(), newPassword })
            });

            const data = await response.json();
            if (!response.ok) {
                showAuthMessage("loginMessage", data.message || "Password reset failed.", "error");
                return;
            }

            showAuthMessage("loginMessage", "Password updated in database! You can now log in.", "success");
        } catch (error) {
            showAuthMessage("loginMessage", "Server error while resetting password.", "error");
        }
    });
}

// CHECK LOGIN ON PAGE LOAD
if (localStorage.getItem("studyflowLoggedIn") === "true" && getAuthToken()) {
    showDashboard();
    loadStudyDataFromCloud();
} else {
    showLoginPage();
}

// LOGOUT
// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", async function () {
        await syncStudyDataToCloud();
        isCloudDataLoaded = false;
        localStorage.removeItem("studyflowLoggedIn");
        localStorage.removeItem("studyflowToken");
        localStorage.removeItem("studyflowUser");
        localStorage.removeItem("studyflowStudentName");
        localStorage.removeItem("studyflowStudentCourse");
        localStorage.removeItem("studyflowStudentGender");
        localStorage.removeItem("studyflowSubjects");
        localStorage.removeItem("studyflowTasks");
        localStorage.removeItem("studyflowSchedules");
        localStorage.removeItem("studyflowNotes");
        localStorage.removeItem("studyflowPomodoroStats");
        showLoginPage();
        showAuthMessage("loginMessage", "Logged out safely. All data synced!", "success");
    });
}


// Ai wala part


// =====================================================
// AI QUIZ GENERATOR (SECURE VERCEL BACKEND + PDF/IMAGE OCR)
// =====================================================
let currentGeneratedQuiz = [];
let uploadedImageBase64 = null;
let uploadedImageMime = null;

function showExtractStatus(msg, isError = false) {
    const statusEl = document.getElementById("quizExtractStatus");
    if (!statusEl) return;
    statusEl.style.display = "block";
    statusEl.textContent = msg;
    statusEl.style.background = isError ? "rgba(239, 68, 68, 0.14)" : "rgba(56, 189, 248, 0.12)";
    statusEl.style.borderColor = isError ? "rgba(239, 68, 68, 0.35)" : "rgba(56, 189, 248, 0.3)";
    statusEl.style.color = isError ? "#fca5a5" : "#0284c7";
}

// 1. PDF & TXT Upload Handler
const quizPdfUpload = document.getElementById("quizPdfUpload");
if (quizPdfUpload) {
    quizPdfUpload.addEventListener("change", async function (e) {
        const file = e.target.files[0];
        if (!file) return;
        uploadedImageBase64 = null;

        const topicInput = document.getElementById("quizTopicTitleInput");
        if (topicInput && !topicInput.value.trim()) {
            topicInput.value = file.name.replace(/\.[^/.]+$/, "");
        }

        if (file.type === "text/plain") {
            const text = await file.text();
            document.getElementById("quizNotesTextarea").value = text;
            showExtractStatus(`✅ Loaded "${file.name}" successfully!`);
            return;
        }

        if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
            try {
                showExtractStatus(`⏳ Reading PDF "${file.name}"...`);
                const arrayBuffer = await file.arrayBuffer();
                if (window.pdfjsLib) {
                    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
                    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                    let fullText = "";
                    const maxPages = Math.min(pdf.numPages, 15);
                    for (let i = 1; i <= maxPages; i++) {
                        const page = await pdf.getPage(i);
                        const content = await page.getTextContent();
                        fullText += content.items.map(item => item.str).join(" ") + "\n\n";
                    }
                    document.getElementById("quizNotesTextarea").value = fullText.trim();
                    showExtractStatus(`✅ Extracted text from ${maxPages} page(s) of "${file.name}"!`);
                }
            } catch (err) {
                showExtractStatus("❌ Could not read PDF. Try pasting text or uploading an image.", true);
            }
        }
    });
}

// 2. Image Upload Handler with Canvas Compression
const quizImageUpload = document.getElementById("quizImageUpload");
if (quizImageUpload) {
    quizImageUpload.addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (!file) return;

        const topicInput = document.getElementById("quizTopicTitleInput");
        if (topicInput && !topicInput.value.trim()) {
            topicInput.value = file.name.replace(/\.[^/.]+$/, "");
        }

        const reader = new FileReader();
        reader.onload = function (ev) {
            const img = new Image();
            img.onload = function () {
                const canvas = document.createElement("canvas");
                const maxDim = 1024;
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) {
                    if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
                    else { w = Math.round((w * maxDim) / h); h = maxDim; }
                }
                canvas.width = w;
                canvas.height = h;
                canvas.getContext("2d").drawImage(img, 0, 0, w, h);
                const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.8);
                uploadedImageBase64 = compressedDataUrl.split(",")[1];
                uploadedImageMime = "image/jpeg";
                document.getElementById("quizNotesTextarea").value = `[Image Attached: ${file.name}] — AI Vision will read this image directly to generate MCQs!`;
                showExtractStatus(`📸 Image "${file.name}" ready! Click "Generate MCQ Test".`);
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// 3. AI Quiz Engine (Secure Vercel Backend + Validation + Back Buttons + Full History)
(function () {
    const BACKEND_URL = "https://project-0-1-backend.vercel.app/api/generate-quiz";
    const QUIZ_HISTORY_KEY = "studyflowQuizHistory";
    let isGeneratingQuiz = false;

    function ensureTestBackButton() {
        const testArea = document.getElementById("quizTestArea");
        if (!testArea || document.getElementById("polishedBackBtn")) return;

        const topBar = document.createElement("div");
        topBar.style.cssText = "display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;";
        topBar.innerHTML = `
            <button type="button" id="polishedBackBtn"
                style="padding: 8px 16px; border-radius: 10px; border: 1px solid rgba(99, 102, 241, 0.35); background: rgba(99, 102, 241, 0.1); color: #4f46e5; font-weight: 600; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                ← Back to Notes
            </button>
            <span id="quizAttemptCounter" style="font-size: 0.82rem; font-weight: 600; color: #64748b;">
                Select 1 option for every question
            </span>
        `;
        testArea.insertBefore(topBar, testArea.firstChild);
    }

    function ensureResultBackButton() {
        const resultArea = document.getElementById("quizResultArea");
        if (!resultArea || document.getElementById("resultBackHomeBtn")) return;

        const topBar = document.createElement("div");
        topBar.style.cssText = "display: flex; justify-content: flex-start; align-items: center; width: 100%; margin-bottom: 12px;";
        topBar.innerHTML = `
            <button type="button" id="resultBackHomeBtn"
                style="padding: 9px 16px; border-radius: 10px; border: 1px solid rgba(99, 102, 241, 0.35); background: rgba(99, 102, 241, 0.12); color: #4f46e5; font-weight: 600; font-size: 0.86rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                ← Back to Home
            </button>
        `;
        resultArea.insertBefore(topBar, resultArea.firstChild);
    }

    function renderQuizHistoryCards() {
        let history = [];
        try {
            history = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || "[]");
        } catch {
            history = [];
        }

        const setupBox = document.getElementById("quizSetupBox");
        if (!setupBox || !setupBox.parentNode) return;

        let wrapper = document.getElementById("polishedQuizHistoryWrapper");
        if (!wrapper) {
            wrapper = document.createElement("div");
            wrapper.id = "polishedQuizHistoryWrapper";
            wrapper.style.cssText = "margin-top: 24px; padding: 20px; border-radius: 16px; background: #ffffff; border: 1px solid rgba(99, 102, 241, 0.22); box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04); width: 100%;";
            setupBox.parentNode.appendChild(wrapper);
        }

        if (history.length === 0) {
            wrapper.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <h4 style="margin: 0; font-size: 1rem; color: #0f172a;">📊 Past Quiz History & Solutions (0)</h4>
                </div>
                <div style="font-size: 0.85rem; color: #64748b; padding: 10px 0;">
                    No tests attempted yet. Complete any AI quiz above to review its questions and solutions anytime!
                </div>
            `;
            return;
        }

        const avgAcc = Math.round(history.reduce((sum, item) => sum + (Number(item.accuracy) || 0), 0) / history.length);
        const recent = [...history].reverse();

        wrapper.innerHTML = `
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid rgba(148, 163, 184, 0.2);">
                <div>
                    <h4 style="margin: 0; font-size: 1.02rem; color: #0f172a;">📊 Past Quiz History & Solutions (${history.length})</h4>
                    <span style="font-size: 0.78rem; color: #64748b;">Average Accuracy: <strong style="color: #4f46e5;">${avgAcc}%</strong> • Click any test to inspect questions</span>
                </div>
                <button type="button" id="clearQuizHistoryBtn"
                    style="padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(239, 68, 68, 0.3); background: rgba(239, 68, 68, 0.08); color: #dc2626; font-weight: 600; font-size: 0.78rem; cursor: pointer;">
                    🗑️ Clear All
                </button>
            </div>

            <div style="display: flex; flex-direction: column; gap: 12px;">
                ${recent.map((item, idx) => {
                    const badgeColor = item.accuracy >= 70 ? "#10b981" : (item.accuracy >= 40 ? "#f59e0b" : "#ef4444");
                    const hasQuestions = Array.isArray(item.questions) && item.questions.length > 0;
                    const panelId = `quiz_review_panel_${idx}`;

                    return `
                        <div style="border-radius: 12px; border: 1px solid rgba(148, 163, 184, 0.28); background: #f8fafc; overflow: hidden;">
                            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 16px;">
                                <div>
                                    <div style="font-weight: 700; color: #0f172a; font-size: 0.92rem;">📝 ${item.topic || "AI Mock Test"}</div>
                                    <div style="font-size: 0.75rem; color: #64748b; margin-top: 2px;">
                                        📅 ${item.date || "Recent"} ${item.time ? `• ⏰ ${item.time}` : ""} • ${item.total} Questions
                                    </div>
                                </div>

                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <span style="font-weight: 700; color: #1e293b; font-size: 0.9rem;">${item.score}/${item.total}</span>
                                    <span style="padding: 4px 10px; border-radius: 999px; background: ${badgeColor}1a; color: ${badgeColor}; font-weight: 700; font-size: 0.78rem;">
                                        ${item.accuracy}%
                                    </span>
                                    <button type="button" class="toggleQuizDetailBtn" data-target="${panelId}"
                                        style="padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(99, 102, 241, 0.35); background: #eef2ff; color: #4f46e5; font-weight: 600; font-size: 0.78rem; cursor: pointer;">
                                        👁️ View Questions
                                    </button>
                                </div>
                            </div>

                            <div id="${panelId}" style="display: none; padding: 14px 16px; background: #ffffff; border-top: 1px solid rgba(148, 163, 184, 0.2);">
                                ${hasQuestions ? item.questions.map((q, qIdx) => `
                                    <div style="padding: 12px 14px; border-radius: 10px; margin-bottom: 10px; background: ${q.isCorrect ? "rgba(16, 185, 129, 0.06)" : "rgba(239, 68, 68, 0.06)"}; border: 1px solid ${q.isCorrect ? "rgba(16, 185, 129, 0.28)" : "rgba(239, 68, 68, 0.28)"};">
                                        <div style="font-weight: 600; color: #0f172a; font-size: 0.88rem; margin-bottom: 6px;">
                                            ${q.isCorrect ? "✅" : "❌"} Q${qIdx + 1}. ${q.question}
                                        </div>
                                        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 4px;">
                                            Your Answer: <strong style="color: ${q.isCorrect ? "#059669" : "#dc2626"};">${q.userAnswer}</strong>
                                            ${!q.isCorrect ? ` &nbsp;|&nbsp; Correct Answer: <strong style="color: #059669;">${q.correctAnswer}</strong>` : ""}
                                        </div>
                                        <div style="font-size: 0.79rem; color: #475569;">💡 ${q.explanation || "Explanation saved."}</div>
                                    </div>
                                `).join("") : `<div style="font-size: 0.82rem; color: #64748b;">Detailed questions were not recorded for this older attempt.</div>`}
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
        `;
    }

    // Live attempt counter
    document.addEventListener("change", function (e) {
        if (e.target && e.target.name && e.target.name.startsWith("quiz_q_")) {
            let answered = 0;
            currentGeneratedQuiz.forEach((_, idx) => {
                if (document.querySelector(`input[name="quiz_q_${idx}"]:checked`)) answered++;
            });
            const counterEl = document.getElementById("quizAttemptCounter");
            if (counterEl) {
                counterEl.textContent = `Answered: ${answered} / ${currentGeneratedQuiz.length}`;
                counterEl.style.color = answered === currentGeneratedQuiz.length ? "#10b981" : "#6366f1";
            }
            const card = e.target.closest("div[style*='border-radius: 14px']");
            if (card) card.style.borderColor = "rgba(99, 102, 241, 0.25)";
        }
    });

    document.addEventListener("click", async function (e) {
        // Sample notes button
        if (e.target.closest("#loadSampleNotesBtn")) {
            uploadedImageBase64 = null;
            const topicEl = document.getElementById("quizTopicTitleInput");
            const notesEl = document.getElementById("quizNotesTextarea");
            if (topicEl) topicEl.value = "Quantitative Aptitude - Percentage & Profit/Loss";
            if (notesEl) {
                notesEl.value = "Create Quantitative Aptitude numerical problems covering Percentages, Profit & Loss, Ratio, and Time & Work with 4 options and short calculation steps.";
            }
            showExtractStatus("✨ Aptitude prompt loaded! Now click 'Generate MCQ Test'.");
            return;
        }

        // Toggle history details
        const toggleBtn = e.target.closest(".toggleQuizDetailBtn");
        if (toggleBtn) {
            const panel = document.getElementById(toggleBtn.getAttribute("data-target"));
            if (panel) {
                const isHidden = panel.style.display === "none";
                panel.style.display = isHidden ? "block" : "none";
                toggleBtn.textContent = isHidden ? "🔼 Hide Questions" : "👁️ View Questions";
            }
            return;
        }

        // Clear history
        if (e.target.closest("#clearQuizHistoryBtn")) {
            if (confirm("Are you sure you want to delete all saved quiz history?")) {
                localStorage.removeItem(QUIZ_HISTORY_KEY);
               // renderQuizHistoryCards();
            }
            return;
        }

        const clickedBtn = e.target.closest("button");
        if (!clickedBtn) return;

        const btnId = clickedBtn.id || "";
        const btnText = clickedBtn.textContent.trim().toLowerCase();

        // Back to Notes / Home
        if (
            btnId === "polishedBackBtn" ||
            btnId === "resultBackHomeBtn" ||
            btnId === "cancelQuizBtn" ||
            btnId === "retakeNewQuizBtn" ||
            btnText.includes("back to notes") ||
            btnText.includes("back to home") ||
            btnText.includes("create another quiz")
        ) {
            e.preventDefault();
            e.stopImmediatePropagation();

            const testArea = document.getElementById("quizTestArea");
            const resultArea = document.getElementById("quizResultArea");
            const setupBox = document.getElementById("quizSetupBox");

            if (testArea) testArea.style.display = "none";
            if (resultArea) resultArea.style.display = "none";
            if (setupBox) setupBox.style.display = "flex";
            // renderQuizHistoryCards();
            return;
        }

        // Generate MCQ Test
        if (btnId === "generateAiQuizBtn" || btnText.includes("generate mcq")) {
            e.preventDefault();
            e.stopImmediatePropagation();
            if (isGeneratingQuiz) return;

            const text = document.getElementById("quizNotesTextarea")?.value.trim() || "";
            const topic = document.getElementById("quizTopicTitleInput")?.value.trim() || "";

            if (!text && !topic && !uploadedImageBase64) {
                return alert("⚠️ Please enter a Topic (e.g., Aptitude), paste notes, or upload a PDF/Image first!");
            }

            const count = Number(document.getElementById("quizQuestionCount")?.value || 5);
            const difficulty = document.getElementById("quizDifficultySelect")?.value || "Medium";

            isGeneratingQuiz = true;
            const origHtml = clickedBtn.innerHTML;
            clickedBtn.disabled = true;
            clickedBtn.innerHTML = "⚡ AI Generating MCQs...";

               try {
                const promptText = `You are an expert exam setter and mathematician. Create ${count} high-quality Multiple Choice Questions (MCQs) at "${difficulty}" difficulty based strictly on the topic, notes, or image.
Topic: ${topic || "General Study"}
Notes: ${text}

Strict Rules:
1. Solve or verify the question step-by-step FIRST inside the "explanation" field before creating options.
2. Ensure the exact final answer from your explanation is included verbatim as one of the 4 options and matches "answer" 100%. Never approximate or pick a "closest" option.
3. Ensure consistent units throughout numerical problems (do not mix L/min with hours or km/h with meters without converting).
4. For Coding/DSA questions, dry-run the code line-by-line in "explanation" to verify exact output, edge cases, and time/space complexity.
5. Make all 4 options completely distinct, realistic, and unambiguous (avoid duplicate options or lazy "All of the above" choices).
6. Do NOT use LaTeX formatting or raw backslashes (like \\(, \\), \\frac, \\times, \\sqrt, \\n, \\t) inside JSON strings; use clean Unicode symbols (like ×, ÷, ², ³, √, ≥, ≤, ≠) and clean plain text instead.
7. Return ONLY a valid JSON array (no markdown, no backticks, no extra text) with keys in this exact order:
[
  {
    "question": "Clear, complete question text?",
    "explanation": "Step 1: ... Step 2: ... Final Verified Answer = ...",
    "options": ["Exact Verified Answer", "Plausible Distractor 1", "Plausible Distractor 2", "Plausible Distractor 3"],
    "answer": "Exact Verified Answer"
  }
]`;

                const res = await fetch(BACKEND_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        promptText,
                        imgB64: uploadedImageBase64,
                        imgMime: uploadedImageMime || "image/jpeg"
                    })
                });

                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Server error");

                currentGeneratedQuiz = (data.questions || []).map(q => ({
                    ...q,
                    options: Array.isArray(q.options) ? [...q.options].sort(() => Math.random() - 0.5) : []
                }));

                const titleEl = document.getElementById("activeQuizHeaderTitle");
                const metaEl = document.getElementById("activeQuizMeta");
                if (titleEl) titleEl.textContent = `📝 ${topic || "AI Smart Mock Test"}`;
                if (metaEl) metaEl.textContent = `${currentGeneratedQuiz.length} Questions • ${difficulty} Difficulty`;

                const container = document.getElementById("quizQuestionsContainer");
                if (container) {
                    container.innerHTML = currentGeneratedQuiz.map((q, qIdx) => `
                        <div style="padding: 18px; border-radius: 14px; background: rgba(99, 102, 241, 0.06); border: 1px solid rgba(99, 102, 241, 0.25);">
                            <div style="font-weight: 600; margin-bottom: 12px; font-size: 0.96rem; line-height: 1.5;">
                                <span style="color: #6366f1; margin-right: 6px;">Q${qIdx + 1}.</span> ${q.question}
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
                                ${(q.options || []).map((opt, oIdx) => `
                                    <label style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; color: #f1f5f9; font-size: 0.88rem;">
                                        <input type="radio" name="quiz_q_${qIdx}" value="${String(opt).replace(/"/g, "&quot;")}" style="accent-color: #6366f1;">
                                        <span><strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}</span>
                                    </label>
                                `).join("")}
                            </div>
                        </div>
                    `).join("");
                }

                const setupBox = document.getElementById("quizSetupBox");
                const testArea = document.getElementById("quizTestArea");
                const resultArea = document.getElementById("quizResultArea");
                if (setupBox) setupBox.style.display = "none";
                if (resultArea) resultArea.style.display = "none";
                if (testArea) testArea.style.display = "flex";
                ensureTestBackButton();
            } catch (err) {
                alert("❌ AI Error: " + err.message);
            } finally {
                isGeneratingQuiz = false;
                clickedBtn.disabled = false;
                clickedBtn.innerHTML = origHtml;
            }
            return;
        }

        // Submit Quiz
        if (btnId === "submitAiQuizBtn" || btnText.includes("submit test") || btnText.includes("submit quiz")) {
            e.preventDefault();
            e.stopImmediatePropagation();

            if (!currentGeneratedQuiz || currentGeneratedQuiz.length === 0) return;

            const unansweredNumbers = [];
            let firstUnansweredEl = null;

            currentGeneratedQuiz.forEach((_, qIdx) => {
                const selectedInput = document.querySelector(`input[name="quiz_q_${qIdx}"]:checked`);
                const anyOptionInput = document.querySelector(`input[name="quiz_q_${qIdx}"]`);
                const questionCard = anyOptionInput ? anyOptionInput.closest("div[style*='border-radius: 14px']") : null;

                if (!selectedInput) {
                    unansweredNumbers.push(`Q${qIdx + 1}`);
                    if (questionCard) {
                        questionCard.style.borderColor = "#ef4444";
                        if (!firstUnansweredEl) firstUnansweredEl = questionCard;
                    }
                } else if (questionCard) {
                    questionCard.style.borderColor = "rgba(99, 102, 241, 0.25)";
                }
            });

            if (unansweredNumbers.length > 0) {
                if (firstUnansweredEl) {
                    firstUnansweredEl.scrollIntoView({ behavior: "smooth", block: "center" });
                }
                alert(`⚠️ Please answer all questions before submitting!\nUnanswered: ${unansweredNumbers.join(", ")}`);
                return;
            }

            let score = 0;
            const detailedQuestions = [];

            const reviewHtml = currentGeneratedQuiz.map((q, qIdx) => {
                const selectedInput = document.querySelector(`input[name="quiz_q_${qIdx}"]:checked`);
                const userAns = selectedInput ? selectedInput.value : "Not Answered";
                const isCorrect = userAns.trim().toLowerCase() === String(q.answer).trim().toLowerCase();
                if (isCorrect) score++;

                detailedQuestions.push({
                    question: q.question,
                    options: q.options || [],
                    userAnswer: userAns,
                    correctAnswer: q.answer,
                    explanation: q.explanation,
                    isCorrect
                });

                return `
                    <div style="padding: 15px 18px; border-radius: 12px; background: ${isCorrect ? "rgba(16, 185, 129, 0.08)" : "rgba(239, 68, 68, 0.08)"}; border: 1px solid ${isCorrect ? "rgba(16, 185, 129, 0.35)" : "rgba(239, 68, 68, 0.35)"};">
                        <div style="font-weight: 600; color: #1e293b; font-size: 0.94rem; margin-bottom: 6px;">
                            ${isCorrect ? "✅" : "❌"} Q${qIdx + 1}. ${q.question}
                        </div>
                        <div style="font-size: 0.85rem; color: #334155; margin-bottom: 4px;">
                            Your Answer: <strong style="color: ${isCorrect ? "#059669" : "#dc2626"};">${userAns}</strong>
                            ${!isCorrect ? ` | Correct Answer: <strong style="color: #059669;">${q.answer}</strong>` : ""}
                        </div>
                        <div style="font-size: 0.82rem; color: #475569;">💡 ${q.explanation}</div>
                    </div>
                `;
            }).join("");

            const total = currentGeneratedQuiz.length;
            const accuracy = Math.round((score / total) * 100);
            const topic = document.getElementById("quizTopicTitleInput")?.value.trim() || "AI Mock Test";

            const scoreEl = document.getElementById("quizFinalScoreDisplay");
            const accEl = document.getElementById("quizAccuracyBadge");
            const revEl = document.getElementById("quizReviewContainer");
            if (scoreEl) scoreEl.textContent = `${score} / ${total}`;
            if (accEl) accEl.textContent = `Accuracy: ${accuracy}%`;
            if (revEl) revEl.innerHTML = reviewHtml;

            const history = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || "[]");
            history.push({
                id: Date.now(),
                topic,
                score,
                total,
                accuracy,
                date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
                time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
                questions: detailedQuestions
            });
            localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(history));
           // renderQuizHistoryCards();

            const testArea = document.getElementById("quizTestArea");
            const resultArea = document.getElementById("quizResultArea");
            if (testArea) testArea.style.display = "none";
            if (resultArea) resultArea.style.display = "flex";
            ensureResultBackButton();
        }
    }, true);

  //  renderQuizHistoryCards();
})();


// =====================================================
// LEETCODE-STYLE DYNAMIC STUDY STREAK, TOTAL HOURS & HISTORY SYNC
// =====================================================
(function () {
    const STORAGE_LOGS_KEY = "studyflowStudySessions_v1";

    function getLocalDateKey(dateObj = new Date()) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, "0");
        const d = String(dateObj.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    }

    function getAllSessions() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_LOGS_KEY) || "[]");
        } catch {
            return [];
        }
    }

    function saveSessions(list) {
        localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(list));
    }

    function formatHoursToHm(totalHours) {
        const totalMins = Math.round((Number(totalHours) || 0) * 60);
        const h = Math.floor(totalMins / 60);
        const m = String(totalMins % 60).padStart(2, "0");
        return `${h}h ${m}m`;
    }

    function calculateStreakStats(sessions) {
        const hoursByDate = {};
        let monthHours = 0;
        let yearHours = 0;
        let allTimeHours = 0;

        const now = new Date();
        const todayKey = getLocalDateKey(now);
        const currentMonthPrefix = todayKey.slice(0, 7);
        const currentYearPrefix = todayKey.slice(0, 4);

        sessions.forEach(s => {
            if (!s.date) return;
            const hrs = Number(s.hours) || 0;
            hoursByDate[s.date] = (hoursByDate[s.date] || 0) + hrs;
            allTimeHours += hrs;
            if (s.date.startsWith(currentMonthPrefix)) monthHours += hrs;
            if (s.date.startsWith(currentYearPrefix)) yearHours += hrs;
        });

        const activeDates = Object.keys(hoursByDate)
            .filter(d => hoursByDate[d] > 0)
            .sort();

        let maxStreak = 0;
        let tempStreak = 0;
        let prevTime = null;
        activeDates.forEach(dateStr => {
            const currTime = new Date(dateStr + "T00:00:00").getTime();
            if (prevTime !== null && Math.round((currTime - prevTime) / 86400000) === 1) {
                tempStreak++;
            } else {
                tempStreak = 1;
            }
            if (tempStreak > maxStreak) maxStreak = tempStreak;
            prevTime = currTime;
        });

        let currentStreak = 0;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayKey = getLocalDateKey(yesterday);

        let checkDate = null;
        if (hoursByDate[todayKey] > 0) {
            checkDate = new Date();
        } else if (hoursByDate[yesterdayKey] > 0) {
            checkDate = yesterday;
        }

        while (checkDate) {
            const key = getLocalDateKey(checkDate);
            if (hoursByDate[key] > 0) {
                currentStreak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                break;
            }
        }

        return {
            currentStreak,
            maxStreak,
            hoursByDate,
            todayHours: hoursByDate[todayKey] || 0,
            monthHours,
            yearHours,
            allTimeHours
        };
    }

    function updateSummaryMetricCard(labelKeyword, formattedValue) {
        const allLeaves = Array.from(document.querySelectorAll("div, span, p, h3, h4"))
            .filter(el => el.children.length === 0 && el.textContent.toLowerCase().includes(labelKeyword.toLowerCase()));

        allLeaves.forEach(labelEl => {
            const cardBox = labelEl.parentElement;
            if (!cardBox) return;
            const timeValEl = Array.from(cardBox.querySelectorAll("div, span, p, h2, h3"))
                .find(el => el !== labelEl && el.children.length === 0 && /\d+h\s*\d+m/i.test(el.textContent.trim()));
            if (timeValEl) {
                timeValEl.textContent = formattedValue;
            }
        });
    }

    function renderStreakAndGoalUI() {
        const sessions = getAllSessions();
        const {
            currentStreak,
            maxStreak,
            hoursByDate,
            todayHours,
            monthHours,
            yearHours,
            allTimeHours
        } = calculateStreakStats(sessions);

        const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, div, span"));
        const streakHeading = headings.find(el => el.children.length === 0 && el.textContent.includes("Study Streak"));
        const streakCard = streakHeading ? streakHeading.closest("div[class*='card'], div[style*='border-radius'], section, div") : null;

        if (streakCard) {
            const bigNumEl = Array.from(streakCard.querySelectorAll("div, span, h1, h2, p"))
                .find(el => el.children.length === 0 && /^\d+$/.test(el.textContent.trim()));
            if (bigNumEl) bigNumEl.textContent = String(currentStreak);

            const daysLabelEl = Array.from(streakCard.querySelectorAll("div, span, p"))
                .find(el => el.children.length === 0 && el.textContent.toLowerCase().includes("days in a row"));
            if (daysLabelEl) {
                daysLabelEl.textContent = currentStreak === 1 ? "Day in a row" : "Days in a row";
            }

            const dayBadges = Array.from(streakCard.querySelectorAll("div, span"))
                .filter(el => el.children.length === 0 && ["M", "T", "W", "F", "S"].includes(el.textContent.trim()));
            if (dayBadges.length === 7) {
                const today = new Date();
                const todayMonIdx = (today.getDay() + 6) % 7;
                dayBadges.forEach((badge, idx) => {
                    const diff = idx - todayMonIdx;
                    const d = new Date();
                    d.setDate(today.getDate() + diff);
                    const key = getLocalDateKey(d);
                    if (hoursByDate[key] > 0) {
                        badge.style.background = "#10b981";
                        badge.style.color = "#ffffff";
                        badge.style.fontWeight = "700";
                        badge.style.boxShadow = "0 2px 8px rgba(16, 185, 129, 0.4)";
                    } else {
                        badge.style.background = "rgba(99, 102, 241, 0.12)";
                        badge.style.color = "#6366f1";
                    }
                });
            }

            let leetWidget = document.getElementById("leetcodeStreakHeatmapBox");
            if (!leetWidget) {
                leetWidget = document.createElement("div");
                leetWidget.id = "leetcodeStreakHeatmapBox";
                leetWidget.style.cssText = "margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(148, 163, 184, 0.2); text-align: left;";
                streakCard.appendChild(leetWidget);
            }

            const cells = [];
            for (let i = 29; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const key = getLocalDateKey(d);
                const hrs = hoursByDate[key] || 0;
                let bg = "rgba(148, 163, 184, 0.2)";
                if (hrs > 0 && hrs < 1) bg = "#6ee7b7";
                else if (hrs >= 1 && hrs < 2.5) bg = "#10b981";
                else if (hrs >= 2.5) bg = "#047857";

                const labelDate = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
                cells.push(`<div title="${labelDate}: ${hrs.toFixed(1)} hrs" style="width: 100%; aspect-ratio: 1; border-radius: 3px; background: ${bg}; transition: transform 0.15s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'"></div>`);
            }

            leetWidget.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.76rem; color: #64748b; margin-bottom: 8px;">
                    <span>🔥 Active: <strong style="color: #f97316;">${currentStreak}d</strong></span>
                    <span>🏆 Max Streak: <strong style="color: #10b981;">${maxStreak}d</strong></span>
                </div>
                <div style="display: grid; grid-template-columns: repeat(15, 1fr); gap: 4px;" title="Last 30 Days Study Activity">
                    ${cells.join("")}
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.68rem; color: #94a3b8; margin-top: 5px;">
                    <span>30 days ago</span>
                    <span>Today</span>
                </div>
            `;
        }

        const targetSelect = Array.from(document.querySelectorAll("select"))
            .find(sel => sel.textContent.includes("Hours"));
        const targetHours = targetSelect ? (parseFloat(targetSelect.value) || 2) : 2;
        const pct = Math.min(100, Math.round((todayHours / targetHours) * 100));
        const remHours = Math.max(0, targetHours - todayHours);

        const pctBadge = Array.from(document.querySelectorAll("span, div"))
            .find(el => el.children.length === 0 && el.textContent.includes("% Completed"));
        if (pctBadge) pctBadge.textContent = `${pct}% Completed`;

        const compText = Array.from(document.querySelectorAll("span, div"))
            .find(el => el.children.length === 0 && el.textContent.includes("hrs completed today"));
        if (compText) compText.textContent = `${todayHours.toFixed(1)} hrs completed today`;

        const remText = Array.from(document.querySelectorAll("span, div"))
            .find(el => el.children.length === 0 && el.textContent.includes("hrs remaining"));
        if (remText) remText.textContent = `${remHours.toFixed(1)} hrs remaining`;

        if (compText && compText.parentElement && compText.parentElement.previousElementSibling) {
            const barTrack = compText.parentElement.previousElementSibling;
            let barFill = barTrack.firstElementChild;
            if (!barFill) {
                barFill = document.createElement("div");
                barFill.style.cssText = "height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #10b981); transition: width 0.35s ease;";
                barTrack.style.overflow = "hidden";
                barTrack.appendChild(barFill);
            }
            barFill.style.width = `${pct}%`;
        }

        updateSummaryMetricCard("Studied Today", formatHoursToHm(todayHours));
        updateSummaryMetricCard("This Month", formatHoursToHm(monthHours));
        updateSummaryMetricCard("This Year", formatHoursToHm(yearHours));
        updateSummaryMetricCard("All-Time Total", formatHoursToHm(allTimeHours));

        const historyHeading = Array.from(document.querySelectorAll("h1, h2, h3, h4, div, span"))
            .find(el => el.children.length === 0 && el.textContent.includes("Study Activity History"));
        if (historyHeading) {
            const historySection = historyHeading.closest("div[style*='border-radius'], section, div");
            if (historySection) {
                const countBadge = Array.from(historySection.querySelectorAll("span, div"))
                    .find(el => el.children.length === 0 && /\d+\s*entr/i.test(el.textContent));
                if (countBadge) countBadge.textContent = `${sessions.length} ${sessions.length === 1 ? "entry" : "entries"}`;

                let listBox = document.getElementById("studyHistoryDynamicList");
                if (!listBox) {
                    listBox = document.createElement("div");
                    listBox.id = "studyHistoryDynamicList";
                    listBox.style.cssText = "display: flex; flex-direction: column; gap: 8px; margin-top: 12px;";
                    historySection.appendChild(listBox);
                }

                const recentSessions = [...sessions].reverse().slice(0, 10);
                listBox.innerHTML = recentSessions.length === 0
                    ? `<div style="font-size: 0.84rem; color: #94a3b8; padding: 8px 0;">No study sessions logged yet.</div>`
                    : recentSessions.map(item => `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-radius: 10px; background: rgba(99, 102, 241, 0.06); border: 1px solid rgba(99, 102, 241, 0.16); font-size: 0.85rem;">
                            <div>
                                <strong style="color: #1e293b;">${item.topic}</strong>
                                <span style="margin-left: 8px; font-size: 0.76rem; padding: 2px 8px; border-radius: 999px; background: rgba(99, 102, 241, 0.12); color: #4f46e5;">${item.source}</span>
                            </div>
                            <div style="text-align: right;">
                                <strong style="color: #10b981;">+${formatHoursToHm(item.hours)}</strong>
                                <div style="font-size: 0.72rem; color: #64748b;">${item.date}</div>
                            </div>
                        </div>
                    `).join("");
            }
        }
    }

    document.addEventListener("click", function (e) {
        const btn = e.target.closest("button");
        if (!btn) return;
        const btnText = btn.textContent.trim().toLowerCase();

        const findTopicInput = () =>
            Array.from(document.querySelectorAll("input")).find(inp => {
                const ph = (inp.placeholder || "").toLowerCase();
                return ph.includes("dsa") || ph.includes("dbms") || (ph.includes("topic") && inp.id !== "quizTopicTitleInput");
            });

        const findHoursInput = () =>
            Array.from(document.querySelectorAll("input")).find(inp => {
                const ph = (inp.placeholder || "").toLowerCase();
                return ph.includes("hours") || ph.includes("1.5");
            });

        const quickMap = {
            "+30m": 0.5,
            "+1 hr": 1,
            "+2 hrs": 2,
            "+3 hrs": 3,
            "+4 hrs": 4
        };
        if (quickMap[btnText] !== undefined) {
            e.preventDefault();
            e.stopImmediatePropagation();
            const hoursInput = findHoursInput();
            if (hoursInput) {
                hoursInput.value = quickMap[btnText];
                hoursInput.focus();
            }
            return;
        }

        if (!btnText.includes("mark & save") && !btnText.includes("mark and save")) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        const topicInput = findTopicInput();
        const hoursInput = findHoursInput();
        const containerBox = (topicInput || btn).closest("div[style*='border-radius'], section") || document;
        const sourceSelect = containerBox.querySelector("select");

        const topicVal = topicInput ? topicInput.value.trim() : "";
        const hoursVal = hoursInput ? parseFloat(hoursInput.value) : 0;
        const sourceVal = sourceSelect ? sourceSelect.value : "YouTube";

        if (!topicVal) {
            alert("⚠️ Please enter what topic you studied (e.g., DSA Arrays, DBMS Lecture)!");
            if (topicInput) topicInput.focus();
            return;
        }
        if (!hoursVal || hoursVal <= 0 || hoursVal > 24) {
            alert("⚠️ Please enter valid study hours (e.g., 1 or 1.5)!");
            if (hoursInput) hoursInput.focus();
            return;
        }

        const sessions = getAllSessions();
        sessions.push({
            id: Date.now(),
            date: getLocalDateKey(new Date()),
            topic: topicVal,
            source: sourceVal,
            hours: hoursVal
        });
        saveSessions(sessions);

        if (topicInput) topicInput.value = "";
        if (hoursInput) hoursInput.value = "";

        renderStreakAndGoalUI();

        const stats = calculateStreakStats(sessions);
        alert(`🔥 Session Saved! (${hoursVal} hrs on ${topicVal})\nCurrent Study Streak: ${stats.currentStreak} Day${stats.currentStreak > 1 ? "s" : ""} in a row!`);
    }, true);

    document.addEventListener("change", function (e) {
        if (e.target && e.target.tagName === "SELECT" && e.target.textContent.includes("Hours")) {
            renderStreakAndGoalUI();
        }
    });

    window.addEventListener("DOMContentLoaded", renderStreakAndGoalUI);
    setTimeout(renderStreakAndGoalUI, 300);
})();



// =====================================================
// ACTIVATE SIDEBAR "AI QUIZ" NAVIGATION LINK
// =====================================================
(function () {
    function openAiQuizSection(e) {
        if (e) e.preventDefault();
        const quizSec = document.getElementById("aiQuiz");
        if (!quizSec) return;

        // Agar Settings page khula ho toh pehle usko band karein
        const settingsSection = document.getElementById("settings");
        if (settingsSection && settingsSection.style.display === "block") {
            const main = document.querySelector(".main");
            if (main) {
                Array.from(main.children).forEach(child => {
                    if (child !== settingsSection) child.style.removeProperty("display");
                });
            }
            settingsSection.style.display = "none";
        }

        quizSec.style.display = "block";
        quizSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    document.addEventListener("click", function (e) {
        const navTarget = e.target.closest("a, button, .nav-link, .nav-item");
        if (!navTarget) return;

        const href = navTarget.getAttribute("href") || "";
        const text = navTarget.textContent.trim().toLowerCase();

        if (href === "#aiQuiz" || text === "ai quiz" || text.includes("ai quiz")) {
            openAiQuizSection(e);
        }
    });
})();


// =====================================================
// MODERN UNIFIED TEST HISTORY WITH COLLAPSIBLE TOGGLE
// =====================================================
(function () {
    const QUIZ_HISTORY_KEY = "studyflowQuizHistory";
    const HISTORY_COLLAPSED_KEY = "studyflowHistoryCollapsed";
    let lastRenderedJson = "";

    function cleanDuplicateBoxes() {
        // Purane duplicate ya default empty history containers ko remove/hide karein
        ["polishedQuizHistoryWrapper", "finalSingleDeleteQuizHistoryBox", "studyflowStableQuizHistory", "pastQuizHistoryList"].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                const parentCard = el.closest("div[style*='border-radius']");
                if (parentCard && parentCard.id !== "quizSetupBox" && parentCard.id !== "studyflowModernHistoryBox") {
                    parentCard.remove();
                } else {
                    el.remove();
                }
            }
        });
    }

   function renderModernTestHistory(force = false) {
        cleanDuplicateBoxes();

        const setupBox = document.getElementById("quizSetupBox");
        if (!setupBox || !setupBox.parentNode) return;

        const isDark = document.body.classList.contains("dark");
        const rawJson = localStorage.getItem(QUIZ_HISTORY_KEY) || "[]";
        const stateSignature = `${rawJson}_${isDark}`;
        let box = document.getElementById("studyflowModernHistoryBox");

        if (!force && box && stateSignature === lastRenderedJson) return;
        lastRenderedJson = stateSignature;

        const boxBg = isDark ? "linear-gradient(145deg, #1e293b, #0f172a)" : "linear-gradient(145deg, #ffffff, #f8fafc)";
        const boxBorder = isDark ? "rgba(99, 102, 241, 0.35)" : "rgba(99, 102, 241, 0.2)";
        const cardBg = isDark ? "#0f172a" : "#ffffff";
        const panelBg = isDark ? "#1e293b" : "#f8fafc";
        const titleColor = isDark ? "#f8fafc" : "#0f172a";
        const subTextColor = isDark ? "#94a3b8" : "#64748b";
        const bodyTextColor = isDark ? "#cbd5e1" : "#334155";
        const expTextColor = isDark ? "#94a3b8" : "#475569";

        if (!box) {
            box = document.createElement("div");
            box.id = "studyflowModernHistoryBox";
            setupBox.parentNode.appendChild(box);
        }

        box.style.cssText = [
            "margin-top: 24px",
            "padding: 20px 22px",
            "border-radius: 18px",
            `background: ${boxBg}`,
            `border: 1px solid ${boxBorder}`,
            "box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.2)",
            "width: 100%",
            "transition: all 0.25s ease"
        ].join(";");

        let history = [];
        try {
            history = JSON.parse(rawJson);
        } catch {
            history = [];
        }

        const isCollapsed = localStorage.getItem(HISTORY_COLLAPSED_KEY) === "true";

        if (history.length === 0) {
            box.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="width: 34px; height: 34px; border-radius: 10px; background: rgba(99, 102, 241, 0.15); display: inline-flex; align-items: center; justify-content: center; font-size: 1rem;">📊</span>
                        <div>
                            <h4 style="margin: 0; font-size: 0.98rem; font-weight: 700; color: ${titleColor};">Test History & Solutions</h4>
                            <span style="font-size: 0.78rem; color: ${subTextColor};">No tests attempted yet • Complete any quiz above to track progress</span>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const avgAcc = Math.round(history.reduce((s, x) => s + (Number(x.accuracy) || 0), 0) / history.length);
        const listWithIndex = history.map((item, origIdx) => ({ item, origIdx })).reverse();

        box.innerHTML = `
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; ${isCollapsed ? "" : "padding-bottom: 14px; border-bottom: 1px solid rgba(148, 163, 184, 0.2);"}">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="width: 38px; height: 38px; border-radius: 11px; background: linear-gradient(135deg, #6366f1, #4f46e5); color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 1.05rem; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);">📊</span>
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <h4 style="margin: 0; font-size: 1.02rem; font-weight: 700; color: ${titleColor};">Test History & Solutions</h4>
                            <span style="padding: 2px 9px; border-radius: 999px; background: rgba(99, 102, 241, 0.18); color: ${isDark ? "#a5b4fc" : "#4f46e5"}; font-size: 0.75rem; font-weight: 700;">${history.length}</span>
                        </div>
                        <div style="font-size: 0.78rem; color: ${subTextColor}; margin-top: 2px;">
                            Avg Accuracy: <strong style="color: ${isDark ? "#818cf8" : "#4f46e5"};">${avgAcc}%</strong> • All questions & explanations saved
                        </div>
                    </div>
                </div>

                <div style="display: flex; align-items: center; gap: 8px;">
                    <button type="button" id="toggleHistoryVisibilityBtn"
                        style="padding: 7px 14px; border-radius: 10px; border: 1px solid rgba(99, 102, 241, 0.35); background: ${isCollapsed ? "#4f46e5" : (isDark ? "rgba(99, 102, 241, 0.18)" : "#eef2ff")}; color: ${isCollapsed ? "#ffffff" : (isDark ? "#a5b4fc" : "#4f46e5")}; font-weight: 600; font-size: 0.8rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s;">
                        ${isCollapsed ? "🔽 Show History" : "🔼 Hide History"}
                    </button>
                    ${!isCollapsed ? `
                        <button type="button" id="clearAllModernHistoryBtn" title="Delete all history"
                            style="padding: 7px 12px; border-radius: 10px; border: 1px solid rgba(239, 68, 68, 0.35); background: rgba(239, 68, 68, 0.12); color: ${isDark ? "#f87171" : "#dc2626"}; font-weight: 600; font-size: 0.8rem; cursor: pointer;">
                            🗑️ Clear All
                        </button>
                    ` : ""}
                </div>
            </div>

            <div id="modernHistoryListBody" style="display: ${isCollapsed ? "none" : "flex"}; flex-direction: column; gap: 11px; margin-top: 14px;">
                ${listWithIndex.map(({ item, origIdx }, idx) => {
                    const badgeColor = item.accuracy >= 70 ? "#10b981" : (item.accuracy >= 40 ? "#f59e0b" : "#ef4444");
                    const hasQ = Array.isArray(item.questions) && item.questions.length > 0;
                    const panelId = `modern_q_panel_${idx}`;
                    const displayTitle = (!item.topic || item.topic === "AI Mock Test") ? "Practice Quiz" : item.topic;

                    return `
                        <div style="border-radius: 13px; border: 1px solid rgba(148, 163, 184, 0.22); background: ${cardBg}; overflow: hidden; transition: box-shadow 0.2s;">
                            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding: 13px 16px;">
                                <div>
                                    <div style="font-weight: 700; color: ${titleColor}; font-size: 0.93rem;">📝 ${displayTitle}</div>
                                    <div style="font-size: 0.75rem; color: ${subTextColor}; margin-top: 3px;">
                                        📅 ${item.date || "Recent"} ${item.time ? `• ⏰ ${item.time}` : ""} • ${item.total} Questions
                                    </div>
                                </div>

                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span style="font-weight: 700; color: ${titleColor}; font-size: 0.9rem;">${item.score}/${item.total}</span>
                                    <span style="padding: 4px 10px; border-radius: 999px; background: ${badgeColor}20; color: ${badgeColor}; font-weight: 700; font-size: 0.78rem;">
                                        ${item.accuracy}%
                                    </span>
                                    <button type="button" class="modernViewQBtn" data-target="${panelId}"
                                        style="padding: 6px 12px; border-radius: 9px; border: 1px solid rgba(99, 102, 241, 0.35); background: ${isDark ? "rgba(99, 102, 241, 0.18)" : "#eef2ff"}; color: ${isDark ? "#a5b4fc" : "#4f46e5"}; font-weight: 600; font-size: 0.78rem; cursor: pointer;">
                                        👁️ Review
                                    </button>
                                    <button type="button" class="modernDeleteOneBtn" data-idx="${origIdx}" title="Delete this test"
                                        style="padding: 6px 10px; border-radius: 9px; border: 1px solid rgba(239, 68, 68, 0.35); background: ${isDark ? "rgba(239, 68, 68, 0.15)" : "#fef2f2"}; color: ${isDark ? "#f87171" : "#dc2626"}; font-weight: 700; font-size: 0.8rem; cursor: pointer;">
                                        🗑️
                                    </button>
                                </div>
                            </div>

                            <div id="${panelId}" style="display: none; padding: 14px 16px; background: ${panelBg}; border-top: 1px solid rgba(148, 163, 184, 0.2);">
                                ${hasQ ? item.questions.map((q, qIdx) => `
                                    <div style="padding: 12px 14px; border-radius: 10px; margin-bottom: 10px; background: ${cardBg}; border-left: 4px solid ${q.isCorrect ? "#10b981" : "#ef4444"}; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);">
                                        <div style="font-weight: 600; color: ${titleColor}; font-size: 0.88rem; margin-bottom: 6px;">
                                            ${q.isCorrect ? "✅" : "❌"} Q${qIdx + 1}. ${q.question}
                                        </div>
                                        <div style="font-size: 0.82rem; color: ${bodyTextColor}; margin-bottom: 4px;">
                                            Your Answer: <strong style="color: ${q.isCorrect ? "#10b981" : "#ef4444"};">${q.userAnswer}</strong>
                                            ${!q.isCorrect ? ` &nbsp;|&nbsp; Correct: <strong style="color: #10b981;">${q.correctAnswer}</strong>` : ""}
                                        </div>
                                        <div style="font-size: 0.79rem; color: ${expTextColor};">💡 ${q.explanation || ""}</div>
                                    </div>
                                `).join("") : `<div style="font-size: 0.82rem; color: ${subTextColor};">Older test (questions not recorded). Click 🗑️ to remove.</div>`}
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
        `;
    }

    // Auto-sync when new test is saved
    const origSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
        origSetItem(key, value);
        if (key === QUIZ_HISTORY_KEY) {
            renderModernTestHistory(true);
        }
    };

    document.addEventListener("click", function (e) {
        // 1. Hide / Show History Toggle
        if (e.target.closest("#toggleHistoryVisibilityBtn")) {
            const current = localStorage.getItem(HISTORY_COLLAPSED_KEY) === "true";
            localStorage.setItem(HISTORY_COLLAPSED_KEY, String(!current));
            renderModernTestHistory(true);
            return;
        }

        // 2. Review / Hide Questions
        const viewBtn = e.target.closest(".modernViewQBtn");
        if (viewBtn) {
            const panel = document.getElementById(viewBtn.getAttribute("data-target"));
            if (panel) {
                const show = panel.style.display === "none";
                panel.style.display = show ? "block" : "none";
                viewBtn.textContent = show ? "🔼 Close" : "👁️ Review";
            }
            return;
        }

        // 3. Delete Single Test
        const delOneBtn = e.target.closest(".modernDeleteOneBtn");
        if (delOneBtn) {
            const idx = Number(delOneBtn.getAttribute("data-idx"));
            const history = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || "[]");
            if (confirm("Delete this test from history?")) {
                history.splice(idx, 1);
                localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(history));
            }
            return;
        }

        // 4. Clear All History
        if (e.target.closest("#clearAllModernHistoryBtn")) {
            if (confirm("Delete ALL test history?")) {
                localStorage.removeItem(QUIZ_HISTORY_KEY);
                renderModernTestHistory(true);
            }
        }
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => renderModernTestHistory(true));
    } else {
        renderModernTestHistory(true);
    }
})();


// drive code
// =====================================================
// PDF STUDY DRIVE ENGINE (INDEXEDDB + IN-APP VIEWER)
// =====================================================
(function () {
    const DB_NAME = "StudyFlowPDFDrive";
    const STORE_NAME = "pdfs";
    let db = null;
    let activeBlobUrl = null;

    function initPdfDB() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = (e) => {
                const database = e.target.result;
                if (!database.objectStoreNames.contains(STORE_NAME)) {
                    database.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
                }
            };
            req.onsuccess = (e) => {
                db = e.target.result;
                resolve(db);
            };
            req.onerror = (e) => reject(e.target.error);
        });
    }

    async function getAllPdfs() {
        if (!db) await initPdfDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const req = tx.objectStore(STORE_NAME).getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
    }

    async function savePdfToDB(record) {
        if (!db) await initPdfDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const req = tx.objectStore(STORE_NAME).add(record);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function deletePdfFromDB(id) {
        if (!db) await initPdfDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const req = tx.objectStore(STORE_NAME).delete(id);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    function formatSize(bytes) {
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    async function renderPdfDrive(searchQuery = "") {
        const listEl = document.getElementById("pdfDriveList");
        const countBadge = document.getElementById("pdfStorageCountBadge");
        if (!listEl) return;

        const allPdfs = (await getAllPdfs()).reverse();
        if (countBadge) countBadge.textContent = `${allPdfs.length} PDF${allPdfs.length === 1 ? "" : "s"} Saved`;

        const q = searchQuery.trim().toLowerCase();
        const filtered = q
            ? allPdfs.filter(p => p.name.toLowerCase().includes(q) || p.subject.toLowerCase().includes(q))
            : allPdfs;

        if (filtered.length === 0) {
            listEl.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 24px; color: #64748b; font-size: 0.88rem;">${q ? "No matching PDFs found." : "No PDFs saved yet. Upload your first study note above!"}</div>`;
            return;
        }

        listEl.innerHTML = filtered.map(pdf => `
            <div style="padding: 14px 16px; border-radius: 14px; border: 1px solid #e2e8f0; background: #ffffff; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                        <span style="padding: 3px 9px; border-radius: 999px; background: #eef2ff; color: #4f46e5; font-size: 0.72rem; font-weight: 700;">${pdf.subject}</span>
                        <span style="font-size: 0.72rem; color: #94a3b8;">${formatSize(pdf.size)}</span>
                    </div>
                    <div style="font-weight: 700; color: #0f172a; font-size: 0.94rem; margin-top: 8px; word-break: break-word;">📄 ${pdf.name}</div>
                    <div style="font-size: 0.74rem; color: #64748b; margin-top: 4px;">📅 ${pdf.date}</div>
                </div>
                <div style="display: flex; gap: 6px;">
                    <button type="button" class="viewDrivePdfBtn" data-id="${pdf.id}" style="flex: 1; padding: 7px 10px; border-radius: 8px; border: none; background: #4f46e5; color: #fff; font-weight: 600; font-size: 0.78rem; cursor: pointer;">👁️ View PDF</button>
                    <button type="button" class="downloadDrivePdfBtn" data-id="${pdf.id}" title="Download" style="padding: 7px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; font-weight: 600; font-size: 0.78rem; cursor: pointer;">⬇️</button>
                    <button type="button" class="deleteDrivePdfBtn" data-id="${pdf.id}" title="Delete" style="padding: 7px 10px; border-radius: 8px; border: 1px solid rgba(239, 68, 68, 0.3); background: #fef2f2; color: #dc2626; font-weight: 600; font-size: 0.78rem; cursor: pointer;">🗑️</button>
                </div>
            </div>
        `).join("");
    }

    // Upload Button Handler
    document.addEventListener("click", async (e) => {
        if (e.target.closest("#uploadPdfDriveBtn")) {
            const nameInput = document.getElementById("pdfCustomName");
            const subjectInput = document.getElementById("pdfSubjectTag");
            const fileInput = document.getElementById("pdfFileInput");

            const file = fileInput?.files?.[0];
            if (!file) return alert("Please select a PDF file first!");
            if (file.type !== "application/pdf") return alert("Only PDF files are allowed.");

            const customName = nameInput.value.trim() || file.name.replace(/\.pdf$/i, "");
            const subject = subjectInput.value.trim().toUpperCase() || "GENERAL";

            await savePdfToDB({
                name: customName,
                subject: subject,
                size: file.size,
                date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
                blob: file
            });

            nameInput.value = "";
            subjectInput.value = "";
            fileInput.value = "";
            renderPdfDrive(document.getElementById("pdfDriveSearch")?.value || "");
            return;
        }

        // View PDF in Modal
        const viewBtn = e.target.closest(".viewDrivePdfBtn");
        if (viewBtn) {
            const id = Number(viewBtn.getAttribute("data-id"));
            const pdf = (await getAllPdfs()).find(p => p.id === id);
            if (!pdf) return;

            if (activeBlobUrl) URL.revokeObjectURL(activeBlobUrl);
            activeBlobUrl = URL.createObjectURL(pdf.blob);

            document.getElementById("pdfModalTitle").textContent = `📄 ${pdf.name} (${pdf.subject})`;
            document.getElementById("pdfModalFrame").src = activeBlobUrl;
            document.getElementById("pdfViewerModal").style.display = "flex";
            return;
        }

        // Download PDF
        const dlBtn = e.target.closest(".downloadDrivePdfBtn");
        if (dlBtn) {
            const id = Number(dlBtn.getAttribute("data-id"));
            const pdf = (await getAllPdfs()).find(p => p.id === id);
            if (!pdf) return;

            const url = URL.createObjectURL(pdf.blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${pdf.name}.pdf`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            return;
        }

        // Delete PDF
        const delBtn = e.target.closest(".deleteDrivePdfBtn");
        if (delBtn) {
            const id = Number(delBtn.getAttribute("data-id"));
            if (confirm("Delete this PDF from Study Drive?")) {
                await deletePdfFromDB(id);
                renderPdfDrive(document.getElementById("pdfDriveSearch")?.value || "");
            }
            return;
        }

        // Close Modal
        if (e.target.closest("#closePdfModalBtn")) {
            document.getElementById("pdfViewerModal").style.display = "none";
            document.getElementById("pdfModalFrame").src = "";
            if (activeBlobUrl) {
                URL.revokeObjectURL(activeBlobUrl);
                activeBlobUrl = null;
            }
        }
    });

    // Live Search Handler
    document.addEventListener("input", (e) => {
        if (e.target.id === "pdfDriveSearch") {
            renderPdfDrive(e.target.value);
        }
    });

    // Init on Load
    initPdfDB().then(() => renderPdfDrive());
})();



//new feature

// =====================================================
// MODERN UI CONTROLLER (STATS RING + FOCUS QUIZ MODE)
// =====================================================
(function () {
    let selectedChipTopic = "Data Structures";

    // 1. Sync Dashboard Stats from studyflowQuizHistory
    function syncModernDashboardStats() {
        const history = JSON.parse(localStorage.getItem("studyflowQuizHistory") || "[]");
        const count = history.length;
        const avg = count ? Math.round(history.reduce((s, x) => s + (Number(x.accuracy) || 0), 0) / count) : 0;
        const best = count ? Math.max(...history.map(x => Number(x.accuracy) || 0)) : 0;

        const ring = document.getElementById("sfAvgRing");
        const avgEl = document.getElementById("sfAvgScoreText");
        const takenEl = document.getElementById("sfTestsTakenVal");
        const bestEl = document.getElementById("sfBestScoreVal");

        if (ring) ring.style.setProperty("--pct", avg);
        if (avgEl) avgEl.textContent = `${avg}%`;
        if (takenEl) takenEl.textContent = count;
        if (bestEl) bestEl.textContent = `${best}%`;
    }

    // 2. Topic Chip & Start Test Button
    document.addEventListener("click", (e) => {
        const chip = e.target.closest(".sf-chip");
        if (chip) {
            document.querySelectorAll(".sf-chip").forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            selectedChipTopic = chip.getAttribute("data-topic") || "Data Structures";
            return;
        }

        if (e.target.closest("#heroStartSmartTestBtn")) {
            // Switch to SmartTest (aiQuiz) section and pre-fill topic
            const aiNav = document.querySelector('.nav-item[data-target="aiQuiz"]');
            if (aiNav) aiNav.click();

            const topicInput = document.getElementById("quizTopicTitleInput");
            const notesBox = document.getElementById("quizNotesTextarea");
            if (topicInput) topicInput.value = selectedChipTopic;
            if (notesBox && !notesBox.value.trim()) {
                notesBox.value = `Generate exam-level MCQs on ${selectedChipTopic} core concepts, edge cases, and problem solving.`;
            }
            return;
        }

        // Handle PDF Drive sidebar navigation
        const pdfNav = e.target.closest('.nav-item[data-target="pdfStudyDrive"]');
        if (pdfNav) {
            e.preventDefault();
            document.querySelectorAll("main section, .section").forEach(sec => sec.style.display = "none");
            const driveSec = document.getElementById("pdfStudyDrive");
            if (driveSec) driveSec.style.display = "block";
            document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
            pdfNav.classList.add("active");
        }
    });

    // 3. Upgrade Live Quiz Container into Screenshot-2 Single-Question Stepper
    const quizContainer = document.getElementById("quizQuestionsContainer");
    if (quizContainer) {
        const observer = new MutationObserver(() => {
            const cards = Array.from(quizContainer.children).filter(el => !el.classList.contains("sf-stepper-bar"));
            if (cards.length <= 1) return;

            let currentIdx = 0;
            const letters = ["A", "B", "C", "D"];

            // Style each question card & option into Screenshot-2 look
            cards.forEach((card, qIndex) => {
                card.style.display = qIndex === 0 ? "block" : "none";
                card.classList.add("sf-focus-quiz-wrap");

                const radios = card.querySelectorAll('input[type="radio"]');
                radios.forEach((radio, optIdx) => {
                    const label = radio.closest("label") || radio.parentElement;
                    if (label && !label.classList.contains("sf-opt-card")) {
                        label.classList.add("sf-opt-card");
                        radio.style.display = "none";
                        const badge = document.createElement("span");
                        badge.className = "sf-opt-badge";
                        badge.textContent = letters[optIdx] || (optIdx + 1);
                        label.prepend(badge);

                        radio.addEventListener("change", () => {
                            card.querySelectorAll(".sf-opt-card").forEach(c => c.classList.remove("selected"));
                            label.classList.add("selected");
                        });
                    }
                });
            });

            // Add Progress Bar & Skip / Next Controls
            const stepper = document.createElement("div");
            stepper.className = "sf-stepper-bar";
            stepper.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem; color:#94a3b8;">
                    <span id="sfStepCounter">Question 1 of ${cards.length}</span>
                    <span id="sfStepPct">${Math.round((1 / cards.length) * 100)}%</span>
                </div>
                <div class="sf-progress-track"><div class="sf-progress-fill" id="sfStepFill" style="width:${(1 / cards.length) * 100}%"></div></div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
                    <button type="button" id="sfPrevQBtn" style="padding:9px 16px; border-radius:10px; border:1px solid rgba(255,255,255,0.15); background:transparent; color:#94a3b8; cursor:pointer;">← Previous</button>
                    <div style="display:flex; gap:10px;">
                        <button type="button" id="sfSkipQBtn" style="padding:9px 16px; border-radius:10px; border:none; background:transparent; color:#94a3b8; cursor:pointer;">Skip question</button>
                        <button type="button" id="sfNextQBtn" style="padding:10px 20px; border-radius:10px; border:1px solid rgba(255,255,255,0.18); background:#1e253d; color:#fff; font-weight:600; cursor:pointer;">Next →</button>
                    </div>
                </div>
            `;
            quizContainer.appendChild(stepper);

            function showQuestion(idx) {
                currentIdx = Math.max(0, Math.min(cards.length - 1, idx));
                cards.forEach((c, i) => c.style.display = i === currentIdx ? "block" : "none");
                const pct = Math.round(((currentIdx + 1) / cards.length) * 100);
                document.getElementById("sfStepCounter").textContent = `Question ${currentIdx + 1} of ${cards.length}`;
                document.getElementById("sfStepPct").textContent = `${pct}%`;
                document.getElementById("sfStepFill").style.width = `${pct}%`;
                document.getElementById("sfNextQBtn").style.display = currentIdx === cards.length - 1 ? "none" : "inline-block";
            }

            stepper.querySelector("#sfPrevQBtn").onclick = () => showQuestion(currentIdx - 1);
            stepper.querySelector("#sfSkipQBtn").onclick = () => showQuestion(currentIdx + 1);
            stepper.querySelector("#sfNextQBtn").onclick = () => showQuestion(currentIdx + 1);
        });

        observer.observe(quizContainer, { childList: true });
    }

    syncModernDashboardStats();
    window.addEventListener("storage", syncModernDashboardStats);
})();




// fix
// =====================================================
// MASTER NAVIGATION, SMARTTEST & DASHBOARD CONTROLLER
// =====================================================
(function () {
    let selectedChipTopic = "Data Structures";

    // 1. Sync Dashboard Stats from studyflowQuizHistory
    function syncModernDashboardStats() {
        try {
            const history = JSON.parse(localStorage.getItem("studyflowQuizHistory") || "[]");
            const count = history.length;
            const avg = count ? Math.round(history.reduce((s, x) => s + (Number(x.accuracy) || 0), 0) / count) : 0;
            const best = count ? Math.max(...history.map(x => Number(x.accuracy) || 0)) : 0;

            const ring = document.getElementById("sfAvgRing");
            const avgEl = document.getElementById("sfAvgScoreText");
            const takenEl = document.getElementById("sfTestsTakenVal");
            const bestEl = document.getElementById("sfBestScoreVal");

            if (ring) ring.style.setProperty("--pct", avg);
            if (avgEl) avgEl.textContent = `${avg}%`;
            if (takenEl) takenEl.textContent = count;
            if (bestEl) bestEl.textContent = `${best}%`;
        } catch (err) {
            console.error("Stats sync error:", err);
        }
    }

    // 2. Universal Sidebar & Section Switcher
    function openSection(targetId) {
        // Highlight active sidebar link
        document.querySelectorAll(".sf-nav .nav-item").forEach(link => {
            link.classList.toggle("active", link.getAttribute("data-target") === targetId);
        });

        const heroCard = document.querySelector(".sf-hero-card");
        const statsRow = document.querySelector(".sf-stats-row");
        const dashboardStats = document.getElementById("dashboard");
        const dashGrid = document.querySelector(".dashboard-grid");
        const bottomGrids = document.querySelectorAll(".bottom-grid");
        const aiQuizSec = document.getElementById("aiQuiz");
        const pdfDriveSec = document.getElementById("pdfStudyDrive");
        const settingsSec = document.getElementById("settings");

        // Hide special full-page views first
        if (aiQuizSec) aiQuizSec.style.display = "none";
        if (pdfDriveSec) pdfDriveSec.style.display = "none";
        if (settingsSec) settingsSec.style.display = "none";

        if (targetId === "aiQuiz") {
            if (heroCard) heroCard.style.display = "none";
            if (statsRow) statsRow.style.display = "none";
            if (dashboardStats) dashboardStats.style.display = "none";
            if (dashGrid) dashGrid.style.display = "none";
            bottomGrids.forEach(g => g.style.display = "none");
            if (aiQuizSec) aiQuizSec.style.display = "block";
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        if (targetId === "pdfStudyDrive" || targetId === "pdfDrive") {
            if (heroCard) heroCard.style.display = "none";
            if (statsRow) statsRow.style.display = "none";
            if (dashboardStats) dashboardStats.style.display = "none";
            if (dashGrid) dashGrid.style.display = "none";
            bottomGrids.forEach(g => g.style.display = "none");
            if (pdfDriveSec) pdfDriveSec.style.display = "block";
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        if (targetId === "settings") {
            if (heroCard) heroCard.style.display = "none";
            if (statsRow) statsRow.style.display = "none";
            if (dashboardStats) dashboardStats.style.display = "none";
            if (dashGrid) dashGrid.style.display = "none";
            bottomGrids.forEach(g => g.style.display = "none");
            if (settingsSec) settingsSec.style.display = "block";
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        // For Dashboard, Subjects, Tasks, Timetable, Notes, Pomodoro, Progress
        if (heroCard) heroCard.style.display = "flex";
        if (statsRow) statsRow.style.display = "grid";
        if (dashboardStats) dashboardStats.style.display = "grid";
        if (dashGrid) dashGrid.style.display = "grid";
        bottomGrids.forEach(g => g.style.display = "grid");

        if (targetId && targetId !== "dashboard") {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
            }
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    // 3. Global Click Delegation (Works on every button!)
    document.addEventListener("click", (e) => {
        // Sidebar Navigation Links
        const navLink = e.target.closest(".sf-nav .nav-item");
        if (navLink) {
            e.preventDefault();
            e.stopImmediatePropagation();
            const target = navLink.getAttribute("data-target");
            openSection(target);
            return;
        }

        // Back to Home button inside Settings
        if (e.target.closest("#backToHomeBtn")) {
            e.preventDefault();
            openSection("dashboard");
            return;
        }

        // Topic Chips on Hero Card
        const chip = e.target.closest(".sf-chip");
        if (chip) {
            document.querySelectorAll(".sf-chip").forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            selectedChipTopic = chip.getAttribute("data-topic") || "Data Structures";
            return;
        }

        // "Start test" Button on Hero Card
        if (e.target.closest("#heroStartSmartTestBtn")) {
            e.preventDefault();
            openSection("aiQuiz");
            const topicInput = document.getElementById("quizTopicTitleInput");
            const notesBox = document.getElementById("quizNotesTextarea");
            if (topicInput) topicInput.value = selectedChipTopic;
            if (notesBox && !notesBox.value.trim()) {
                notesBox.value = `Generate exam-level MCQs on ${selectedChipTopic} core concepts, edge cases, and problem solving.`;
            }
            return;
        }
    }, true); // Capture phase ensures it never gets blocked!

    // 4. Initial Load State (Show Dashboard, Hide PDF Drive & Quiz)
    window.addEventListener("DOMContentLoaded", () => {
        syncModernDashboardStats();
        openSection("dashboard");
    });

    syncModernDashboardStats();
})();

// dark mode toggle
// =====================================================
// DAY / NIGHT MODE TOGGLE SYNC (WORKS EVERYWHERE)
// =====================================================
(function () {
    function applyThemeMode(isDay) {
        document.body.classList.toggle("sf-day-mode", isDay);
        document.body.classList.toggle("light-mode", isDay);
        document.body.classList.toggle("dark", !isDay);

        const themeBtn = document.getElementById("themeBtn");
        if (themeBtn) themeBtn.textContent = isDay ? "🌙" : "☀️";

        const settingsToggle = document.getElementById("settingsThemeCheckbox");
        if (settingsToggle) settingsToggle.checked = !isDay;

        localStorage.setItem("studyflowThemeMode", isDay ? "day" : "dark");
    }

    // Load saved theme (default: dark)
    const saved = localStorage.getItem("studyflowThemeMode");
    applyThemeMode(saved === "day");

    // Topbar Moon/Sun button click
    document.addEventListener("click", (e) => {
        if (e.target.closest("#themeBtn")) {
            e.preventDefault();
            e.stopImmediatePropagation();
            const currentlyDay = document.body.classList.contains("sf-day-mode");
            applyThemeMode(!currentlyDay);
        }
    }, true);

    // Settings Dark Mode switch
    document.addEventListener("change", (e) => {
        if (e.target.id === "settingsThemeCheckbox") {
            applyThemeMode(!e.target.checked);
        }
    }, true);
})();