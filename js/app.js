
/* =========================================
   ELEVATE — SHARED DATA AND STATE
========================================= */

const $ = id => document.getElementById(id);

const initialJobs = [
  {
    id: 1, title: "Software Engineer", company: "Daruk",
    location: "Calgary, AB", region: "Alberta",
    workType: "Hybrid", duration: "Full-time",
    start: "2027-01-10", end: "", deadline: "2027-02-20",
    skills: ["Python", "C++", "SQL", "Docker"],
    description: "Develop reliable software solutions and collaborate with a growing engineering team.",
    status: "Published"
  },
  {
    id: 2, title: "Frontend Developer", company: "Veno",
    location: "Remote", region: "Remote",
    workType: "Remote", duration: "Full-time",
    start: "2027-03-01", end: "", deadline: "2027-04-01",
    skills: ["JavaScript", "React", "HTML", "CSS", "TypeScript"],
    description: "Create accessible and intuitive user interfaces.",
    status: "Published"
  },
  {
    id: 3, title: "Data Analyst Intern", company: "Hundred Percent",
    location: "Calgary, AB", region: "Alberta",
    workType: "On-site", duration: "Part-time",
    start: "2027-05-01", end: "2027-08-31",
    deadline: "2027-03-15",
    skills: ["Python", "SQL", "Excel", "Tableau"],
    description: "Analyze business data, create dashboards and communicate insights.",
    status: "Published"
  },
  {
    id: 4, title: "Backend Developer", company: "LockedIn",
    location: "Remote", region: "Remote",
    workType: "Remote", duration: "Co-op",
    start: "2027-04-01", end: "2028-10-01",
    deadline: "2027-03-20",
    skills: ["Java", "Python", "Docker", "AWS", "SQL"],
    description: "Build scalable backend services and APIs.",
    status: "Published"
  },
  {
    id: 5, title: "UX Design Intern", company: "Amazon",
    location: "Vancouver, BC", region: "British Columbia",
    workType: "Hybrid", duration: "Internship",
    start: "2027-05-01", end: "2027-08-31",
    deadline: "2027-03-10",
    skills: ["Figma", "Wireframing", "User Research", "Prototyping"],
    description: "Research, prototype and test digital experiences.",
    status: "Published"
  },
  {
    id: 6, title: "Product Design Intern", company: "Veno",
    location: "Calgary, AB", region: "Alberta",
    workType: "Hybrid", duration: "Internship",
    start: "2026-09-01", end: "2026-12-15",
    deadline: "2026-08-15",
    skills: ["Figma", "User Research", "Prototyping"],
    description: "Support product discovery, user research, and prototyping for accessible digital experiences.",
    status: "Closed"
  },
  {
    id: 7, title: "QA Analyst", company: "Daruk",
    location: "Calgary, AB", region: "Alberta",
    workType: "On-site", duration: "Part-time",
    start: "2026-09-01", end: "2026-11-15",
    deadline: "2026-10-01",
    skills: ["Testing", "Quality Assurance"],
    description: "Test product releases and document quality issues for the engineering team.",
    status: "Published"
  }
];

const sampleApplicants = [
  { id: "a1", name: "Jamie Chen", program: "Computer Science",
    skills: ["Python", "C++", "SQL"], resumeSkills: ["Python", "C++"],
    courseworkSkills: ["SQL"], date: "2026-10-12",
    status: "Under Review", jobId: 1 },
  { id: "a2", name: "Taylor Brooks", program: "Software Engineering",
    skills: ["Python", "Docker", "SQL"], resumeSkills: ["Docker", "SQL"],
    courseworkSkills: ["Python"], date: "2026-10-14",
    status: "Applied", jobId: 1 },
  { id: "a3", name: "Jordan Lee", program: "Computer Science",
    skills: ["Python", "Excel"], resumeSkills: ["Excel"],
    courseworkSkills: ["Python"], date: "2026-10-16",
    status: "Interview", jobId: 3 },
  { id: "a4", name: "Morgan Patel", program: "Business Analytics",
    skills: ["SQL", "Excel", "Tableau"], personalSkills: ["Excel"],
    resumeSkills: ["SQL", "Tableau"], date: "2026-10-18",
    status: "Applied", jobId: 3 },
  { id: "a5", name: "Casey Rivera", program: "Interaction Design",
    skills: ["Figma", "Prototyping"], resumeSkills: ["Figma", "Prototyping"],
    date: "2026-10-19", status: "Applied", jobId: 5 },
  { id: "a6", name: "Avery Singh", program: "Software Engineering",
    skills: ["JavaScript", "React", "HTML"], resumeSkills: ["JavaScript", "React"],
    courseworkSkills: ["HTML"], date: "2026-10-20",
    status: "Under Review", jobId: 2 },
  { id: "a7", name: "Riley Morgan", program: "Computer Science",
    skills: ["TypeScript", "CSS", "JavaScript"], personalSkills: ["TypeScript"],
    resumeSkills: ["CSS"], courseworkSkills: ["JavaScript"], date: "2026-10-21",
    status: "Applied", jobId: 2 }
];

const defaultState = {
  jobs: initialJobs,
  profile: {
    name: "Jane Doe",
    preferredName: "",
    phone: "(403) 555-0123",
    location: "Calgary, AB",
    major: "Computer Science",
    skills: ["Python", "JavaScript", "HTML", "SQL"],
    resumeSkills: [],
    completedCourses: ["CPSC 217", "CPSC 471", "CPSC 481"]
  },
  applications: [
    { id: "student-3", jobId: 3, applicantId: "student",
      date: "2026-10-15", status: "Applied" },
    { id: "student-6", jobId: 6, applicantId: "student",
      date: "2026-08-10", status: "Under Review" },
    { id: "student-7", jobId: 7, applicantId: "student",
      date: "2026-09-20", status: "Under Review" }
  ],
  applicants: sampleApplicants,
  nextJobId: 8
};

function loadState() {
  // Keep the prototype session-only: every page load starts with fresh demo data.
  return structuredClone(defaultState);
}

const state = loadState();
if (!Array.isArray(state.profile.completedCourses)) state.profile.completedCourses = ["CPSC 217", "CPSC 471", "CPSC 481"];
if (!Array.isArray(state.profile.resumeSkills)) state.profile.resumeSkills = [];
if (typeof state.profile.preferredName !== "string") state.profile.preferredName = "";

let role = null;
let studentPage = "jobs";
let employerPage = "dashboard";
let selectedJobId = 1;
let selectedEmployerJobId = 1;
let selectedApplicantId = null;
let search = "";
let sort = "default";
let filters = { durations: [], regions: [], workTypes: [] };
let employerDraft = null;
let employerPreview = null;
let editingJobId = null;

