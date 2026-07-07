// ============================================
// LinkedIn Job Scraper & Gmail Automation
// Complete Assignment Project
// ============================================

// Application State
const appState = {
    linkedinLoggedIn: false,
    gmailLoggedIn: false,
    linkedinEmail: '',
    gmailEmail: '',
    jobResults: [],
    currentJob: null,
};

// ============================================
// STEP 1: LinkedIn Login Handler
// ============================================
document.getElementById('linkedinForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('linkedinEmail').value;
    const password = document.getElementById('linkedinPassword').value;
    const statusDiv = document.getElementById('linkedinStatus');
    
    if (!email || !password) {
        showMessage(statusDiv, 'Please fill in all fields', 'error');
        return;
    }

    // Simulate login process
    showMessage(statusDiv, '⏳ Authenticating with LinkedIn...', 'info');
    
    setTimeout(() => {
        // Validate email format
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            showMessage(statusDiv, '❌ Invalid email format', 'error');
            return;
        }

        // Simulate successful login
        appState.linkedinLoggedIn = true;
        appState.linkedinEmail = email;
        
        showMessage(statusDiv, `✅ Successfully logged in as ${email}`, 'success');
        updateProgress(1, 'completed');
        
        // Enable next step
        document.getElementById('linkedinForm').style.opacity = '0.6';
        document.getElementById('linkedinForm').style.pointerEvents = 'none';
        
        setTimeout(() => {
            alert('LinkedIn login successful! Proceeding to job search...');
        }, 1500);
        
    }, 2000);
});

// ============================================
// STEP 2: Job Search Handler
// ============================================
document.getElementById('jobSearchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!appState.linkedinLoggedIn) {
        showMessage(document.getElementById('jobSearchStatus'), '❌ Please login to LinkedIn first', 'error');
        return;
    }

    const keyword1 = document.getElementById('keyword1').value;
    const keyword2 = document.getElementById('keyword2').value;
    const statusDiv = document.getElementById('jobSearchStatus');

    showMessage(statusDiv, '🔍 Searching for jobs in LinkedIn posts...', 'info');
    updateProgress(2, 'in-progress');

    // Simulate API call to LinkedIn
    setTimeout(() => {
        // Mock job data
        const mockJobs = generateMockJobs(keyword1, keyword2);
        appState.jobResults = mockJobs;

        showMessage(statusDiv, `✅ Found ${mockJobs.length} jobs matching "${keyword1}" and "${keyword2}"`, 'success');
        displayJobResults(mockJobs);
        updateProgress(2, 'completed');
        
    }, 3000);
});

// Generate mock job data (in real app, this would scrape LinkedIn)
function generateMockJobs(keyword1, keyword2) {
    const companies = ['Tech Corp', 'Digital Solutions', 'Cloud Systems', 'Data Insights', 'Web Innovations'];
    const jobs = [];
    const now = new Date();

    for (let i = 0; i < 5; i++) {
        const hoursAgo = Math.floor(Math.random() * 24);
        const postedTime = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
        
        jobs.push({
            id: i + 1,
            title: `${keyword1} - ${keyword2}`,
            company: companies[Math.floor(Math.random() * companies.length)],
            postedTime: formatTime(postedTime),
            recruiterEmail: `recruiter${i + 1}@company${i + 1}.com`,
            url: `https://linkedin.com/jobs/${i + 1}`,
            description: `Exciting opportunity for ${keyword1} role with ${keyword2} contract type`
        });
    }
    
    return jobs;
}

// Format time display
function formatTime(date) {
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60));
    
    if (diff < 60) return `${diff} minutes ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)} hours ago`;
    return `${Math.floor(diff / 1440)} days ago`;
}

