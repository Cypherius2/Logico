// Job Application System for Logico Website

// Job Data
const jobData = {
    'debtors-manager': {
        title: 'Debtor\'s Manager',
        location: 'Matsapha',
        department: 'Finance',
        type: 'Full-time',
        description: `
            <div class="job-overview">
                <h4>Position Overview</h4>
                <p>We are seeking an experienced Debtor's Manager to join our finance team. The successful candidate will be responsible for managing our customer accounts receivable, ensuring efficient collection processes, and maintaining healthy cash flow for the organization.</p>
            </div>
            
            <div class="job-responsibilities">
                <h4>Key Responsibilities</h4>
                <ul>
                    <li>Manage and oversee the accounts receivable portfolio</li>
                    <li>Develop and implement effective debt collection strategies</li>
                    <li>Monitor customer payment patterns and credit limits</li>
                    <li>Prepare aging reports and collection status updates</li>
                    <li>Negotiate payment plans with customers when necessary</li>
                    <li>Coordinate with sales team on customer account issues</li>
                    <li>Ensure compliance with company credit policies</li>
                    <li>Maintain accurate customer records and documentation</li>
                </ul>
            </div>
            
            <div class="job-requirements">
                <h4>Requirements</h4>
                <ul>
                    <li>Bachelor's degree in Finance, Accounting, or related field</li>
                    <li>Minimum 3-5 years of experience in debt management or credit control</li>
                    <li>Strong knowledge of accounting principles and credit management</li>
                    <li>Excellent communication and negotiation skills</li>
                    <li>Proficiency in accounting software and MS Office Suite</li>
                    <li>Strong analytical and problem-solving abilities</li>
                    <li>Experience in FMCG industry preferred</li>
                </ul>
            </div>
            
            <div class="job-benefits">
                <h4>What We Offer</h4>
                <ul>
                    <li>Competitive salary package</li>
                    <li>Medical aid and pension benefits</li>
                    <li>Professional development opportunities</li>
                    <li>Performance-based bonuses</li>
                    <li>Dynamic work environment</li>
                </ul>
            </div>
        `
    },
    
    'sales-manager': {
        title: 'Sales Manager',
        location: 'Matsapha',
        department: 'Sales',
        type: 'Full-time',
        description: `
            <div class="job-overview">
                <h4>Position Overview</h4>
                <p>We are looking for a dynamic Sales Manager to lead our sales team and drive business growth across the Eswatini market. The ideal candidate will have a proven track record in FMCG sales and team leadership.</p>
            </div>
            
            <div class="job-responsibilities">
                <h4>Key Responsibilities</h4>
                <ul>
                    <li>Lead and manage the sales team to achieve targets</li>
                    <li>Develop and implement strategic sales plans</li>
                    <li>Build and maintain strong customer relationships</li>
                    <li>Monitor market trends and competitor activities</li>
                    <li>Prepare sales forecasts and performance reports</li>
                    <li>Identify new business opportunities and markets</li>
                    <li>Train and mentor sales team members</li>
                    <li>Negotiate key customer contracts and agreements</li>
                </ul>
            </div>
            
            <div class="job-requirements">
                <h4>Requirements</h4>
                <ul>
                    <li>Bachelor's degree in Business, Marketing, or related field</li>
                    <li>Minimum 5+ years of sales experience, preferably in FMCG</li>
                    <li>Proven track record of achieving sales targets</li>
                    <li>Strong leadership and team management skills</li>
                    <li>Excellent communication and presentation abilities</li>
                    <li>Knowledge of the Eswatini market preferred</li>
                    <li>Valid driver's license and willingness to travel</li>
                </ul>
            </div>
            
            <div class="job-benefits">
                <h4>What We Offer</h4>
                <ul>
                    <li>Attractive salary plus commission structure</li>
                    <li>Company vehicle and fuel allowance</li>
                    <li>Medical aid and pension benefits</li>
                    <li>Career advancement opportunities</li>
                    <li>Annual performance bonuses</li>
                </ul>
            </div>
        `
    },
    
    'warehouse-supervisor': {
        title: 'Warehouse Supervisor',
        location: 'Matsapha',
        department: 'Operations',
        type: 'Full-time',
        description: `
            <div class="job-overview">
                <h4>Position Overview</h4>
                <p>Join our warehouse team as a Warehouse Supervisor and oversee daily operations, ensuring efficient inventory management and distribution. This role is perfect for someone with logistics experience and leadership skills.</p>
            </div>
            
            <div class="job-responsibilities">
                <h4>Key Responsibilities</h4>
                <ul>
                    <li>Supervise warehouse staff and daily operations</li>
                    <li>Ensure accurate inventory management and stock control</li>
                    <li>Coordinate receiving, storage, and dispatch activities</li>
                    <li>Implement and maintain safety protocols</li>
                    <li>Monitor warehouse KPIs and performance metrics</li>
                    <li>Ensure compliance with health and safety regulations</li>
                    <li>Optimize warehouse layout and workflow efficiency</li>
                    <li>Train and develop warehouse team members</li>
                </ul>
            </div>
            
            <div class="job-requirements">
                <h4>Requirements</h4>
                <ul>
                    <li>High School diploma or equivalent required</li>
                    <li>Minimum 3 years of warehouse or logistics experience</li>
                    <li>Previous supervisory experience preferred</li>
                    <li>Knowledge of warehouse management systems</li>
                    <li>Strong organizational and leadership skills</li>
                    <li>Physical ability to work in warehouse environment</li>
                    <li>Forklift operation certification preferred</li>
                </ul>
            </div>
            
            <div class="job-benefits">
                <h4>What We Offer</h4>
                <ul>
                    <li>Competitive salary package</li>
                    <li>Medical aid and pension benefits</li>
                    <li>Opportunities for skills development</li>
                    <li>Performance incentives</li>
                    <li>Stable work environment</li>
                </ul>
            </div>
        `
    },
    
    'marketing-coordinator': {
        title: 'Marketing Coordinator',
        location: 'Matsapha',
        department: 'Marketing',
        type: 'Full-time',
        description: `
            <div class="job-overview">
                <h4>Position Overview</h4>
                <p>Drive brand visibility and support marketing initiatives across our FMCG portfolio in the Eswatini market. This role offers excellent opportunity to grow with a leading FMCG distributor.</p>
            </div>
            
            <div class="job-responsibilities">
                <h4>Key Responsibilities</h4>
                <ul>
                    <li>Coordinate marketing campaigns and promotions</li>
                    <li>Manage social media platforms and digital marketing</li>
                    <li>Support brand activation and promotional events</li>
                    <li>Create marketing materials and communications</li>
                    <li>Conduct market research and analysis</li>
                    <li>Coordinate with suppliers on marketing activities</li>
                    <li>Monitor marketing performance and ROI</li>
                    <li>Assist in developing marketing strategies</li>
                </ul>
            </div>
            
            <div class="job-requirements">
                <h4>Requirements</h4>
                <ul>
                    <li>Bachelor's degree in Marketing, Communications, or related field</li>
                    <li>2-3 years of marketing experience preferred</li>
                    <li>Strong understanding of digital marketing platforms</li>
                    <li>Excellent written and verbal communication skills</li>
                    <li>Creative thinking and problem-solving abilities</li>
                    <li>Proficiency in design software (Adobe Creative Suite preferred)</li>
                    <li>Knowledge of FMCG market dynamics</li>
                </ul>
            </div>
            
            <div class="job-benefits">
                <h4>What We Offer</h4>
                <ul>
                    <li>Competitive salary package</li>
                    <li>Medical aid and pension benefits</li>
                    <li>Creative and dynamic work environment</li>
                    <li>Professional development opportunities</li>
                    <li>Exposure to leading FMCG brands</li>
                </ul>
            </div>
        `
    }
};