function save() {
  // State is intentionally kept in memory and resets when the page is loaded again.
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);
}

function dateText(value) {
  if (!value) return "Not specified";
  return new Date(value + "T12:00:00").toLocaleDateString(
    "en-US", { month: "short", day: "numeric", year: "numeric" }
  );
}

function deadlineText(value) {
  if (!value) return "No deadline";
  const days = Math.ceil((new Date(value + "T23:59:59") - new Date()) / 86400000);
  if (days < 0) return "Deadline passed";
  if (days === 0) return "Deadline today";
  return `${days} day${days === 1 ? "" : "s"} remaining`;
}

function deadlinePassed(value) {
  return Boolean(value) && new Date(value + "T23:59:59") < new Date();
}

function getJob(id) {
  return state.jobs.find(job => job.id === Number(id));
}

function studentApplication(jobId) {
  return state.applications.find(app =>
    app.applicantId === "student" && app.jobId === jobId
  );
}

function getApplicants(jobId) {
  const demo = state.applicants.filter(a => a.jobId === jobId);
  const student = state.applications
    .filter(a => a.jobId === jobId && a.applicantId === "student")
    .map(a => ({
      ...a, name: displayName(),
      program: state.profile.major,
      skills: combinedSkills(),
      personalSkills: state.profile.skills || [],
      courseworkSkills: courseSkills(),
      resumeSkills: state.profile.resumeSkills || []
    }));
  return [...demo, ...student];
}

function normalize(s) { return s.trim().toLowerCase(); }

function displayName() {
  return state.profile.preferredName?.trim() || state.profile.name;
}

function formatPhoneNumber(value) {
  const digits = String(value ?? "").replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function match(job) {
  const skills = new Set(combinedSkills().map(normalize));
  const required = [...new Map(
    job.skills.map(s => [normalize(s), s])
  ).values()];
  const matched = required.filter(s => skills.has(normalize(s)));
  return {
    percent: required.length
      ? Math.round(matched.length / required.length * 100)
      : null,
    matched,
    missing: required.filter(s => !skills.has(normalize(s))),
    total: required.length
  };
}

function ring(percent, large = false) {
  const color = percent === null ? "#9ca3af"
    : percent >= 75 ? "#16a34a"
    : percent >= 50 ? "#eab308" : "#ef4444";
  return `<div class="ring ${large ? "large" : ""}"
    style="--percent:${percent ?? 0}%;--ring-color:${color}"
    role="img" aria-label="Skill Match ${percent ?? "not available"} percent">
    <strong>${percent === null ? "N/A" : percent + "%"}</strong>
  </div>`;
}

function statusPill(status) {
  return `<span class="pill ${esc(status.toLowerCase().replaceAll(" ", "-"))}">
    ${esc(status)}</span>`;
}

let toastTimeout;
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.add("hidden"), 2800);
}

/* =========================================
   ROLE SELECTION AND NAVIGATION
========================================= */

function chooseRole(nextRole) {
  role = nextRole;
  $("welcome").classList.add("hidden");
  $("student").classList.toggle("hidden", role !== "student");
  $("employer").classList.toggle("hidden", role !== "employer");
  if (role === "student") showStudentPage("jobs");
  else showEmployerPage("dashboard");
}

function goHome() {
  closeModal();
  role = null;
  $("welcome").classList.remove("hidden");
  $("student").classList.add("hidden");
  $("employer").classList.add("hidden");
}

function showStudentPage(page) {
  studentPage = page;
  $("student-jobs").classList.toggle("hidden", page !== "jobs");
  $("student-applications").classList.toggle("hidden", page !== "applications");
  document.querySelectorAll(".student-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.studentPage === page);
  });
  if (page === "jobs") renderJobs();
  else renderStudentApplications();
}

function showEmployerPage(page) {
  employerPage = page;
  const titles = {
    dashboard: "Dashboard", create: "Create Job Posting",
    applications: "Applications List", manage: "Manage Job Postings",
    applicants: "Applications for Job", preview: "Preview Job Posting",
    review: "Review Applicant Package"
  };
  $("employerTitle").textContent = titles[page] || "Employer";
  const activePage = ["applicants", "review"].includes(page)
    ? "applications"
    : page === "preview"
      ? (employerPreview?.editId ? "manage" : "create")
      : page === "create" && editingJobId
        ? "manage"
        : page;
  document.querySelectorAll(".employer-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.employerPage === activePage);
  });
  if (page === "dashboard") renderEmployerDashboard();
  if (page === "create") renderCreate();
  if (page === "applications") renderEmployerApplications();
  if (page === "manage") renderManage();
  if (page === "preview") renderPreview();
  if (page === "applicants") renderApplicants();
  if (page === "review") renderReview();
}

/* =========================================
   STUDENT JOB BOARD
========================================= */

function visibleJobs() {
  const q = search.toLowerCase();
  let result = state.jobs.filter(job => {
    if (job.status !== "Published") return false;
    if (deadlinePassed(job.deadline) && !studentApplication(job.id)) return false;
    const text = [
      job.title, job.company, job.location,
      job.description, ...job.skills
    ].join(" ").toLowerCase();
    return text.includes(q)
      && (!filters.durations.length ||
        filters.durations.includes(job.duration))
      && (!filters.regions.length ||
        filters.regions.includes(job.region))
      && (!filters.workTypes.length ||
        filters.workTypes.includes(job.workType));
  });
  if (sort === "high") {
    result.sort((a, b) => (match(b).percent ?? -1) - (match(a).percent ?? -1));
  } else if (sort === "low") {
    result.sort((a, b) => (match(a).percent ?? -1) - (match(b).percent ?? -1));
  } else if (sort === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }
  return result;
}

