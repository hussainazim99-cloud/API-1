# LinkedIn Job Scraper & Gmail Automation
## Complete Assignment Project

A web-based application that automates the process of searching for jobs on LinkedIn and sending automated email applications to recruiters with resume attachments.

---

## 📋 Project Overview

This assignment project implements a **4-Step Workflow** for automated job applications:

1. **STEP 1**: LinkedIn Authentication
2. **STEP 2**: Job Search (Last 24 Hours)
3. **STEP 3**: Gmail Authentication
4. **STEP 4**: Email Composition & Sending

---

## 🎯 Features

### Core Features
- ✅ LinkedIn login simulation with email validation
- ✅ Job search with multiple keywords (e.g., "JAVA DEVELOPER" + "CONTRACT")
- ✅ Mock job scraping from LinkedIn posts
- ✅ Recruiter email extraction
- ✅ Gmail authentication
- ✅ Email composition with dynamic templates
- ✅ Resume attachment upload
- ✅ Batch email sending to multiple jobs
- ✅ Progress tracking system
- ✅ Email history storage (localStorage)

### Additional Features
- 🎨 Modern responsive UI with animations
- 📱 Mobile-friendly design
- 💾 Persistent email history
- 📊 Real-time progress tracker
- 🎭 Smooth transitions and visual feedback

---

## 📁 Project Structure

```
web dev 2/
├── index.html          # Main HTML structure (4-step workflow)
├── scrpt.js            # Complete JavaScript logic
├── sty.css             # Professional styling
└── README.md           # Documentation (this file)
```

### File Descriptions

**index.html**
- Step 1: LinkedIn login form
- Step 2: Job search with keywords
- Results table with job listings
- Step 3: Gmail authentication
- Step 4: Email composition & sending
- Batch processing section
- Progress tracker sidebar

**scrpt.js**
- LinkedIn login handler
- Job search with mock data generation
- Gmail connection handler
- Email sending simulation
- Batch processing logic
- Storage/history management
- Debug utilities

**sty.css**
- Gradient backgrounds
- Responsive grid layout
- Form styling
- Animations and transitions
- Mobile optimization
- Progress tracker styling

---

## 🚀 How to Use

### Quick Start

1. **Open the Application**
   ```
   Double-click index.html or open in any web browser
   ```

2. **Step 1: Login to LinkedIn**
   - Enter any email address
   - Enter any password
   - Click "Login to LinkedIn"
   - ✅ Status changes to success after 2 seconds

3. **Step 2: Search for Jobs**
   - Enter keywords (default: "JAVA DEVELOPER" and "CONTRACT")
   - Click "Search Jobs"
   - Wait 3 seconds for mock job results
   - Results appear in a table below
   - Click "Apply" on any job to auto-populate email fields

4. **Step 3: Connect Gmail**
   - Enter a valid Gmail address (must end with @gmail.com)
   - Enter Gmail password or App Password (if 2FA enabled)
   - Click "Connect Gmail"
   - ✅ Gmail connection successful

5. **Step 4: Send Email**
   - Recipient email auto-populated from selected job
   - Review/edit email subject and body
   - Attach a resume file (PDF, DOC, DOCX)
   - Click "Send Email with Resume"
   - ✅ Email sent confirmation

### Batch Processing (Optional)

- After completing steps 1-3, use the batch automation section
- Select resume template
- Click "Send to All Jobs" to email all found positions
- System will send emails sequentially (2 seconds between each)

### Debug Commands (Open Console: F12)

```javascript
// Simulate login without entering credentials
simulateComplete()

// View all sent emails
viewEmailHistory()

// Export results as JSON
exportResults()
```

---

## 🔧 Technical Implementation

### Frontend Stack
- **HTML5**: Semantic markup with form inputs
- **CSS3**: Flexbox, Grid, Animations, Gradients
- **Vanilla JavaScript**: No dependencies required

### Data Flow

```
1. User Input → Validation
2. Form Submission → Event Handler
3. Async Processing → Status Update
4. Results Display → Progress Tracker
5. Storage → localStorage
```

### Key JavaScript Components

**Application State**
```javascript
appState = {
    linkedinLoggedIn: boolean,
    gmailLoggedIn: boolean,
    jobResults: [],
    currentJob: object
}
```