// Current job being applied for
let currentJobId = null;

// Show Job Details Modal
function showJobDetails(jobId) {
    const job = jobData[jobId];
    if (!job) return;
    
    const modal = document.getElementById('jobDetailsModal');
    const title = document.getElementById('jobDetailsTitle');
    const content = document.getElementById('jobDetailsContent');
    const applyBtn = document.getElementById('jobDetailsApplyBtn');
    
    title.textContent = job.title;
    content.innerHTML = job.description;
    
    applyBtn.onclick = () => {
        closeModal('jobDetailsModal');
        setTimeout(() => openApplicationForm(jobId), 300);
    };
    
    modal.style.display = 'block';
    setTimeout(() => modal.classList.add('active'), 10);
}

// Open Application Form Modal
function openApplicationForm(jobId) {
    const job = jobData[jobId];
    if (!job) return;
    
    currentJobId = jobId;
    const modal = document.getElementById('applicationModal');
    const title = document.getElementById('applicationTitle');
    
    title.textContent = `Apply for ${job.title}`;
    
    // Set minimum date to today
    const availabilityDate = document.getElementById('availabilityDate');
    const today = new Date().toISOString().split('T')[0];
    availabilityDate.min = today;
    
    modal.style.display = 'block';
    setTimeout(() => modal.classList.add('active'), 10);
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        if (modalId === 'applicationModal') {
            resetApplicationForm();
        }
    }, 300);
}