function renderJobs() {
  const jobs = visibleJobs();
  $("resultCount").textContent = `${jobs.length} of ${
    state.jobs.filter(j => j.status === "Published"
      && (!deadlinePassed(j.deadline) || studentApplication(j.id))).length
  } results`;

  const currentSelectedJob = getJob(selectedJobId);
  const keepSelectedUnavailableJob = currentSelectedJob
    && studentApplication(currentSelectedJob.id)
    && (currentSelectedJob.status !== "Published" || deadlinePassed(currentSelectedJob.deadline));
  if (!jobs.some(j => j.id === selectedJobId) && !keepSelectedUnavailableJob) {
    selectedJobId = jobs[0]?.id ?? null;
  }

  const hasSearchCriteria = Boolean(search.trim()) ||
    Object.values(filters).some(values => values.length);
  const emptyJobsMessage = hasSearchCriteria
    ? `<div class="empty"><h3>No jobs match your search</h3>
        <p>Try changing your search or removing some filters.</p>
        <button class="btn secondary" data-clear-search>Clear search and filters</button></div>`
    : `<div class="empty"><h3>No published jobs</h3>
        <p>Check back later for new opportunities.</p></div>`;

  $("jobList").innerHTML = jobs.length ? jobs.map(job => {
    const applied = studentApplication(job.id);
    return `<div class="job-card
      ${job.id === selectedJobId ? "selected" : ""}
      ${applied ? "is-applied" : ""}"
      data-select-job="${job.id}" role="button" tabindex="0">
      <div>
        <h3>${esc(job.title)}</h3>
        <p class="muted">${esc(job.company)}</p>
        <div class="job-meta">
          ${esc(job.location)} · ${esc(job.workType)}<br>
          ${applied ? "✓ Applied" : "Deadline: " + dateText(job.deadline)}
        </div>
      </div>
      <div>
        ${ring(match(job).percent)}
        <div class="ring-caption">Skill Match</div>
      </div>
    </div>`;
  }).join("") : emptyJobsMessage;

  const job = getJob(selectedJobId);
  const selectedAppliedClosedJob = job && job.status !== "Published" && studentApplication(job.id);
  if (!job || (!jobs.some(j => j.id === job.id) && !selectedAppliedClosedJob)) {
    $("jobDetail").innerHTML = `<div class="empty">Select a job.</div>`;
    return;
  }

  const m = match(job);
  const applied = studentApplication(job.id);
  const closedForApplications = deadlinePassed(job.deadline);
  $("jobDetail").innerHTML = `
    <div class="detail-head">
      <div><h1>${esc(job.title)}</h1><p class="muted">${esc(job.company)}</p></div>
    </div>
    <div class="row muted small" style="margin:20px 0">
      <span>${esc(job.duration)}</span>
      <span>${esc(job.location)}</span>
      <span>${esc(job.workType)}</span>
      ${job.status !== "Published" ? `<span>${esc(job.status)} posting</span>` : ""}
      <span>Deadline: ${dateText(job.deadline)}</span>
      <span>${deadlineText(job.deadline)}</span>
    </div>
    <div class="detail-section match-summary">
      <div>${ring(m.percent, true)}
        <div class="ring-caption"><strong>Skill Match</strong></div>
      </div>
      <div>
        <h3>Missing Skills</h3>
        <p class="muted small">${m.missing.length} of ${m.total}
          required skills are not identified in your profile or coursework.</p>
        <div class="skill-tags">
          ${m.missing.map(s => `<span class="skill-tag">${esc(s)}</span>`).join("")}
          ${!m.missing.length ? `<span class="muted">All skills matched!</span>` : ""}
        </div>
      </div>
    </div>
    <button class="btn outline roadmap-button" data-roadmap="${job.id}">View Skill Roadmap</button>
    <div class="detail-section">
      <h2>Job Description</h2><p>${esc(job.description)}</p>
    </div>
    <div class="detail-section">
      <h2>Job Requirements</h2>
      <div class="skill-tags">
        ${job.skills.map(s => `<span class="skill-tag
          ${m.matched.includes(s) ? "matched" : ""}">${esc(s)}</span>`).join("")}
      </div>
      <div class="form-actions">
        <button class="btn ${applied || closedForApplications ? "applied-btn" : "primary"}"
          id="applyJob" ${applied || closedForApplications ? "disabled" : ""}>
          ${applied ? "✓ Applied" : closedForApplications ? "Deadline passed" : "Apply to this job"}
        </button>
      </div>
    </div>`;

  $("applyJob")?.addEventListener("click", () => {
    if (studentApplication(job.id)) return;
    openModal(`<div class="modal-header"><h1 id="modalTitle">Review application</h1>
      <p class="muted">Confirm these details before submitting.</p></div>
      <div class="card"><h2>${esc(job.title)}</h2><p class="muted">${esc(job.company)} · ${esc(job.location)}</p>
      <p><strong>Applicant:</strong> ${esc(displayName())}</p>
      <p><strong>Program:</strong> ${esc(state.profile.major)}</p></div>
      <div class="modal-actions"><button class="btn secondary" data-close>Cancel</button>
      <button class="btn primary" id="confirmApply">Submit Application</button></div>`);
    $("confirmApply").addEventListener("click", () => {
      state.applications.push({ id: "student-" + job.id, jobId: job.id, applicantId: "student",
        date: new Date().toISOString().slice(0, 10), status: "Applied",
        jobSnapshot: {
          title: job.title, company: job.company, location: job.location,
          duration: job.duration, workType: job.workType, start: job.start,
          end: job.end, deadline: job.deadline, skills: [...job.skills],
          description: job.description
        }
      });
      save(); closeModal(); renderJobs(); toast("Application submitted successfully.");
    });
  });
}

function renderStudentApplications() {
  const filter = $("studentStatus").value;
  const apps = state.applications.filter(a =>
    a.applicantId === "student" &&
    (filter === "all" || a.status === filter)
  );
  $("studentApplicationList").innerHTML = apps.length
    ? apps.map(app => {
      const job = getJob(app.jobId);
      if (!job) {
        const snapshot = app.jobSnapshot;
        if (!snapshot) return `<div class="card empty"><h3>Job no longer available</h3>
          <p>This posting was removed, but your application record remains.</p></div>`;
        return `<div class="card application-card">
          <div>
            <h3>${esc(snapshot.title)} <span class="muted small">(Posting unavailable)</span></h3>
            <p class="muted">${esc(snapshot.company)} · ${esc(snapshot.location)}</p>
            <p class="muted small">Applied ${dateText(app.date)}</p>
            <details class="archived-job-details">
              <summary>View saved job description</summary>
              <p>${esc(snapshot.description)}</p>
              <div class="skill-tags">${(snapshot.skills || []).map(skill =>
                `<span class="skill-tag">${esc(skill)}</span>`).join("")}</div>
            </details>
          </div>
          <div class="row">${statusPill(app.status)}</div>
        </div>`;
      }
      return `<div class="card application-card">
        <div>
          <h3>${esc(job.title)}</h3>
          <p class="muted">${esc(job.company)} · ${esc(job.location)}</p>
          <p class="muted small">Applied ${dateText(app.date)}</p>
          <details class="application-job-details">
            <summary>View job details</summary>
            <div class="row muted small application-job-meta">
              <span>${esc(job.duration)}</span>
              <span>${esc(job.workType)}</span>
              ${job.status !== "Published" ? `<span>${esc(job.status)} posting</span>` : ""}
              <span>Deadline: ${dateText(job.deadline)}</span>
              <span>${deadlineText(job.deadline)}</span>
            </div>
            <p>${esc(job.description)}</p>
            <h4>Required skills</h4>
            <div class="skill-tags">
              ${(job.skills || []).map(skill => `<span class="skill-tag">${esc(skill)}</span>`).join("")}
            </div>
          </details>
        </div>
        <div class="row">${statusPill(app.status)}</div>
      </div>`;
    }).join("")
    : `<div class="card empty">No applications found.</div>`;
}

/* =========================================
   ACTIVE FILTER CHIPS
========================================= */

function renderFilterChips() {
  const container = $("filterChips");
  container.replaceChildren();
  for (const [key, values] of Object.entries(filters)) {
    values.forEach(value => {
      const chip = document.createElement("span");
      chip.className = "filter-chip";
      chip.append(document.createTextNode(value));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Remove ${value} filter`);
      remove.addEventListener("click", () => {
        filters[key] = filters[key].filter(v => v !== value);
        renderFilterChips();
        renderJobs();
      });
      chip.append(remove);
      container.append(chip);
    });
  }
}