**Main Functions**
- `generateMockJobs()` - Creates mock job data
- `displayJobResults()` - Renders job table
- `selectJob()` - Pre-fills email form
- `showMessage()` - Displays status messages
- `updateProgress()` - Updates progress tracker
- `saveEmailToHistory()` - Stores emails in localStorage

---

## 📊 Mock Data Generation

The application generates realistic mock jobs with:
- Random company names (Tech Corp, Digital Solutions, etc.)
- Job titles combining your keywords
- Posted time (0-24 hours ago)
- Realistic recruiter emails (recruiter1@company1.com, etc.)
- Job descriptions

Example:
```javascript
{
    id: 1,
    title: "JAVA DEVELOPER - CONTRACT",
    company: "Tech Corp",
    postedTime: "2 hours ago",
    recruiterEmail: "recruiter1@company1.com",
    url: "https://linkedin.com/jobs/1"
}
```

---

## 💾 Data Storage

### localStorage Usage
- **Key**: `emailHistory`
- **Format**: JSON array of email objects
- **Persists**: Across browser sessions
- **Max Size**: ~5-10 MB (browser dependent)

Example Email Object:
```javascript
{
    from: "user@gmail.com",
    to: "recruiter@company.com",
    subject: "Application for Java Developer",
    body: "Email content...",
    attachment: "resume.pdf",
    timestamp: "7/7/2026, 10:30:45 AM",
    status: "sent"
}
```

---

## ⚠️ Important Implementation Notes

### Real-World Implementation

This assignment is a **proof-of-concept** with simulated actions. For production use:

#### LinkedIn Integration
❌ **Cannot directly scrape LinkedIn** - violates Terms of Service
✅ **Use LinkedIn API** (Official):
- LinkedIn Talent Solutions API (recruiters)
- LinkedIn Graph API (with OAuth2)
- Requires: API credentials, OAuth2 flow

Alternative: Use Python with `linkedin-scraper` library (for learning)

#### Gmail Integration
❌ **Cannot send automated emails** via basic SMTP (risk of spam flagging)
✅ **Use Gmail API** (Official):
1. Enable Gmail API in Google Cloud Console
2. Set up OAuth2 credentials
3. Use `google-auth-oauthlib` or similar
4. Implement OAuth2 flow for user consent
5. Send emails via API

```python
# Example: Gmail API with Python
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request
from google.oauth2 import service_account

service = build('gmail', 'v1', credentials=credentials)
message = create_message('sender@gmail.com', 'recipient@gmail.com', 'Subject', 'Body')
send_message(service, 'me', message)
```

#### Security Considerations
- 🔒 Never send passwords over unencrypted connections
- 🔒 Use OAuth2 instead of storing passwords
- 🔒 Implement rate limiting to avoid spam flags
- 🔒 Use dedicated email accounts (not personal)
- 🔒 Respect robots.txt and Terms of Service

---

## 📈 Workflow Flowchart

```
┌─────────────────────────┐
│   START APPLICATION     │
└────────────┬────────────┘
             │
       ┌─────▼─────┐
       │ STEP 1     │
       │ LinkedIn   │
       │ Login      │
       └─────┬─────┘
             │
       ┌─────▼─────┐
       │ STEP 2     │
       │ Search     │
       │ Jobs       │
       └─────┬─────┘
             │
       ┌─────▼─────┐
       │ Results    │
       │ Table      │
       └─────┬─────┘
             │
       ┌─────▼─────┐
       │ STEP 3     │
       │ Gmail      │
       │ Login      │
       └─────┬─────┘
             │
       ┌─────▼─────┐
       │ STEP 4     │
       │ Compose &  │
       │ Send Email │
       └─────┬─────┘
             │
       ┌─────▼─────────┐
       │ Optional       │
       │ Batch Send    │
       │ to All Jobs   │
       └─────┬─────────┘
             │
       ┌─────▼─────────┐
       │ COMPLETION    │
       │ ✓ All Jobs    │
       │ ✓ Emails Sent │
       └───────────────┘
```

---

## 🎨 UI/UX Highlights

### Visual Design
- **Color Scheme**: Purple to pink gradient
- **Typography**: Clean sans-serif fonts
- **Spacing**: Consistent padding/margins
- **Animations**: Smooth fade-in, slide transitions
- **Icons**: Emoji for visual interest