// File Upload Handling
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('cvUpload');
    const fileUploadArea = document.querySelector('.file-upload-area');
    const filePreview = document.getElementById('filePreview');
    
    if (fileInput && fileUploadArea) {
        // Click to upload
        fileUploadArea.addEventListener('click', () => {
            fileInput.click();
        });
        
        // Drag and drop
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.classList.add('dragover');
        });
        
        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.classList.remove('dragover');
        });
        
        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileSelect(files[0]);
            }
        });
        
        // File input change
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileSelect(e.target.files[0]);
            }
        });
    }
});

// Handle File Selection
function handleFileSelect(file) {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
    }
    
    if (!allowedTypes.includes(file.type)) {
        alert('Only PDF, DOC, and DOCX files are allowed');
        return;
    }
    
    const fileInput = document.getElementById('cvUpload');
    const fileUploadArea = document.querySelector('.file-upload-area');
    const filePreview = document.getElementById('filePreview');
    const fileName = filePreview.querySelector('.file-name');
    
    // Create a new DataTransfer object to properly assign the file to the input
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    fileInput.files = dataTransfer.files;
    
    // Update the preview display
    if (fileName) {
        fileName.textContent = file.name;
    }
    
    if (fileUploadArea) {
        fileUploadArea.style.display = 'none';
    }
    
    if (filePreview) {
        filePreview.style.display = 'flex';
    }
}

// Remove File
function removeFile() {
    const fileInput = document.getElementById('cvUpload');
    const fileUploadArea = document.querySelector('.file-upload-area');
    const filePreview = document.getElementById('filePreview');
    
    fileInput.value = '';
    fileUploadArea.style.display = 'block';
    filePreview.style.display = 'none';
}

// Reset Application Form
function resetApplicationForm() {
    const form = document.getElementById('applicationForm');
    form.reset();
    removeFile();
    currentJobId = null;
}

// Form Submission - Delegated to robust application system
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('applicationForm');
    if (form) {
        // Check if robust application system is loaded
        if (typeof robustApp !== 'undefined') {
            console.log('✅ Robust application system detected - delegating form handling');
            // The robust system will handle form submission
            return;
        }
        
        // Fallback to basic handling if robust system not available
        console.log('⚠️ Using basic form submission as fallback');
        form.addEventListener('submit', handleFormSubmission);
    }
});

function handleFormSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const job = jobData[currentJobId];
    
    if (!job) {
        alert('Invalid job selection. Please try again.');
        return;
    }
    
    // If robust app is available, delegate to it
    if (typeof robustApp !== 'undefined' && robustApp.handleRobustSubmission) {
        return robustApp.handleRobustSubmission(e);
    }
    
    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'experience', 'education', 'expectedSalary', 'availabilityDate', 'cvUpload'];
    const missingFields = [];
    
    for (const field of requiredFields) {
        const value = formData.get(field);
        if (!value || (typeof value === 'string' && value.trim() === '')) {
            missingFields.push(field);
        }
    }
    
    if (missingFields.length > 0) {
        alert('Please fill in all required fields and upload your CV.');
        return;
    }
    
    // Create email content
    const emailData = {
        jobTitle: job.title,
        jobLocation: job.location,
        applicantName: `${formData.get('firstName')} ${formData.get('lastName')}`,
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        experience: formData.get('experience'),
        education: formData.get('education'),
        currentSalary: formData.get('currentSalary'),
        expectedSalary: formData.get('expectedSalary'),
        availabilityDate: formData.get('availabilityDate'),
        noticePeriod: formData.get('noticePeriod'),
        coverLetter: formData.get('coverLetter'),
        references: formData.get('references'),
        cvFile: formData.get('cvUpload')
    };
    
    // Simulate form submission (in a real application, this would send to a server)
    simulateFormSubmission(emailData);
}

