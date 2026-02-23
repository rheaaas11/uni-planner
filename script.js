let courses = JSON.parse(localStorage.getItem("courses")) || [];
let scenarios = JSON.parse(localStorage.getItem("scenarios")) || [];
let userScore = 0;

/* ===== UAS ===== */
function calculateUAS() {
    let gp = parseInt(document.getElementById("gp").value) || 0;
    let h1 = parseInt(document.getElementById("h2_1").value) || 0;
    let h2 = parseInt(document.getElementById("h2_2").value) || 0;
    let h3 = parseInt(document.getElementById("h2_3").value) || 0;

    userScore = gp + h1 + h2 + h3;

    document.getElementById("result").innerText =
        "Your UAS: " + userScore + " / 70";

    let msg = "";

    if (userScore >= 65) msg = "🔥 Strong score !";
    else if (userScore >= 55) msg = "👍 Decent score — possible options.";
    else if (userScore >= 45) msg = "⚠️ Plan backups.";
    else msg = "🚨 Risky — consider safer options.";

    document.getElementById("message").innerText = msg;

    renderCourses();
}

/* ===== COURSE ===== */
function addCourse() {
    let uni = document.getElementById("uni");
    let course = document.getElementById("course");
    let rp = document.getElementById("rp");
    let grades = document.getElementById("grades");
    let link = document.getElementById("link");
    let notes = document.getElementById("notes");

    let newCourse = {
        uni: uni.value,
        course: course.value,
        rp: rp.value,
        grades: grades.value,
        link: link.value,
        notes: notes.value
    };

    courses.push(newCourse);
    localStorage.setItem("courses", JSON.stringify(courses));

    renderCourses();

    // RESET
    uni.value = "";
    course.value = "";
    rp.value = "";
    grades.value = "";
    link.value = "";
    notes.value = "";
}

function getPriority(rp) {
    if (!userScore || !rp) return 3;

    let diff = userScore - rp;

    if (diff >= 5) return 1;   // Likely
    if (diff >= -5) return 2;  // Reach
    return 3;                  // Unlikely
}

function getStatus(rp) {
    if (!userScore || !rp) return "";

    let diff = userScore - rp;

    if (diff >= 5) return "🟢 Likely";
    if (diff >= -5) return "🟡 Reach";
    return "🔴 Unlikely";
}

function renderCourses() {
    let table = document.querySelector("#courseTable tbody");
    table.innerHTML = "";

    // GROUPS
    let likely = [];
    let reach = [];
    let unlikely = [];

    courses.forEach(c => {
        let rp = parseInt(c.rp);
        let diff = userScore - rp;

        if (!userScore || !rp) {
            unlikely.push(c);
        } else if (diff >= 5) {
            likely.push(c);
        } else if (diff >= -5) {
            reach.push(c);
        } else {
            unlikely.push(c);
        }
    });

    // HELPER FUNCTION TO ADD SECTION
    function addSection(title, arr, className) {
        if (arr.length === 0) return;

        // SECTION HEADER ROW
        table.innerHTML += `
            <tr class="section-header">
                <td colspan="8">${title}</td>
            </tr>
        `;

        arr.forEach(c => {
            let realIndex = courses.indexOf(c);

            table.innerHTML += `
                <tr>
                    <td>${c.uni}</td>
                    <td>${c.course}</td>
                    <td>${c.rp}</td>
                    <td>${c.grades}</td>
                    <td><a href="${c.link}" target="_blank">View</a></td>
                    <td>${c.notes}</td>
                    <td>${getStatus(parseInt(c.rp))}</td>
                    <td>
                        <button onclick="editCourse(${realIndex})">✏️</button>
                        <button onclick="deleteCourse(${realIndex})">🗑</button>
                    </td>
                </tr>
            `;
        });
    }

    // ADD GROUPS IN ORDER
    addSection("🟢 Likely", likely);
    addSection("🟡 Reach", reach);
    addSection("🔴 Unlikely", unlikely);
}

function deleteCourse(i) {
    courses.splice(i, 1);
    localStorage.setItem("courses", JSON.stringify(courses));
    renderCourses();
}

function editCourse(i) {
    let c = courses[i];

    document.getElementById("uni").value = c.uni;
    document.getElementById("course").value = c.course;
    document.getElementById("rp").value = c.rp;
    document.getElementById("grades").value = c.grades;
    document.getElementById("link").value = c.link;
    document.getElementById("notes").value = c.notes;

    deleteCourse(i);
}

/* ===== SCENARIO ===== */
function addScenario() {
    let grades = document.getElementById("scenarioGrades");
    let plan = document.getElementById("scenarioPlan");

    scenarios.push({
        grades: grades.value,
        plan: plan.value
    });

    localStorage.setItem("scenarios", JSON.stringify(scenarios));

    renderScenarios();

    // RESET
    grades.value = "";
    plan.value = "";
}

function renderScenarios() {
    let table = document.querySelector("#scenarioTable tbody");
    table.innerHTML = "";

    scenarios.forEach((s, i) => {
        table.innerHTML += `
        <tr>
            <td><strong>${s.grades}</strong></td>
            <td>${s.plan}</td>
            <td>
                <button onclick="editScenario(${i})">✏️</button>
                <button onclick="deleteScenario(${i})">🗑</button>
            </td>
        </tr>`;
    });
}

function deleteScenario(i) {
    scenarios.splice(i, 1);
    localStorage.setItem("scenarios", JSON.stringify(scenarios));
    renderScenarios();
}

function editScenario(i) {
    let s = scenarios[i];

    document.getElementById("scenarioGrades").value = s.grades;
    document.getElementById("scenarioPlan").value = s.plan;

    deleteScenario(i);
}

/* ===== DARK MODE ===== */
let toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggle.innerText = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        toggle.innerText = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
};

// LOAD THEME
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.innerText = "☀️ Light Mode";
}

/* ===== LOAD ===== */
renderCourses();
renderScenarios();