### Responsive Breakpoints
- **Desktop** (>768px): Full grid layout with sidebar
- **Tablet** (768px-480px): Single column, sticky sidebar
- **Mobile** (<480px): Optimized touch targets, reduced padding

### Progress Tracking
Visual indicators show:
- ✓ Completed steps (green)
- ○ Pending steps (gray)
- ⏳ In-progress (blue)

---

## 🧪 Testing

### Test Cases

1. **LinkedIn Login**
   - Invalid email format → Error message
   - Valid email → Success message
   - Password validation (optional)

2. **Job Search**
   - Without LinkedIn login → Error
   - With keywords → 5 mock jobs generated
   - Table displays correctly

3. **Gmail Login**
   - Non-Gmail email → Error
   - Valid Gmail → Success

4. **Email Sending**
   - Without Gmail login → Error
   - Without resume file → Error
   - Complete form → Email sent confirmation

5. **Batch Processing**
   - Sequential sending of all jobs
   - Progress updates every 2 seconds

---

## 📝 Customization

### Modify Job Keywords
In `scrpt.js`, line ~85:
```javascript
const companies = ['Tech Corp', 'Digital Solutions', ...];
// Add more companies as needed
```

### Change Email Template
In `scrpt.js`, line ~450+:
```javascript
const defaultTemplate = `Your custom template...`;
```

### Adjust Delays
Change timeout values in form handlers:
```javascript
setTimeout(() => { ... }, 2000); // Change 2000ms to desired delay
```

### Color Scheme
In `sty.css`, update gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Change hex colors to your preference */
```

---

## 🔍 Troubleshooting

### Issue: Form not submitting
- **Check**: Browser console (F12) for errors
- **Solution**: Ensure all required fields are filled

### Issue: Email not sent
- **Check**: Gmail login status
- **Solution**: Resume file must be selected

### Issue: Styles not loading
- **Check**: sty.css is in same directory
- **Solution**: Verify file name matches exactly

### Issue: localStorage full
- **Solution**: Clear browser data or use `localStorage.clear()`

---

## 📚 Learning Outcomes

This project demonstrates:
- ✅ Form handling and validation
- ✅ Async/await and setTimeout patterns
- ✅ DOM manipulation and event listeners
- ✅ localStorage for data persistence
- ✅ Responsive CSS Grid and Flexbox
- ✅ Animation and transitions
- ✅ State management
- ✅ Error handling and user feedback

---

## 🚀 Future Enhancements

1. **Backend Integration**
   - Node.js/Express server
   - Database for email history
   - Scheduled job searches

2. **Advanced Scraping**
   - Puppeteer/Playwright for real LinkedIn
   - Proxy rotation
   - Rate limiting

3. **Enhanced Email**
   - HTML email templates
   - Multiple attachment types
   - Email scheduling

4. **Analytics**
   - Application tracking
   - Response rate metrics
   - Keyword performance

5. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support

---

## 📄 License & Ethics

⚠️ **Important Legal Notice**:
- This is an **educational project** only
- Automating LinkedIn violates their Terms of Service
- Use official APIs for production
- Respect rate limits and robots.txt
- Always obtain proper consent

---

## 👨‍💼 Author Notes

**This assignment covers:**
- Full-stack web development concepts
- Frontend form handling and validation
- API simulation and mock data
- State management patterns
- UI/UX best practices
- Responsive design principles

**Estimated Implementation Time**: 3-4 hours
**Difficulty Level**: Intermediate
**Prerequisites**: Basic HTML/CSS/JavaScript knowledge

---

## ✅ Checklist for Submission

- [ ] All 4 steps working (login → search → gmail → send)
- [ ] Form validation implemented
- [ ] Progress tracker updating
- [ ] Mock jobs displaying in table
- [ ] Email history stored in localStorage
- [ ] Responsive design (test on mobile)
- [ ] No console errors
- [ ] Code commented and organized
- [ ] README documentation complete

---

## 📞 Support

For issues or questions:
1. Check browser console (F12) for error messages
2. Review the code comments in scrpt.js
3. Test each step individually
4. Use debug commands (simulateComplete(), viewEmailHistory())

---

**Project Status**: ✅ Complete & Ready for Submission

**Last Updated**: 2026-07-07

**Version**: 1.0.0
#   A P I - 1  
 