function simulateFormSubmission(emailData) {
    // Show loading state
    const submitBtn = document.querySelector('#applicationForm button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Add debugging
    console.log('Attempting to submit application:', emailData);
    
    // Try multiple submission methods
    tryPHPSubmission(emailData, submitBtn, originalText)
        .catch(() => tryEmailJSSubmission(emailData, submitBtn, originalText))
        .catch(() => useMailtoFallback(emailData, submitBtn, originalText));
}

// Method 1: PHP Backend
function tryPHPSubmission(emailData, submitBtn, originalText) {
    return new Promise((resolve, reject) => {
        // Check if PHP backend is available
        fetch('submit-application.php', { method: 'HEAD' })
            .then(() => {
                console.log('PHP backend detected, attempting submission...');
                
                // Prepare form data for PHP backend
                const formData = new FormData();
                formData.append('firstName', emailData.applicantName.split(' ')[0]);
                formData.append('lastName', emailData.applicantName.split(' ').slice(1).join(' '));
                formData.append('email', emailData.email);
                formData.append('phone', emailData.phone);
                formData.append('address', emailData.address || '');
                formData.append('jobTitle', emailData.jobTitle);
                formData.append('experience', emailData.experience);
                formData.append('education', emailData.education);
                formData.append('currentSalary', emailData.currentSalary || '');
                formData.append('expectedSalary', emailData.expectedSalary);
                formData.append('availabilityDate', emailData.availabilityDate);
                formData.append('noticePeriod', emailData.noticePeriod || '');
                formData.append('coverLetter', emailData.coverLetter || '');
                formData.append('references', emailData.references || '');
                formData.append('cvUpload', emailData.cvFile);
                
                return fetch('submit-application.php', {
                    method: 'POST',
                    body: formData
                });
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                return response.json();
            })
            .then(data => {
                if (data.success) {
                    console.log('PHP submission successful');
                    showSuccessMessage(submitBtn, originalText);
                    resolve();
                } else {
                    throw new Error(data.error || 'PHP submission failed');
                }
            })
            .catch(error => {
                console.log('PHP submission failed:', error.message);
                reject(error);
            });
    });
}

// Method 2: EmailJS (Alternative service)
function tryEmailJSSubmission(emailData, submitBtn, originalText) {
    return new Promise((resolve, reject) => {
        console.log('Attempting EmailJS submission...');
        
        // Check if EmailJS is available (would need to be configured)
        if (typeof emailjs !== 'undefined') {
            const templateParams = {
                to_email: 'jobs@logico.co.sz',
                applicant_name: emailData.applicantName,
                job_title: emailData.jobTitle,
                email: emailData.email,
                phone: emailData.phone,
                experience: emailData.experience,
                education: emailData.education,
                expected_salary: emailData.expectedSalary,
                availability_date: emailData.availabilityDate,
                cover_letter: emailData.coverLetter || 'No cover letter provided',
                cv_filename: emailData.cvFile.name
            };
            
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                .then(() => {
                    console.log('EmailJS submission successful');
                    showSuccessMessage(submitBtn, originalText);
                    resolve();
                })
                .catch(error => {
                    console.log('EmailJS submission failed:', error);
                    reject(error);
                });
        } else {
            console.log('EmailJS not available');
            reject(new Error('EmailJS not configured'));
        }
    });
}

// Method 3: Mailto Fallback (Always works)
function useMailtoFallback(emailData, submitBtn, originalText) {
    console.log('Using mailto fallback...');
    
    const emailSubject = `Job Application: ${emailData.jobTitle} - ${emailData.applicantName}`;
    const emailBody = `
Dear Logico HR Team,

I am submitting my application for the ${emailData.jobTitle} position.

PERSONAL INFORMATION:
Name: ${emailData.applicantName}
Email: ${emailData.email}
Phone: ${emailData.phone}
Address: ${emailData.address || 'Not provided'}

PROFESSIONAL DETAILS:
Experience Level: ${emailData.experience}
Education: ${emailData.education}
Current Salary: ${emailData.currentSalary ? 'SZL ' + emailData.currentSalary : 'Not disclosed'}
Expected Salary: SZL ${emailData.expectedSalary}
Availability Date: ${emailData.availabilityDate}
Notice Period: ${emailData.noticePeriod || 'Not specified'}

COVER LETTER:
${emailData.coverLetter || 'I am interested in this position and look forward to discussing my qualifications with you.'}

REFERENCES:
${emailData.references || 'References available upon request'}

CV/RESUME:
I have attached my CV/Resume: ${emailData.cvFile.name} (${(emailData.cvFile.size / 1024 / 1024).toFixed(2)}MB)

Please note: This application was submitted through your website. I will send my CV as a separate attachment to this email.

Best regards,
${emailData.applicantName}
${emailData.email}
${emailData.phone}
    `.trim();
    
    // Create and trigger mailto link
    const mailtoLink = `mailto:jobs@logico.co.sz?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open in new window/tab
    const newWindow = window.open(mailtoLink, '_blank');
    
    // Reset button state
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    
    // Show instructions to user
    setTimeout(() => {
        closeModal('applicationModal');
        setTimeout(() => {
            showMailtoInstructions(emailData);
        }, 300);
    }, 1000);
}

// Show success message
function showSuccessMessage(submitBtn, originalText) {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    
    closeModal('applicationModal');
    setTimeout(() => {
        const successModal = document.getElementById('successModal');
        successModal.style.display = 'block';
        setTimeout(() => successModal.classList.add('active'), 10);
    }, 300);
}

// Show mailto instructions
function showMailtoInstructions(emailData) {
    // Create custom instruction modal
    const instructionModal = document.createElement('div');
    instructionModal.className = 'modal active';
    instructionModal.innerHTML = `
        <div class="modal-content success-modal">
            <div class="modal-body text-center">
                <div class="success-icon">📧</div>
                <h3>Email Application Ready!</h3>
                <p>Your email client should open with a pre-filled application. Please:</p>
                <ol style="text-align: left; margin: 20px 0;">
                    <li><strong>Attach your CV file:</strong> ${emailData.cvFile.name}</li>
                    <li><strong>Review the email content</strong></li>
                    <li><strong>Click Send</strong> in your email client</li>
                </ol>
                <p><strong>If the email doesn't open:</strong></p>
                <p>Please send your CV manually to: <strong>jobs@logico.co.sz</strong></p>
                <p>Subject: Job Application: ${emailData.jobTitle} - ${emailData.applicantName}</p>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="this.closest('.modal').remove()">Got it!</button>
                    <button class="btn btn-secondary" onclick="copyEmailDetails('${emailData.email}', '${emailData.jobTitle}', '${emailData.applicantName}')">Copy Email Details</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(instructionModal);
}

// Copy email details to clipboard
function copyEmailDetails(email, jobTitle, applicantName) {
    const emailContent = `
To: jobs@logico.co.sz
Subject: Job Application: ${jobTitle} - ${applicantName}

Dear Logico HR Team,

Please find my application for the ${jobTitle} position attached.

Best regards,
${applicantName}
${email}
    `.trim();
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(emailContent).then(() => {
            alert('Email details copied to clipboard!');
        }).catch(() => {
            showEmailDetails(emailContent);
        });
    } else {
        showEmailDetails(emailContent);
    }
}