/* =========================================
   SHARED MODAL
========================================= */

let previousFocus = null;

function openModal(html) {
  previousFocus = document.activeElement;
  $("modalBody").innerHTML = html;
  $("modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  $("modalClose").focus();
}

function closeModal() {
  $("modal").classList.add("hidden");
  $("modalBody").innerHTML = "";
  document.body.style.overflow = "";
  previousFocus?.focus();
}

/* =========================================
   STUDENT PROFILE OVERLAY
========================================= */

function openProfile() {
  const p = state.profile;
  openModal(`
    <div class="modal-header">
      <h1 id="modalTitle">Student Profile</h1>
      <p class="muted">Keep your information and skills up to date.</p>
    </div>
    <form id="profileForm" class="profile-form">
      <div class="upload-box">
        <h3>Resume</h3>
          <input type="file" name="resume" accept=".pdf,.doc,.docx">
          <p class="small muted">Optional · PDF, DOC, or DOCX · maximum 10 MB.</p>
      </div>
      <div class="profile-grid">
        <div>
          <h3>General</h3>
          <label class="field">University name
            <input name="name" readonly value="${esc(p.name)}">
            <span class="muted small">Provided by your university record.</span>
          </label>
          <label class="field">Preferred name
            <input name="preferredName" maxlength="60" value="${esc(p.preferredName || "")}"
              placeholder="Enter a preferred name">
            <span class="muted small">Optional</span>
          </label>
          <label class="field">Phone
            <input name="phone" type="tel" required inputmode="numeric"
              pattern="\\([0-9]{3}\\) [0-9]{3}-[0-9]{4}" maxlength="14"
              placeholder="e.g. (403) 555-0123" value="${esc(p.phone)}">
            
          </label>
          <label class="field">Preferred location
            <input name="location" value="${esc(p.location)}" placeholder="Calgary, AB">
          </label>
          <label class="field">Major
            <input name="major" readonly value="${esc(p.major)}">
            <span class="muted small">Provided by your university record.</span>
          </label>
        </div>
        <div>
          <h3>Skills you add</h3>
          <label class="field">Skills you want employers to see
            <textarea name="skills" rows="5" placeholder="Python, SQL, teamwork">${esc(p.skills.join(", "))}</textarea>
            <span class="muted small">Separate skills with commas. These are your own claims.</span>
          </label>
        </div>
        <div>
          <h3>Additional Info</h3>
          <label class="field">Transcript
            <input type="file" name="transcript" accept=".pdf,.doc,.docx">
            <span class="muted small">Optional · PDF, DOC, or DOCX · maximum 10 MB.</span>
          </label>
          <p id="profileFileError" class="form-error hidden" role="alert"></p>
          <p class="muted small">Cover letters are added to individual applications.</p>
        </div>
      </div>
      <section class="academic-section">
        <h3>Completed University Courses <small class="muted">(Read-only records)</small></h3>
        <p class="muted small">Courses are supplied by university records.</p>
        <div class="academic-courses">${completedCourses().map(c => `<div class="academic-course"><strong>${esc(c.code)}</strong> ${esc(c.title)} <span aria-label="Read only">🔒</span></div>`).join("")}</div>
        <h3>Coursework exposure</h3>
        <div class="skill-tags">${courseSkills().map(s => `<span class="skill-tag matched">${esc(s)}</span>`).join("")}</div>
        <p class="muted small">Coursework helps explain where a skill was encountered; it is not proof of professional proficiency.</p>
      </section>
      <div class="modal-actions">
        <button type="button" class="btn secondary" data-close>Cancel</button>
        <button type="submit" class="btn primary">Save Profile</button>
      </div>
    </form>
  `);

  const phoneInput = $("profileForm").elements.phone;
  phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhoneNumber(phoneInput.value);
  });

  $("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const form = new FormData(e.currentTarget);
    const allowedExtensions = [".pdf", ".doc", ".docx"];
    const fileError = $("profileFileError");
    const invalidFile = ["resume", "transcript"].map(name => form.get(name))
      .find(file => file?.name &&
        (!allowedExtensions.some(ext => file.name.toLowerCase().endsWith(ext)) ||
          file.size > 10 * 1024 * 1024));
    if (invalidFile) {
      fileError.textContent = `${invalidFile.name} must be a PDF, DOC, or DOCX file no larger than 10 MB.`;
      fileError.classList.remove("hidden");
      return;
    }
    fileError.classList.add("hidden");
    const skills = [...new Map(
      String(form.get("skills")).split(",")
        .map(s => s.trim()).filter(Boolean)
        .map(s => [normalize(s), s])
    ).values()];

    Object.assign(state.profile, {
      name: String(form.get("name")).trim(),
      preferredName: String(form.get("preferredName") || "").trim(),
      phone: String(form.get("phone")).trim(),
      location: String(form.get("location")).trim(),
      major: String(form.get("major")).trim(),
      skills
    });
    save();
    closeModal();
    renderJobs();
    toast("Profile updated.");
  });
}

/* =========================================
   COMPACT FILTERS OVERLAY
========================================= */

