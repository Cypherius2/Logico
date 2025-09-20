// Job Application System for Logico Website
// Enhanced production version with stylish notifications

class LogicoApplicationSystem {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.verifyDependencies();
    }

    verifyDependencies() {
        // Check for required dependencies
        const dependencies = {
            'Job Data': typeof jobData !== 'undefined' && Object.keys(jobData).length > 0,
            'Application Modal': document.getElementById('applicationModal') !== null,
            'Application Form': document.getElementById('applicationForm') !== null,
            'CV Upload Element': document.getElementById('cvUpload') !== null
        };

        const missing = Object.entries(dependencies)
            .filter(([name, available]) => !available)
            .map(([name]) => name);

        if (missing.length > 0) {
            console.warn('Missing dependencies:', missing.join(', '));
        }
    }

    // Enhanced Notification System
    showNotification(message, type = 'info', title = null, duration = 5000) {
        // Remove any existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        // Set up notification content
        const content = document.createElement('div');
        content.className = 'notification-content';
        
        // Add icon based on type
        const iconMap = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: '💼'
        };
        
        const icon = document.createElement('div');
        icon.className = 'notification-icon';
        icon.textContent = iconMap[type] || iconMap.info;
        
        // Add text content
        const textContainer = document.createElement('div');
        textContainer.className = 'notification-text';
        
        if (title) {
            const titleEl = document.createElement('div');
            titleEl.className = 'notification-title';
            titleEl.textContent = title;
            textContainer.appendChild(titleEl);
        }
        
        const messageEl = document.createElement('div');
        messageEl.className = 'notification-message';
        messageEl.textContent = message;
        textContainer.appendChild(messageEl);
        
        // Add close button
        const closeButton = document.createElement('button');
        closeButton.className = 'notification-close';
        closeButton.innerHTML = '×';
        closeButton.onclick = () => this.hideNotification(notification);
        
        // Assemble notification
        content.appendChild(icon);
        content.appendChild(textContainer);
        content.appendChild(closeButton);
        notification.appendChild(content);
        
        // Add to document
        document.body.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto-hide after duration
        if (duration > 0) {
            setTimeout(() => {
                this.hideNotification(notification);
            }, duration);
        }
        
        return notification;
    }

    hideNotification(notification) {
        if (notification && notification.parentNode) {
            notification.classList.remove('show');
            notification.classList.add('slide-out');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }

    setupEventListeners() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.attachFormListener());
        } else {
            this.attachFormListener();
        }
    }

    attachFormListener() {
        const form = document.getElementById('applicationForm');
        if (form) {
            // Remove any existing listeners to prevent conflicts
            form.removeEventListener('submit', this.handleSubmission.bind(this));
            form.addEventListener('submit', this.handleSubmission.bind(this));
        }
    }

    async handleSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton ? submitButton.textContent : '';
        
        try {
            // Validate form
            if (!this.validateForm(form)) {
                return;
            }

            // Get job information
            const jobTitle = this.getCurrentJobTitle();
            
            // Disable submit button
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Sending...';
            }

            // Prepare form data
            const formData = new FormData(form);
            formData.append('jobTitle', jobTitle);

            // Submit to backend
            const response = await fetch('submit-application.php', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const result = await response.json();

            if (result.success) {
                // Show success notification
                this.showNotification(
                    'You will receive a confirmation email shortly.',
                    'success',
                    'Application Sent Successfully!',
                    6000
                );

                // Reset form and close modal after a delay
                setTimeout(() => {
                    form.reset();
                    this.resetFileUpload();
                    closeModal('applicationModal');
                }, 2000);

            } else {
                throw new Error(result.error || 'Failed to submit application');
            }

        } catch (error) {
            console.error('Application submission error:', error);
            this.showNotification(
                `${error.message}. Please contact HR at (+268) 2517 8000 for assistance.`,
                'error',
                'Submission Failed',
                8000
            );

        } finally {
            // Re-enable submit button
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }
        }
    }

    validateForm(form) {
        const requiredFields = [
            { id: 'firstName', name: 'First Name' },
            { id: 'lastName', name: 'Last Name' },
            { id: 'email', name: 'Email' },
            { id: 'phone', name: 'Phone' },
            { id: 'experience', name: 'Experience Level' },
            { id: 'education', name: 'Education Level' },
            { id: 'expectedSalary', name: 'Expected Salary' },
            { id: 'availabilityDate', name: 'Availability Date' },
            { id: 'cvUpload', name: 'CV Upload' }
        ];

        const missing = [];

        for (const field of requiredFields) {
            const element = form.querySelector(`#${field.id}`);
            if (!element || !element.value.trim()) {
                missing.push(field.name);
            }
        }

        // Special validation for file upload
        const fileInput = form.querySelector('#cvUpload');
        if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
            if (!missing.includes('CV Upload')) {
                missing.push('CV Upload');
            }
        }

        if (missing.length > 0) {
            this.showNotification(
                `Please fill in the following required fields: ${missing.join(', ')}`,
                'warning',
                'Missing Information',
                6000
            );
            return false;
        }

        // Validate email format
        const email = form.querySelector('#email').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showNotification(
                'Please enter a valid email address.',
                'warning',
                'Invalid Email Format',
                5000
            );
            return false;
        }

        // Validate file type and size
        const file = fileInput.files[0];
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!allowedTypes.includes(file.type)) {
            this.showNotification(
                'Please upload a PDF, DOC, or DOCX file.',
                'warning',
                'Invalid File Type',
                5000
            );
            return false;
        }

        if (file.size > maxSize) {
            this.showNotification(
                'Please upload a file smaller than 5MB.',
                'warning',
                'File Too Large',
                5000
            );
            return false;
        }

        return true;
    }

    getCurrentJobTitle() {
        // Try to get job title from current job ID
        if (window.currentJobId && window.jobData && window.jobData[window.currentJobId]) {
            return window.jobData[window.currentJobId].title;
        }
        
        // Try to get from application modal title
        const modalTitle = document.getElementById('applicationTitle');
        if (modalTitle) {
            const titleText = modalTitle.textContent;
            const match = titleText.match(/Apply for (.+)/);
            if (match) {
                return match[1];
            }
        }
        
        return 'Unknown Position';
    }

    resetFileUpload() {
        const fileInput = document.getElementById('cvUpload');
        const fileUploadArea = document.querySelector('.file-upload-area');
        const filePreview = document.getElementById('filePreview');
        
        if (fileInput) fileInput.value = '';
        if (fileUploadArea) fileUploadArea.style.display = 'block';
        if (filePreview) filePreview.style.display = 'none';
    }
}

// Initialize the application system
const applicationSystem = new LogicoApplicationSystem();

// Make it globally available
window.applicationSystem = applicationSystem;

// Ensure global functions are available for compatibility
window.ensureGlobalFunctions = function() {
    // Backup job data if not available
    if (typeof window.jobData === 'undefined') {
        console.warn('Primary job data not found, using backup system');
        window.jobData = {
            'debtors-manager': { title: 'Debtor\'s Manager', location: 'Matsapha' },
            'sales-manager': { title: 'Sales Manager', location: 'Matsapha' },
            'warehouse-supervisor': { title: 'Warehouse Supervisor', location: 'Matsapha' },
            'marketing-coordinator': { title: 'Marketing Coordinator', location: 'Matsapha' }
        };
    }

    // Backup currentJobId if not available
    if (typeof window.currentJobId === 'undefined') {
        window.currentJobId = null;
    }

    // Backup closeModal function if not available
    if (typeof window.closeModal === 'undefined') {
        window.closeModal = function(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('active');
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 300);
            }
        };
    }
};

// Call the function to ensure globals are available
window.ensureGlobalFunctions();

// Simple initialization
console.log('✅ Logico Application System Ready');
