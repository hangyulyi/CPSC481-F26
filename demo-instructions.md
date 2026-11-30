# Elevate Demonstration and Test Instructions

Rohil Singh Dhillon
Arsalan Khaleel
Rhishik Roy
Fateh Ali Syed Bukhari	
Hangyul Yi

This document is an exact walkthrough for demonstrating the implemented Elevate redesign.

## Before starting

1. Open the deployed GitHub Pages URL in a modern browser.
2. Use a new tab or reload the page before starting. The prototype keeps changes in memory only, so reloading restores the default demo data.
3. Do not use browser back/forward navigation during the walkthrough.
4. When a step says **select**, click the named button, tab, job card, checkbox, or menu.

## Implemented cases and functions

### Student functions

- Select a student or employer role.
- Browse published job postings.
- Search by job title, company, location, description, or skill.
- Filter by job type, location, and work arrangement.
- Sort by relevance, highest skill match, lowest skill match, or job title.
- View job details, requirements, deadlines, and skill-match percentages.
- View matched and missing skills.
- View a skill roadmap with evidence sources and suggested courses.
- Edit a student profile and personal skills.
- View completed university courses as read-only records.
- Submit an application.
- View application history and filter applications by status.
- View saved job details if a posting is later removed.
- Prevent applications after a job deadline.

### Employer functions

- View employer dashboard statistics.
- Create a job posting.
- Save an incomplete posting as a draft.
- Validate required fields before publishing.
- Validate required skills.
- Validate start and end dates.
- Validate the application deadline against the start date and current date.
- Review a posting before publishing.
- Edit, publish, or close job postings.
- View applicants for a selected job.
- Filter applicants by academic program.
- Sort applicants by newest, oldest, or name.
- Review applicant evidence.
- Shortlist an applicant for an interview.
- Reject an applicant.

## Walkthrough 1: Student experience

### 1. Open the student dashboard

1. Reload the page.
2. Select **Student Dashboard**.
3. Confirm that the page shows six published jobs and the result count says **6 of 6 results**.
4. Confirm that **Software Engineer** is selected by default.

### 2. Search for a job

1. Click the search field labelled **Search jobs**.
2. Type exactly:

   `Docker`

3. Confirm that the results include **Software Engineer** and **Backend Developer**.
4. Select the **Sort** menu.
5. Set it to **Highest Skill Match**.
6. Confirm that the results reorder based on the student’s skill-match percentage.

### 3. Use filters

1. Replace the search text with:

   `Software`

2. Select **Filters**.
3. Under **Job Type**, select **Full-time**.
4. Under **Location**, select **Alberta**.
5. Under **Work Arrangement**, select **Hybrid**.
6. Select **Apply Filters**.
7. Confirm that **Software Engineer** is the remaining matching result.
8. Confirm that filter chips appear above the result list.
9. Select the **×** on the filter chip for **Hybrid**.
10. Confirm that the result list updates immediately.
11. Select **Filters**, select **Clear All**, and close the filter dialog.
12. Clear the search field.

### 4. Update the student profile

1. Select **Profile**.
2. Set **Preferred name** to:

   `Alex`

3. Set **Phone** to:

   `(403) 555-0199`

4. Leave **Preferred location** as:

   `Calgary, AB`

5. Set **Skills you want employers to see** to:

   `Python, JavaScript, HTML, SQL, Docker`

6. Confirm that the completed courses are visible and read-only.
7. Confirm that coursework exposure is shown separately from personal skills.
8. Select **Save Profile**.
9. Confirm that the **Profile updated** message appears.

### 5. Inspect a job and its skill roadmap

1. Select the **Software Engineer** job card.
2. Confirm that the job details show:
   - Company: **Daruk**
   - Location: **Calgary, AB**
   - Work arrangement: **Hybrid**
   - Duration: **Full-time**
   - Required skills: **Python, C++, SQL, Docker**
3. Confirm that the skill match has increased because Docker was added to Alex’s profile.
4. Confirm that **C++** is still listed as a missing skill.
5. Select **View Skill Roadmap**.
6. Confirm that matched skills identify sources such as personal skills, resume evidence, or completed courses.
7. Confirm that the missing-skill section suggests relevant learning resources when available.
8. Select **Done**.

### 6. Submit an application

1. With **Software Engineer** selected, select **Apply to this job**.
2. Confirm that the review dialog shows:
   - Applicant: **Alex**
   - Program: **Computer Science**
   - Job: **Software Engineer**
3. Select **Submit Application**.
4. Confirm that the success message says **Application submitted successfully**.
5. Confirm that the job card now shows **Applied**.
6. Select the **Applications** tab.
7. Confirm that the Software Engineer application appears with status **Applied**.
8. Change the status filter to **Applied** and confirm that the application remains visible.

### 7. View an application for a closed posting

1. Change the status filter back to **All Statuses**.
2. Find **Product Design Intern** from **Veno**.
3. Confirm that the application status is **Under Review**.
4. Confirm that the posting is identified as closed when its details are opened.
5. Expand **View job details** for **Product Design Intern** directly inside the application card.
6. Confirm that the inline job details show:
   - Company: **Veno**
   - Location: **Calgary, AB**
   - Status: **Closed posting**
   - Required skills: **Figma, User Research, Prototyping**