// Show email details in a text area for manual copy
function showEmailDetails(content) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Email Details</h3>
                <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            </div>
            <div class="modal-body">
                <p>Copy the text below and paste it into your email client:</p>
                <textarea readonly style="width: 100%; height: 200px; margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">${content}</textarea>
                <button class="btn btn-primary" onclick="this.closest('.modal').remove()">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Enhanced debugging function
function debugApplicationSystem() {
    console.log('=== LOGICO APPLICATION SYSTEM DEBUG ===');
    
    // Check if all required elements exist
    const elements = {
        'Job Details Modal': document.getElementById('jobDetailsModal'),
        'Application Modal': document.getElementById('applicationModal'),
        'Success Modal': document.getElementById('successModal'),
        'Application Form': document.getElementById('applicationForm'),
        'CV Upload': document.getElementById('cvUpload')
    };
    
    console.log('DOM Elements Check:');
    Object.entries(elements).forEach(([name, element]) => {
        console.log(`${name}: ${element ? '✅ Found' : '❌ Missing'}`);
    });
    
    // Check if functions exist
    const functions = {
        'showJobDetails': typeof showJobDetails,
        'openApplicationForm': typeof openApplicationForm,
        'closeModal': typeof closeModal,
        'handleFormSubmission': typeof handleFormSubmission
    };
    
    console.log('Functions Check:');
    Object.entries(functions).forEach(([name, type]) => {
        console.log(`${name}: ${type === 'function' ? '✅ Available' : '❌ Missing'}`);
    });
    
    // Check job data
    console.log('Job Data Check:');
    if (typeof jobData === 'object') {
        console.log(`✅ Job data available with ${Object.keys(jobData).length} positions`);
        Object.keys(jobData).forEach(key => {
            console.log(`  - ${jobData[key].title}`);
        });
    } else {
        console.log('❌ Job data missing');
    }
    
    // Test backend connectivity
    console.log('Backend Connectivity Check:');
    fetch('submit-application.php', { method: 'HEAD' })
        .then(response => {
            console.log(`✅ PHP Backend: HTTP ${response.status} ${response.statusText}`);
        })
        .catch(error => {
            console.log(`❌ PHP Backend: ${error.message}`);
            console.log('ℹ️  Will use mailto fallback');
        });
    
    console.log('=== DEBUG COMPLETE ===');
}

// Make debug function globally available
window.debugApplicationSystem = debugApplicationSystem;

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (e.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            closeModal(activeModal.id);
        }
    }
});

// Add enhanced error handling for missing elements
document.addEventListener('DOMContentLoaded', function() {
    // Run a quick system check
    setTimeout(() => {
        try {
            debugApplicationSystem();
        } catch (error) {
            console.error('Debug system failed:', error);
        }
    }, 1000);
});