function openFilters() {
  const options = {
    durations: [...new Set(state.jobs.map(j => j.duration))],
    regions: [...new Set(state.jobs.map(j => j.region))],
    workTypes: ["On-site", "Hybrid", "Remote"]
  };
  const labels = {
    durations: "Job Type",
    regions: "Location",
    workTypes: "Work Arrangement"
  };

  const groups = Object.entries(options).map(([key, values]) => `
    <div class="filter-group">
      <h3>${labels[key]}</h3>
      ${values.map(v => `
        <label>
          <input type="checkbox" name="${key}" value="${esc(v)}"
            ${filters[key].includes(v) ? "checked" : ""}>
          ${esc(v)}
        </label>
      `).join("")}
    </div>
  `).join("");

  openModal(`
    <div class="modal-header">
      <h1 id="modalTitle">Filters</h1>
      <p class="muted">Find jobs that match your preferences.</p>
    </div>
    <form id="filtersForm">
      <div class="filter-grid">${groups}</div>
      <div class="modal-actions">
        <button type="button" id="clearFilters" class="btn secondary">
          Clear All
        </button>
        <button type="submit" class="btn primary">
          Apply Filters
        </button>
      </div>
    </form>
  `);

  $("clearFilters").addEventListener("click", () => {
    filters = { durations: [], regions: [], workTypes: [] };
    closeModal();
    renderFilterChips();
    renderJobs();
  });

  $("filtersForm").addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    filters = {
      durations: data.getAll("durations"),
      regions: data.getAll("regions"),
      workTypes: data.getAll("workTypes")
    };
    closeModal();
    renderFilterChips();
    renderJobs();
  });
}


/* =========================================
   EMPLOYER DASHBOARD
========================================= */

const EMPLOYER = "Veno";

function employerJobs() {
  return state.jobs.filter(job => job.company === EMPLOYER);
}