7. Confirm that the job description remains visible.
8. Confirm that the application control is disabled and shows **✓ Applied**.
9. Confirm that you remain on **Applications** and that the application record remains available.

### 8. Demonstrate an expired deadline for an existing application

The base demo includes **QA Analyst**, a published posting whose deadline has passed. The demo student has already applied, so the posting remains accessible. Expired postings without an application are hidden from the active job board.

1. Select the **Applications** tab.
2. Find **QA Analyst** from **Daruk**.
3. Confirm that the application status is **Under Review**.
4. Expand **View job details** for **QA Analyst** directly inside the application card.
5. Confirm that the inline job details show **Deadline passed**.
6. Confirm that the application button is disabled and reads **✓ Applied**.
7. Confirm that you remain on **Applications**; the expired posting is available there because the student has an existing application.

## Walkthrough 2: Employer experience

Reload the page before starting this section so the employer view begins with the default data.

### 1. Open the employer dashboard

1. Reload the page.
2. Select **Employer Dashboard**.
3. Confirm that the dashboard identifies the employer as **Veno**.
4. Confirm that the dashboard shows the existing **Frontend Developer** posting.
5. Note the displayed values for active postings, total applicants, and interview candidates.

### 2. Demonstrate incomplete-posting validation

1. Select **Create**.
2. Leave every field blank.
3. Select **Post Job**.
4. Confirm that required fields are identified and the posting is not published.
5. Enter the following values:

   - Job Title: `Accessibility Research Assistant`
   - Location: `Calgary, AB`
   - Start Date: `2027-05-10`
   - End Date: `2027-05-09`
   - Required Skills: `User Research, Usability Testing`
   - Job Description: `Support accessibility research and usability testing for student-facing products.`
   - Application Deadline: `2027-05-01`

6. Select **Post Job**.
7. Confirm that the inline error says the end date must be on or after the start date.
8. Change **End Date** to:

   `2027-08-31`

9. Select **Post Job** again.
10. Confirm that the inline error says the application deadline must be on or after the start date.
11. Change **Application Deadline** from `2027-05-01` to:

   `2027-05-15`

12. Select **Preview Posting**.
13. Confirm that the dedicated **Preview Job Posting** screen opens and shows the title, location, dates, deadline, skills, and description.
14. Select **Back to Editing** to return to the form.

### 3. Save and publish a valid draft

1. Select **Save Draft**.
2. Confirm that the message says **Draft saved**.
3. Under **Manage**, confirm that **Accessibility Research Assistant** appears with status **Draft**.
4. Select **Edit** for the draft.
5. Confirm that the fields contain the values entered above.
6. Select **Preview Posting**.
7. Review the dedicated posting-preview screen.
8. Select **Publish Job**.
9. Confirm that the message says **Job published**.
10. Return to **Manage** and confirm that the status is **Published**.

### 4. Demonstrate posting management

1. Under **Manage**, select **Edit** for **Accessibility Research Assistant**.
2. Change **Job Description** to:

   `Support accessibility research, usability testing, and inclusive design reviews for student-facing products.`

3. Select **Update Posting**.
4. Select **Preview Posting**.
5. Confirm that the preview shows the updated description.
6. Select **Save Updated Posting**.
7. Confirm that the message says **Posting updated**.
8. Return to **Manage** and confirm that the posting still shows **Published** with the updated content available through **Edit**.
9. Select **Close Posting** for **Accessibility Research Assistant**.
10. Confirm the close action.
11. Confirm that the status changes to **Closed**.

### 5. Review existing applicants

1. Select **Applications**.
2. Select **View List** for **Frontend Developer**.
3. Confirm that applicants are shown in a table with name, program, package, date, status, and actions.
4. Set **Program** to **Software Engineering**.
5. Confirm that only Software Engineering applicants remain.
6. Set **Sort By** to **Name A–Z**.
7. Select **Review Application** for **Avery Singh**.
8. Confirm that the review page shows:
   - Applicant name: **Avery Singh**
   - Program: **Software Engineering**
   - Skill evidence grouped by source
   - Resume preview area
9. Select **Back** to return to the applicant list.
10. Select **Shortlist** for Avery Singh.
11. Confirm the action.
12. Confirm that Avery Singh’s status changes to **Interview**.

## Resetting after the walkthrough

Reload the deployed page. All created jobs, edited profiles, applications, and applicant decisions will be removed because the prototype intentionally does not persist data between page loads.

## Recommended evidence to capture in the video

Make sure the recording includes:

- The landing page with both roles.
- The student search, filter, sort, profile, roadmap, and application flows.
- A disabled expired-job application action.
- The employer dashboard.
- An incomplete job-posting validation message.
- An invalid-date validation message.
- A valid job-posting review and publication.
- Applicant filtering, sorting, evidence review, and status update.
- A final heuristic-evaluation reflection connected to these interactions.