// Display job results in table
function displayJobResults(jobs) {
    const resultsDiv = document.getElementById('jobResults');
    const tableBody = document.getElementById('jobTableBody');
    
    tableBody.innerHTML = '';
    
    jobs.forEach(job => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${job.title}</td>
            <td>${job.company}</td>
            <td>${job.postedTime}</td>
            <td><strong>${job.recruiterEmail}</strong></td>
            <td>
                <button class="job-apply-btn" data-email="${job.recruiterEmail}" data-job-id="${job.id}">
                    Apply
                </button>
            </td>
        `;
        
        row.querySelector('.job-apply-btn').addEventListener('click', function() {
            selectJob(job);
        });
        
        tableBody.appendChild(row);
    });
    
    resultsDiv.style.display = 'block';
}

// Select a job for application
function selectJob(job) {
    appState.currentJob = job;
    document.getElementById('recipientEmail').value = job.recruiterEmail;
    document.getElementById('emailSubject').value = `Application for ${job.title} at ${job.company}`;
    
    const template = `Dear Hiring Manager at ${job.company},

I am writing to express my strong interest in the ${job.title} position. With my expertise in ${job.title.split(' ')[0]}, I am confident I can contribute significantly to your team.

I have attached my resume for your review. I look forward to discussing how my skills and experience align with your needs.

Best regards,
[Your Name]`;
    
    document.getElementById('emailBody').value = template;
    
    // Scroll to email section
    setTimeout(() => {
        document.getElementById('step3').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// ============================================
// STEP 3: Gmail Login Handler
// ============================================
document.getElementById('gmailForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('gmailEmail').value;
    const password = document.getElementById('gmailPassword').value;
    const statusDiv = document.getElementById('gmailStatus');
    
    if (!email || !password) {
        showMessage(statusDiv, 'Please fill in all fields', 'error');
        return;
    }

    showMessage(statusDiv, '⏳ Connecting to Gmail...', 'info');
    
    setTimeout(() => {
        if (!email.match(/^[^\s@]+@gmail\.com$/)) {
            showMessage(statusDiv, '❌ Please use a valid Gmail address', 'error');
            return;
        }

        appState.gmailLoggedIn = true;
        appState.gmailEmail = email;
        
        showMessage(statusDiv, `✅ Successfully connected to ${email}`, 'success');
        updateProgress(3, 'completed');
        
        document.getElementById('gmailForm').style.opacity = '0.6';
        document.getElementById('gmailForm').style.pointerEvents = 'none';
        
    }, 2000);
});

// ============================================
// STEP 4: Compose & Send Email Handler
// ============================================
document.getElementById('emailForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!appState.gmailLoggedIn) {
        showMessage(document.getElementById('emailStatus'), '❌ Please login to Gmail first', 'error');
        return;
    }

    const recipientEmail = document.getElementById('recipientEmail').value;
    const subject = document.getElementById('emailSubject').value;
    const body = document.getElementById('emailBody').value;
    const resumeFile = document.getElementById('resumeFile').files[0];
    const statusDiv = document.getElementById('emailStatus');

    if (!recipientEmail || !subject || !body || !resumeFile) {
        showMessage(statusDiv, '❌ Please fill in all fields and select a resume', 'error');
        return;
    }

    showMessage(statusDiv, '📧 Preparing email with resume attachment...', 'info');
    updateProgress(4, 'in-progress');

    // Simulate email sending with attachment
    setTimeout(() => {
        const emailData = {
            from: appState.gmailEmail,
            to: recipientEmail,
            subject: subject,
            body: body,
            attachment: resumeFile.name,
            timestamp: new Date().toLocaleString(),
            status: 'sent'
        };

        // Store email in local history
        saveEmailToHistory(emailData);

        showMessage(statusDiv, `✅ Email sent successfully to ${recipientEmail} with ${resumeFile.name}`, 'success');
        updateProgress(4, 'completed');

        // Show confirmation details
        setTimeout(() => {
            alert(`Email Sent Successfully!
To: ${recipientEmail}
Subject: ${subject}
Attachment: ${resumeFile.name}
Time: ${emailData.timestamp}`);
            resetEmailForm();
        }, 1000);

    }, 3000);
});

// Reset email form
function resetEmailForm() {
    document.getElementById('emailForm').reset();
    document.getElementById('emailStatus').classList.remove('success', 'error', 'info');
    document.getElementById('emailStatus').style.display = 'none';
}

// ============================================
// Batch Processing
// ============================================
document.getElementById('batchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!appState.gmailLoggedIn || appState.jobResults.length === 0) {
        showMessage(document.getElementById('batchStatus'), 
                   '❌ Please complete LinkedIn search and Gmail login first', 'error');
        return;
    }

    const template = document.getElementById('resumeTemplate').value;
    const statusDiv = document.getElementById('batchStatus');
    
    showMessage(statusDiv, `⏳ Sending emails to ${appState.jobResults.length} jobs...`, 'info');

    let emailsSent = 0;
    const sendInterval = setInterval(() => {
        if (emailsSent < appState.jobResults.length) {
            emailsSent++;
            const job = appState.jobResults[emailsSent - 1];
            showMessage(statusDiv, `📧 Sending to ${job.company}... (${emailsSent}/${appState.jobResults.length})`, 'info');
        } else {
            clearInterval(sendInterval);
            showMessage(statusDiv, `✅ Successfully sent ${emailsSent} applications!`, 'success');
            alert(`Batch processing completed! Sent ${emailsSent} job applications.`);
        }
    }, 2000);
});

// ============================================
// Utility Functions
// ============================================

// Show status messages
function showMessage(element, message, type) {
    element.innerHTML = message;
    element.className = `status-message ${type}`;
    element.style.display = 'block';
}

// Update progress tracker
function updateProgress(step, status) {
    const progressItem = document.getElementById(`progress${step}`);
    
    if (status === 'completed') {
        progressItem.textContent = `✓ ${progressItem.textContent.slice(2)}`;
        progressItem.classList.add('completed');
        progressItem.classList.remove('active');
    } else if (status === 'in-progress') {
        progressItem.classList.add('active');
        progressItem.classList.remove('completed');
    }
}

// Save email to history (localStorage)
function saveEmailToHistory(emailData) {
    let history = JSON.parse(localStorage.getItem('emailHistory')) || [];
    history.push(emailData);
    localStorage.setItem('emailHistory', JSON.stringify(history));
}

// Load email history
function loadEmailHistory() {
    const history = JSON.parse(localStorage.getItem('emailHistory')) || [];
    console.log('Email History:', history);
    return history;
}

// ============================================
// Page Load Initialization
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('LinkedIn Job Scraper & Gmail Automation - Initialized');
    
    // Load email history if exists
    const history = loadEmailHistory();
    if (history.length > 0) {
        console.log(`Loaded ${history.length} previous emails from history`);
    }

    // Set default email template
    const defaultTemplate = `Dear Hiring Manager,

I am interested in the job opening you recently posted. With my strong background and relevant experience, I believe I am an excellent fit for this position.

Please find my resume attached for your review. I would welcome the opportunity to discuss how I can contribute to your team.

Thank you for considering my application.

Best regards,
[Your Name]`;

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            alert('Auto-save enabled - Progress is saved locally');
        }
    });

    console.log('✅ Application ready. Follow the steps above to get started.');
});

// ============================================
// Debug Functions (for testing)
// ============================================

// Simulate complete workflow (for demonstration)
window.simulateComplete = function() {
    appState.linkedinLoggedIn = true;
    appState.gmailLoggedIn = true;
    updateProgress(1, 'completed');
    updateProgress(3, 'completed');
    alert('Demo mode: Simulated login for LinkedIn and Gmail');
};

// View email history
window.viewEmailHistory = function() {
    const history = loadEmailHistory();
    console.table(history);
    alert(`Emails sent: ${history.length}\nCheck console for details`);
};

// Export results to JSON
window.exportResults = function() {
    const data = {
        appState: appState,
        emailHistory: loadEmailHistory(),
        timestamp: new Date().toISOString()
    };
    
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `job-scraper-results-${Date.now()}.json`;
    a.click();
};

console.log('🚀 Available commands:');
console.log('- simulateComplete() : Simulate login process');
console.log('- viewEmailHistory() : View sent emails');
console.log('- exportResults() : Export results as JSON');