function renderEmployerDashboard() {
  const jobs = employerJobs();
  const published = jobs.filter(j => j.status === "Published").length;
  const applicants = jobs.reduce(
    (sum, job) => sum + getApplicants(job.id).length, 0
  );
  const shortlisted = jobs.reduce(
    (sum, job) => sum + getApplicants(job.id)
      .filter(a => a.status === "Interview").length, 0
  );

  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>Employer Dashboard</h1>
        <p class="muted">Welcome back, ${EMPLOYER}.</p>
      </div>
      <button class="btn primary" data-go-employer="create">
        + Create Posting
      </button>
    </div>
    <div class="stats-grid">
      <div class="card"><p class="muted">Active Postings</p>
        <div class="stat-value">${published}</div></div>
      <div class="card"><p class="muted">Total Applicants</p>
        <div class="stat-value">${applicants}</div></div>
      <div class="card"><p class="muted">Interview Candidates</p>
        <div class="stat-value">${shortlisted}</div></div>
    </div>
    <h2 style="margin-top:32px">Recent Job Postings</h2>
    <div class="stack">
      ${jobs.slice(0, 4).map(job => `
        <div class="card row between">
          <div><h3>${esc(job.title)}</h3>
            <p class="muted">${getApplicants(job.id).length} applicants ·
              ${esc(job.status)}</p></div>
          <button class="btn outline" data-open-applicants="${job.id}">
            View Applicants
          </button>
        </div>
      `).join("")}
    </div>`;
}

/* =========================================
   CREATE JOB POSTING
========================================= */

function renderCreate(editId = null, draftOverride = null) {
  const existing = editId ? getJob(editId) : null;
  const j = draftOverride || existing || employerDraft || {
    title: "", duration: "Full-time", location: "",
    region: "Alberta", workType: "Hybrid",
    start: "", end: "", skills: [], description: "",
    deadline: ""
  };

  $("employerTitle").textContent = existing ? "Edit Job Posting" : "Create Job Posting";

  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>${existing ? "Edit Job Posting" : "Create Job Posting"}</h1>
        <p class="muted">Complete the fields below to publish a job.</p>
      </div>
      <button class="btn outline" data-go-employer="manage">Cancel</button>
    </div>
    <form id="createForm" class="card">
      <div class="form-progress" aria-live="polite">
        <div class="row between"><strong>Posting progress</strong><span id="formProgressLabel" class="muted small">0% complete</span></div>
        <div class="form-progress-track"><div id="formProgressBar" class="form-progress-bar"></div></div>
      </div>
      <div class="form-grid">
        <label class="field full">Job Title *
          <input name="title" required value="${esc(j.title)}"
            placeholder="e.g. Software Engineer">
        </label>
        <label class="field">Job Type *
          <select name="duration">
            ${["Full-time","Part-time","Internship","Co-op"]
              .map(v => `<option ${j.duration === v ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </label>
        <label class="field">Work Arrangement
          <select name="workType">
            ${["On-site","Hybrid","Remote"]
              .map(v => `<option ${j.workType === v ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </label>
        <label class="field">Location *
          <input name="location" required value="${esc(j.location)}"
            placeholder="e.g. Calgary, AB">
        </label>
        <label class="field">Region
          <select name="region">
            ${["Alberta","British Columbia","Ontario","Remote","Other"]
              .map(v => `<option ${j.region === v ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </label>
        <label class="field">Start Date *
          <input type="date" name="start" required value="${esc(j.start)}">
        </label>
        <label class="field">End Date
          <input type="date" name="end" value="${esc(j.end)}">
        </label>
        <label class="field full">Required Skills *
          <input name="skills" required value="${esc(j.skills.join(", "))}"
            placeholder="Python, SQL, Docker">
          <span class="muted small">Separate skills with commas.</span>
        </label>
        <label class="field full">Job Description
          <textarea required name="description" rows="6"
            placeholder="Describe the role and responsibilities...">${esc(j.description)}</textarea>
        </label>
        <label class="field">Application Deadline *
          <input type="date" name="deadline" required
            value="${esc(j.deadline)}">
        </label>
      </div>
      <div class="form-actions">
        <button type="button" id="previewPosting" class="btn outline">Preview Posting</button>
        <button type="button" id="saveDraft" class="btn secondary">Save Draft</button>
        <button type="submit" class="btn primary">${existing ? "Update Posting" : "Post Job"}</button>
      </div>
      <p id="createFormError" class="form-error hidden" role="alert" aria-live="polite"></p>
    </form>
  `;

  function readForm() {
    const f = new FormData($("createForm"));
    return {
      title: String(f.get("title")).trim(),
      duration: String(f.get("duration")),
      workType: String(f.get("workType")),
      location: String(f.get("location")).trim(),
      region: String(f.get("region")),
      start: String(f.get("start")),
      end: String(f.get("end")),
      deadline: String(f.get("deadline")),
      skills: [...new Map(
        String(f.get("skills")).split(",").map(s => s.trim())
          .filter(Boolean).map(s => [normalize(s), s])
      ).values()],
      description: String(f.get("description")).trim(),
      company: EMPLOYER
    };
  }

  function setFormError(message = "") {
    const error = $("createFormError");
    error.textContent = message;
    error.classList.toggle("hidden", !message);
  }

  function validatePosting(data, status) {
    setFormError();

    if (status === "Published" && !$("createForm").reportValidity()) {
      setFormError("Complete all required fields before publishing this job.");
      return false;
    }

    if (status === "Published" && !data.skills.length) {
      setFormError("Add at least one required skill before publishing this job.");
      return false;
    }

    if (data.start && data.end && data.end < data.start) {
      setFormError("The end date must be on or after the start date.");
      return false;
    }

    if (data.start && data.deadline && data.deadline < data.start) {
      setFormError("The application deadline must be on or after the start date.");
      return false;
    }

    if (status === "Published" && data.deadline && data.deadline < new Date().toISOString().slice(0, 10)) {
      setFormError("The application deadline must be today or a future date.");
      return false;
    }

    return true;
  }

  function savePosting(status) {
    const data = readForm();
    if (!validatePosting(data, status)) return;

    function persistPosting() {
      if (existing) {
        Object.assign(existing, data, { status });
      } else {
        state.jobs.push({
          ...data, id: state.nextJobId++, status
        });
      }
      employerDraft = null;
      editingJobId = null;
      save();
      toast(status === "Draft" ? "Draft saved." : "Job published.");
      showEmployerPage("manage");
    }

    if (status === "Published") {
      employerPreview = { data, editId: existing?.id ?? null };
      showEmployerPage("preview");
      return;
    }

    persistPosting();
  }

  function updateProgress() {
    const form = $("createForm");
    const required = [...form.querySelectorAll("[required]")];
    const complete = required.filter(field => field.value.trim()).length;
    const percent = required.length ? Math.round(complete / required.length * 100) : 0;
    $("formProgressBar").style.width = `${percent}%`;
    $("formProgressLabel").textContent = `${percent}% complete`;
  }

  $("previewPosting").addEventListener("click", () => {
    const data = readForm();
    if (!validatePosting(data, "Published")) return;
    employerPreview = { data, editId: existing?.id ?? null };
    showEmployerPage("preview");
  });
  $("saveDraft").addEventListener("click", () => savePosting("Draft"));
  $("createForm").addEventListener("submit", e => {
    e.preventDefault();
    savePosting("Published");
  });

  $("createForm").addEventListener("input", updateProgress);
  updateProgress();
}

function renderPreview() {
  if (!employerPreview) return showEmployerPage("create");
  const { data, editId } = employerPreview;
  const existing = editId ? getJob(editId) : null;
  const actionLabel = existing ? "Save Updated Posting" : "Publish Job";

  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>Preview Job Posting</h1>
        <p class="muted">Review how this posting will appear before it is published.</p>
      </div>
      <button class="btn outline" data-return-create="${editId ?? ""}">Back to Editing</button>
    </div>
    <article class="card posting-preview">
      <div class="row between">
        <div>
          <p class="muted small">${esc(data.company)}</p>
          <h2>${esc(data.title)}</h2>
          <p class="muted">${esc(data.location)} · ${esc(data.region)} · ${esc(data.workType)} · ${esc(data.duration)}</p>
        </div>
        ${statusPill(existing?.status || "Preview")}
      </div>
      <div class="row muted small" style="margin:20px 0">
        <span>Starts ${dateText(data.start)}</span>
        ${data.end ? `<span>Ends ${dateText(data.end)}</span>` : ""}
        <span>Apply by ${dateText(data.deadline)}</span>
      </div>
      <div class="detail-section">
        <h3>Required Skills</h3>
        <div class="skill-tags">${data.skills.map(skill => `<span class="skill-tag">${esc(skill)}</span>`).join("")}</div>
      </div>
      <div class="detail-section">
        <h3>Job Description</h3>
        <p>${esc(data.description)}</p>
      </div>
    </article>
    <div class="form-actions">
      <button class="btn secondary" data-return-create="${editId ?? ""}">Keep Editing</button>
      <button class="btn primary" data-confirm-preview>${actionLabel}</button>
    </div>`;
}

function publishPreview() {
  if (!employerPreview) return;
  const { data, editId } = employerPreview;
  const existing = editId ? getJob(editId) : null;
  if (existing) {
    Object.assign(existing, data, { status: "Published" });
  } else {
    state.jobs.push({ ...data, id: state.nextJobId++, status: "Published" });
  }
  employerPreview = null;
  editingJobId = null;
  save();
  showEmployerPage("manage");
  toast(existing ? "Posting updated." : "Job published.");
}

/* =========================================
   MANAGE JOB POSTINGS
========================================= */

function renderManage() {
  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>Manage Job Postings</h1>
        <p class="muted">Maintain posting content, publishing status, and deadlines.</p>
      </div>
      <button class="btn primary" data-go-employer="create">
        + Create Job
      </button>
    </div>
    <div class="stack">
      ${employerJobs().map(job => `
        <div class="card">
          <div class="row between">
            <div>
              <h3>${esc(job.title)}</h3>
              <p class="muted">${esc(job.location)} ·
                ${esc(job.duration)} · Deadline ${dateText(job.deadline)} · ${deadlineText(job.deadline)}</p>
            </div>
            ${statusPill(job.status)}
          </div>
          <div class="row" style="margin-top:16px">
            <button class="btn outline" data-edit-job="${job.id}">Edit</button>
            <button class="btn secondary" data-toggle-job="${job.id}">
              ${job.status === "Published" ? "Close Posting" : "Publish"}
            </button>
          </div>
        </div>
      `).join("")}
    </div>`;
}


/* =========================================
   EMPLOYER APPLICATIONS LIST
========================================= */

function renderEmployerApplications() {
  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>Applications List</h1>
        <p class="muted">Review applicants across your job postings.</p>
      </div>
    </div>
    <div class="stack">
      ${employerJobs().map(job => `
        <div class="card">
          <div class="row between">
            <div>
              <h2>${esc(job.title)}</h2>
              <p class="muted">Applicants: ${getApplicants(job.id).length}</p>
              <p class="muted small">Deadline: ${dateText(job.deadline)} · ${deadlineText(job.deadline)}</p>
            </div>
            ${statusPill(job.status)}
          </div>
          <button class="btn outline" data-open-applicants="${job.id}">
            View List
          </button>
        </div>
      `).join("")}
    </div>`;
}

/* =========================================
   APPLICANTS TABLE
========================================= */

function renderApplicants() {
  const job = getJob(selectedEmployerJobId);
  if (!job) return showEmployerPage("applications");

  const applicants = getApplicants(job.id);
  const programs = [...new Set(applicants.map(a => a.program))];

  $("employerTitle").textContent = `Applications for ${job.title}`;
  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>Applications for ${esc(job.title)}</h1>
        <p class="muted">${applicants.length} applicants</p>
      </div>
      <button class="btn outline" data-go-employer="applications">Back</button>
    </div>
    <div class="card row" style="margin-bottom:18px">
      <label>Program
        <select id="programFilter">
          <option value="all">All Programs</option>
          ${programs.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join("")}
        </select>
      </label>
      <label>Sort By
        <select id="applicantSort">
          <option value="new">Newest First</option>
          <option value="old">Oldest First</option>
          <option value="name">Name A–Z</option>
        </select>
      </label>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Program</th><th>Package</th>
            <th>Date</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody id="applicantRows"></tbody>
      </table>
    </div>`;

  function updateRows() {
    const program = $("programFilter").value;
    const order = $("applicantSort").value;
    let rows = applicants.filter(a =>
      program === "all" || a.program === program
    );
    rows.sort((a, b) => order === "name"
      ? a.name.localeCompare(b.name)
      : order === "old"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date));

    $("applicantRows").innerHTML = rows.length ? rows.map(a => `
      <tr>
        <td><strong>${esc(a.name)}</strong></td>
        <td>${esc(a.program)}</td>
        <td><button class="btn review-action"
          data-review="${esc(a.id)}">Review Application</button></td>
        <td>${dateText(a.date)}</td>
        <td>${statusPill(a.status)}</td>
        <td>
          <div class="table-actions">
            ${a.status === "Interview" ? "" : `<button class="btn secondary" data-decision="${esc(a.id)}"
              data-status="Interview">Shortlist</button>`}
            ${a.status === "Rejected" ? "" : `<button class="btn danger" data-decision="${esc(a.id)}"
              data-status="Rejected">Reject</button>`}
          </div>
        </td>
      </tr>
    `).join("") : `<tr><td colspan="6">No applicants found.</td></tr>`;
  }

  $("programFilter").addEventListener("change", updateRows);
  $("applicantSort").addEventListener("change", updateRows);
  updateRows();
}

/* =========================================
   APPLICANT REVIEW
========================================= */

function findApplicant(id) {
  return getApplicants(selectedEmployerJobId).find(a => a.id === id);
}

function renderReview() {
  const applicant = findApplicant(selectedApplicantId);
  const job = getJob(selectedEmployerJobId);
  if (!applicant || !job) return showEmployerPage("applicants");

  $("employerTitle").textContent = `Review Applicant — ${job.title}`;
  $("employerContent").innerHTML = `
    <div class="page-title">
      <div>
        <h1>${esc(applicant.name)}</h1>
        <p class="muted">Application for ${esc(job.title)}</p>
      </div>
      <button class="btn outline" data-go-employer="applicants">Back</button>
    </div>

    <div class="review-grid">
      <div class="card">
        <h2>Applicant Information</h2>
        <p><strong>Program:</strong> ${esc(applicant.program)}</p>
        <p><strong>Applied:</strong> ${dateText(applicant.date)}</p>
        <p><strong>Status:</strong> ${statusPill(applicant.status)}</p>
        <h3 style="margin-top:25px">Skill evidence</h3>
        <p class="muted small">Sources are shown separately so coursework exposure is not presented as work experience.</p>
        ${renderApplicantEvidence(applicant)}
      </div>

      <div class="document-preview">
        <h2>Resume Preview</h2>
        <h3>${esc(applicant.name)}</h3>
        <p class="muted">${esc(applicant.program)}</p>
        <div class="doc-line"></div>
        <div class="doc-line short"></div>
        <div class="doc-line"></div>
        <h3 style="margin-top:35px">Experience</h3>
        <div class="doc-line"></div>
        <div class="doc-line"></div>
        <div class="doc-line short"></div>
        <p class="muted small">Resume content would appear here when a resume is available.</p>
      </div>
    </div>

    <div class="form-actions">
      ${applicant.status === "Interview" ? "" : `<button class="btn secondary" data-decision="${esc(applicant.id)}"
        data-status="Interview">Shortlist</button>`}
      ${applicant.status === "Rejected" ? "" : `<button class="btn danger" data-decision="${esc(applicant.id)}"
        data-status="Rejected">Reject</button>`}
    </div>`;
}

function updateApplicantStatus(id, status) {
  const applicant = findApplicant(id);
  if (!applicant) return;

  const action = status === "Rejected" ? "reject" : "shortlist";
  if (!confirm(`Are you sure you want to ${action} ${applicant.name}'s application?`)) return;

  if (id.startsWith("student-")) {
    const app = state.applications.find(a => a.id === id);
    if (app) app.status = status;
  } else {
    const app = state.applicants.find(a => a.id === id);
    if (app) app.status = status;
  }

  save();
  toast(`Application updated: ${status}`);
  if (employerPage === "review") renderReview();
  else renderApplicants();
}

/* =========================================
   GLOBAL EVENTS
========================================= */

// Role selection and switching
document.querySelectorAll("[data-role]").forEach(btn => {
  btn.addEventListener("click", () => chooseRole(btn.dataset.role));
});
document.querySelectorAll("[data-home]").forEach(btn => {
  btn.addEventListener("click", goHome);
});

// Student navigation
document.querySelectorAll("[data-student-page]").forEach(btn => {
  btn.addEventListener("click", () =>
    showStudentPage(btn.dataset.studentPage));
});

// Employer sidebar navigation
document.querySelectorAll("[data-employer-page]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.employerPage === "create") editingJobId = null;
    showEmployerPage(btn.dataset.employerPage);
  });
});

// Student search and sort
$("jobSearch").addEventListener("input", e => {
  search = e.target.value;
  renderJobs();
});
$("jobSort").addEventListener("change", e => {
  sort = e.target.value;
  renderJobs();
});
$("studentStatus").addEventListener("change", renderStudentApplications);

// Overlays
$("filterOpen").addEventListener("click", openFilters);
$("profileOpen").addEventListener("click", openProfile);
$("modalClose").addEventListener("click", closeModal);
$("modal").addEventListener("click", e => {
  if (e.target === $("modal")) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !$("modal").classList.contains("hidden")) {
    closeModal();
  }
});

// Dynamic actions
document.addEventListener("click", e => {
  const target = e.target.closest("button, [data-select-job]");
  if (!target) return;

  if (target.matches("[data-roadmap]")) openRoadmap(Number(target.dataset.roadmap));
  if (target.matches("[data-close]")) {
    closeModal();
  }

  if (target.matches("[data-select-job]")) {
    selectedJobId = Number(target.dataset.selectJob);
    renderJobs();
  }

  if (target.matches("[data-clear-search]")) {
    search = "";
    filters = { durations: [], regions: [], workTypes: [] };
    $("jobSearch").value = "";
    renderFilterChips();
    renderJobs();
  }

  if (target.matches("[data-go-employer]")) {
    if (target.dataset.goEmployer === "create") editingJobId = null;
    showEmployerPage(target.dataset.goEmployer);
  }

  if (target.matches("[data-return-create]")) {
    const editId = target.dataset.returnCreate;
    editingJobId = editId ? Number(editId) : null;
    renderCreate(editId ? Number(editId) : null, employerPreview?.data || null);
  }

  if (target.matches("[data-confirm-preview]")) {
    publishPreview();
  }

  if (target.matches("[data-open-applicants]")) {
    selectedEmployerJobId = Number(target.dataset.openApplicants);
    showEmployerPage("applicants");
  }

  if (target.matches("[data-edit-job]")) {
    editingJobId = Number(target.dataset.editJob);
    showEmployerPage("create");
    renderCreate(Number(target.dataset.editJob));
  }

  if (target.matches("[data-toggle-job]")) {
    const job = getJob(target.dataset.toggleJob);
    if (!job) return;
    if (job.status !== "Published") {
      const missing = [];
      if (!job.title?.trim()) missing.push("a job title");
      if (!job.location?.trim()) missing.push("a location");
      if (!job.start) missing.push("a start date");
      if (!job.deadline) missing.push("an application deadline");
      if (!Array.isArray(job.skills) || !job.skills.length) missing.push("at least one required skill");
      if (!job.description?.trim()) missing.push("a job description");
      if (job.start && job.end && job.end < job.start) {
        toast("End date must be after start date.");
        return;
      }
      if (job.start && job.deadline && job.deadline < job.start) {
        toast("Application deadline must be on or after the start date.");
        return;
      }
      if (job.deadline && job.deadline < new Date().toISOString().slice(0, 10)) {
        toast("Application deadline must be today or a future date.");
        return;
      }
      if (missing.length) {
        toast(`Complete ${missing.join(", ")} before publishing.`);
        return;
      }
    }
    if (job.status === "Published" && !confirm(`Close ${job.title}? It will no longer accept applications.`)) return;
    job.status = job.status === "Published" ? "Closed" : "Published";
    save();
    renderManage();
    toast(`Posting ${job.status.toLowerCase()}.`);
  }

  if (target.matches("[data-review]")) {
    selectedApplicantId = target.dataset.review;
    showEmployerPage("review");
  }

  if (target.matches("[data-decision]")) {
    updateApplicantStatus(target.dataset.decision, target.dataset.status);
  }
});

// Keyboard access to selectable job cards
document.addEventListener("keydown", e => {
  const card = e.target.closest("[data-select-job]");
  if (card && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    selectedJobId = Number(card.dataset.selectJob);
    renderJobs();
  }
});

// Initialize
renderFilterChips();

/* Academic course-to-skill mapping */
function completedCourses() {
  const completed = new Set(state.profile.completedCourses || []);
  return COURSE_SKILLS.filter(c => completed.has(c.code));
}
function courseSkills() {
  return [...new Map(completedCourses().flatMap(c => c.skills)
    .map(s => [normalize(s), s])).values()];
}
function combinedSkills() {
  return [...new Map([...(state.profile.skills || []), ...(state.profile.resumeSkills || []), ...courseSkills()]
    .map(s => [normalize(s), s])).values()];
}

function applicantEvidence(applicant) {
  const groups = [
    { label: "Added by applicant", items: applicant.personalSkills || [] },
    { label: "Resume evidence", items: applicant.resumeSkills || [] },
    { label: "Coursework exposure", items: applicant.courseworkSkills || [] }
  ];
  return groups.filter(group => group.items.length);
}

function renderApplicantEvidence(applicant) {
  const groups = applicantEvidence(applicant);
  if (!groups.length) {
    return '<p class="muted">No skill evidence has been provided yet.</p>';
  }
  return groups.map(group => `
    <section class="evidence-group">
      <h3>${esc(group.label)}</h3>
      <div class="skill-tags">${group.items.map(skill =>
        `<span class="skill-tag matched">${esc(skill)}</span>`).join("")}</div>
    </section>`).join("");
}

function openRoadmap(id) {
  const job = getJob(id);
  if (!job) return;
  const result = match(job);
  const completed = completedCourses();
  const matched = result.matched.map(skill => {
    const sources = [];
    if ((state.profile.skills || []).some(s => normalize(s) === normalize(skill))) {
      sources.push('Added by you');
    }
    if ((state.profile.resumeSkills || []).some(s => normalize(s) === normalize(skill))) {
      sources.push('Resume evidence');
    }
    completed.forEach(c => {
      if (c.skills.some(s => normalize(s) === normalize(skill))) sources.push(c.code + ' — ' + c.title);
    });
    return `<div class="roadmap-entry"><strong>✓ ${esc(skill)}</strong><p class="muted small">${sources.map(esc).join(' · ')}</p></div>`;
  }).join('');
  const missing = result.missing.map(skill => {
    const suggested = COURSE_SKILLS.filter(c =>
      !(state.profile.completedCourses || []).includes(c.code) &&
      c.skills.some(s => normalize(s) === normalize(skill)));
    return `<div class="roadmap-entry"><strong>! ${esc(skill)}</strong>
      <p class="muted small">Not found in your personal skills or completed coursework.</p>
      <p class="small">${suggested.length ? 'Courses to explore: ' + suggested.slice(0,3).map(c => esc(c.code) + ' — ' + esc(c.title)).join('; ') : 'No matching course in this catalog. Consider university workshops or other learning resources.'}</p></div>`;
  }).join('');
  openModal(`<div class="modal-header"><h1 id="modalTitle">Your Skill Roadmap</h1>
    <p class="muted">${esc(job.title)} · ${esc(job.company)}</p></div>
    <div class="roadmap-summary">${ring(result.percent)} <div><strong>${result.matched.length} of ${result.total} skills matched</strong><p class="muted small">Personal skills + completed coursework</p></div></div>
    <h2>Matched Skills &amp; Sources</h2>${matched || '<p class="muted">No matching skills yet.</p>'}
    <h2 class="roadmap-subheading">Skills to Develop</h2>${missing || '<p class="muted">All requirements matched!</p>'}
    <p class="muted small">Course-to-skill mapping is illustrative and indicates exposure, not proficiency. Suggested courses are not enrollment advice.</p>
    <div class="modal-actions"><button class="btn primary" data-close>Done</button></div>`);
}
