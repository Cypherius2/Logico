<?php
/**
 * Job Application Form Handler for Logico Website with PHPMailer
 * 
 * This script handles job application form submissions and sends emails
 * using PHPMailer for better delivery reliability.
 */

header('Content-Type: application/json');

// Enable CORS for local development
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

// Import PHPMailer classes
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Load Composer's autoloader (if using Composer) or include PHPMailer files directly
if (file_exists('vendor/autoload.php')) {
    require 'vendor/autoload.php';
} else {
    // Alternative: Include PHPMailer files directly if not using Composer
    // You would need to download PHPMailer and place it in a 'PHPMailer' folder
    if (file_exists('PHPMailer/Exception.php')) {
        require_once 'PHPMailer/Exception.php';
        require_once 'PHPMailer/PHPMailer.php';
        require_once 'PHPMailer/SMTP.php';
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

try {
    // Validate required fields
    $required_fields = ['firstName', 'lastName', 'email', 'phone', 'jobTitle', 'experience', 'education', 'expectedSalary', 'availabilityDate'];
    $missing_fields = [];
    
    foreach ($required_fields as $field) {
        if (!isset($_POST[$field]) || empty(trim($_POST[$field]))) {
            $missing_fields[] = $field;
        }
    }
    
    if (!empty($missing_fields)) {
        throw new Exception('Missing required fields: ' . implode(', ', $missing_fields));
    }
    
    // Validate file upload
    if (!isset($_FILES['cvUpload']) || $_FILES['cvUpload']['error'] !== UPLOAD_ERR_OK) {
        throw new Exception('CV upload is required');
    }
    
    $file = $_FILES['cvUpload'];
    $allowed_types = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    $max_size = 5 * 1024 * 1024; // 5MB
    
    if (!in_array($file['type'], $allowed_types)) {
        throw new Exception('Invalid file type. Only PDF, DOC, and DOCX files are allowed');
    }
    
    if ($file['size'] > $max_size) {
        throw new Exception('File size too large. Maximum 5MB allowed');
    }
    
    // Create uploads directory if it doesn't exist
    $upload_dir = 'uploads/cv/';
    if (!file_exists($upload_dir)) {
        mkdir($upload_dir, 0755, true);
    }
    
    // Generate unique filename
    $file_extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $safe_filename = sanitize_filename($_POST['firstName'] . '_' . $_POST['lastName'] . '_CV_' . date('Y-m-d_H-i-s') . '.' . $file_extension);
    $upload_path = $upload_dir . $safe_filename;
    
    // Move uploaded file
    if (!move_uploaded_file($file['tmp_name'], $upload_path)) {
        throw new Exception('Failed to save uploaded file');
    }
    
    // Prepare email content
    $applicant_name = trim($_POST['firstName']) . ' ' . trim($_POST['lastName']);
    $job_title = trim($_POST['jobTitle']);
    
    $email_subject = "Job Application: {$job_title} - {$applicant_name}";
    
    $email_body = generate_email_html([
        'applicant_name' => $applicant_name,
        'job_title' => $job_title,
        'email' => trim($_POST['email']),
        'phone' => trim($_POST['phone']),
        'address' => trim($_POST['address'] ?? ''),
        'experience' => trim($_POST['experience']),
        'education' => trim($_POST['education']),
        'current_salary' => trim($_POST['currentSalary'] ?? ''),
        'expected_salary' => trim($_POST['expectedSalary']),
        'availability_date' => trim($_POST['availabilityDate']),
        'notice_period' => trim($_POST['noticePeriod'] ?? 'Immediate'),
        'cover_letter' => trim($_POST['coverLetter'] ?? ''),
        'references' => trim($_POST['references'] ?? ''),
        'cv_filename' => $safe_filename
    ]);
    
    // Check if PHPMailer is available
    if (class_exists('PHPMailer\PHPMailer\PHPMailer')) {
        // Use PHPMailer
        $mail = new PHPMailer(true);
        
        try {
            // Server settings for Gmail SMTP
            $mail->isSMTP();
            $mail->Host       = 'smtp.gmail.com'; // Gmail SMTP server
            $mail->SMTPAuth   = true;
            $mail->Username   = 'mrcypher68@gmail.com'; // SMTP username
            $mail->Password   = 'cixe iljh dpvl grml'; // App password for Gmail
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port       = 587;
            
            // Recipients
            $mail->setFrom('mrcypher68@gmail.com', 'Logico HR System');
            $mail->addAddress('vuyo.mazibuko@outlook.com', 'Vuyo Mazibuko - HR');
            $mail->addReplyTo(trim($_POST['email']), $applicant_name);
            
            // Attachments
            $mail->addAttachment($upload_path, $applicant_name . '_CV.' . $file_extension);
            
            // Content
            $mail->isHTML(true);
            $mail->Subject = $email_subject;
            $mail->Body    = $email_body;
            $mail->AltBody = strip_tags($email_body); // Plain text version
            
            $mail->send();
            
            // Send confirmation email to applicant
            send_confirmation_email_phpmailer($_POST['email'], $applicant_name, $job_title);
            
            echo json_encode([
                'success' => true,
                'message' => 'Application submitted successfully via PHPMailer',
                'filename' => $safe_filename,
                'method' => 'phpmailer'
            ]);
            
        } catch (Exception $e) {
            throw new Exception("PHPMailer Error: {$mail->ErrorInfo}");
        }
        
    } else {
        // Fallback to PHP mail() function
        $to = 'vuyo.mazibuko@outlook.com';
        $headers = "MIME-Version: 1.0" . "\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
        $headers .= "From: Logico HR System <mrcypher68@gmail.com>" . "\r\n";
        $headers .= "Reply-To: " . trim($_POST['email']) . "\r\n";
        
        if (mail($to, $email_subject, $email_body, $headers)) {
            // Send confirmation email to applicant
            send_confirmation_email($_POST['email'], $applicant_name, $job_title);
            
            echo json_encode([
                'success' => true,
                'message' => 'Application submitted successfully via mail()',
                'filename' => $safe_filename,
                'method' => 'mail'
            ]);
        } else {
            throw new Exception('Failed to send email via mail() function');
        }
    }
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'error' => $e->getMessage()
    ]);
}

function sanitize_filename($filename) {
    return preg_replace('/[^a-zA-Z0-9\._-]/', '_', $filename);
}

function generate_email_html($data) {
    return "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 800px; margin: 0 auto; background: white; }
            .header { background: linear-gradient(135deg, #1E40AF, #3B82F6); color: white; padding: 30px 20px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; font-weight: 300; }
            .content { padding: 30px; }
            .section { margin-bottom: 25px; }
            .section-title { color: #1E40AF; font-size: 18px; font-weight: 600; margin-bottom: 15px; 
                           border-bottom: 2px solid #1E40AF; padding-bottom: 8px; display: inline-block; }
            .info-grid { display: grid; grid-template-columns: 200px 1fr; gap: 10px; margin-bottom: 15px; }
            .label { font-weight: 600; color: #555; }
            .value { color: #333; }
            .cover-letter { background: #f8f9fa; padding: 20px; border-left: 4px solid #1E40AF; border-radius: 4px; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; color: #666; }
            .badge { background: #1E40AF; color: white; padding: 4px 8px; border-radius: 12px; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>🎯 New Job Application</h1>
                <p style='margin: 10px 0 0 0; opacity: 0.9;'>Logico Career Portal</p>
            </div>
            
            <div class='content'>
                <div class='section'>
                    <div class='section-title'>📋 Position Details</div>
                    <div class='info-grid'>
                        <span class='label'>Job Title:</span>
                        <span class='value'><strong>{$data['job_title']}</strong> <span class='badge'>New Application</span></span>
                        <span class='label'>Application Date:</span>
                        <span class='value'>" . date('Y-m-d H:i:s') . "</span>
                    </div>
                </div>
                
                <div class='section'>
                    <div class='section-title'>👤 Personal Information</div>
                    <div class='info-grid'>
                        <span class='label'>Full Name:</span>
                        <span class='value'><strong>{$data['applicant_name']}</strong></span>
                        <span class='label'>Email:</span>
                        <span class='value'>{$data['email']}</span>
                        <span class='label'>Phone:</span>
                        <span class='value'>{$data['phone']}</span>
                        <span class='label'>Address:</span>
                        <span class='value'>" . ($data['address'] ?: 'Not provided') . "</span>
                    </div>
                </div>
                
                <div class='section'>
                    <div class='section-title'>💼 Professional Background</div>
                    <div class='info-grid'>
                        <span class='label'>Experience Level:</span>
                        <span class='value'>{$data['experience']} years</span>
                        <span class='label'>Education:</span>
                        <span class='value'>{$data['education']}</span>
                        <span class='label'>Current Salary:</span>
                        <span class='value'>" . ($data['current_salary'] ? 'SZL ' . number_format($data['current_salary']) : 'Not disclosed') . "</span>
                        <span class='label'>Expected Salary:</span>
                        <span class='value'><strong>SZL " . number_format($data['expected_salary']) . "</strong></span>
                        <span class='label'>Availability Date:</span>
                        <span class='value'>{$data['availability_date']}</span>
                        <span class='label'>Notice Period:</span>
                        <span class='value'>{$data['notice_period']}</span>
                    </div>
                </div>";
                
    if (!empty($data['cover_letter'])) {
        $email_body .= "
                <div class='section'>
                    <div class='section-title'>✍️ Cover Letter</div>
                    <div class='cover-letter'>" . nl2br(htmlspecialchars($data['cover_letter'])) . "</div>
                </div>";
    }
    
    if (!empty($data['references'])) {
        $email_body .= "
                <div class='section'>
                    <div class='section-title'>📞 References</div>
                    <div class='cover-letter'>" . nl2br(htmlspecialchars($data['references'])) . "</div>
                </div>";
    }
    
    $email_body .= "
                <div class='section'>
                    <div class='section-title'>📎 Attached Documents</div>
                    <div class='info-grid'>
                        <span class='label'>CV/Resume:</span>
                        <span class='value'><strong>{$data['cv_filename']}</strong></span>
                    </div>
                </div>
            </div>
            
            <div class='footer'>
                <p><strong>📧 Application submitted through Logico website career portal</strong></p>
                <p>Please review this application and contact the candidate if they meet the position requirements.</p>
                <p style='margin-top: 15px;'>
                    <strong>Logico</strong> - Eswatini's Leading FMCG Distributor<br>
                    <em>Proud, Progressive & Passionate People</em>
                </p>
            </div>
        </div>
    </body>
    </html>";
    
    return $email_body;
}

function send_confirmation_email($email, $name, $job_title) {
    $subject = "✅ Application Received - {$job_title} Position at Logico";
    $body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; background: white; }
            .header { background: linear-gradient(135deg, #10B981, #059669); color: white; padding: 30px 20px; text-align: center; }
            .content { padding: 30px 20px; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; color: #666; }
            .success-badge { background: #10B981; color: white; padding: 8px 16px; border-radius: 20px; display: inline-block; margin: 10px 0; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>🎉 Application Received!</h1>
                <div class='success-badge'>✅ Successfully Submitted</div>
            </div>
            
            <div class='content'>
                <p>Dear <strong>{$name}</strong>,</p>
                
                <p>Thank you for your interest in the <strong>{$job_title}</strong> position at Logico! 🎯</p>
                
                <p>✅ <strong>Your application has been successfully received and will be reviewed by our HR team.</strong></p>
                
                <p><strong>📋 Application Summary:</strong></p>
                <ul style='background: #f8f9fa; padding: 20px; border-radius: 8px;'>
                    <li><strong>Position:</strong> {$job_title}</li>
                    <li><strong>Submitted:</strong> " . date('Y-m-d H:i:s') . "</li>
                    <li><strong>Status:</strong> <span style='color: #10B981; font-weight: bold;'>Under Review</span></li>
                </ul>
                
                <p><strong>🕐 What happens next?</strong></p>
                <ol>
                    <li>Our HR team will review your application (2-3 business days)</li>
                    <li>If you meet our requirements, we'll contact you for an interview</li>
                    <li>We'll keep you updated throughout the process</li>
                </ol>
                
                <p>📞 <strong>Questions?</strong> Contact us at <a href='mailto:vuyo.mazibuko@outlook.com'>vuyo.mazibuko@outlook.com</a> or (+268) 2517 8000</p>
                
                <p>Thank you for considering Logico as your next career opportunity! 🚀</p>
                
                <p>Best regards,<br>
                <strong>Vuyo Mazibuko</strong><br>
                HR Manager, Logico<br>
                <em>Proud, Progressive & Passionate People</em></p>
            </div>
            
            <div class='footer'>
                <p><strong>Logico</strong> - Eswatini's Leading FMCG Distributor</p>
                <p>Plot 764 King Mswati III Ave, Matsapha M202, Eswatini</p>
            </div>
        </div>
    </body>
    </html>";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: Logico HR <mrcypher68@gmail.com>" . "\r\n";
    
    mail($email, $subject, $body, $headers);
}

function send_confirmation_email_phpmailer($email, $name, $job_title) {
    if (!class_exists('PHPMailer\PHPMailer\PHPMailer')) {
        return send_confirmation_email($email, $name, $job_title);
    }
    
    $mail = new PHPMailer(true);
    
    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'mrcypher68@gmail.com';
        $mail->Password   = 'cixe iljh dpvl grml';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;
        
        $mail->setFrom('mrcypher68@gmail.com', 'Logico HR');
        $mail->addAddress($email, $name);
        
        $mail->isHTML(true);
        $mail->Subject = "✅ Application Received - {$job_title} Position at Logico";
        $mail->Body = send_confirmation_email($email, $name, $job_title);
        
        $mail->send();
    } catch (Exception $e) {
        // Fallback to regular mail if PHPMailer fails
        send_confirmation_email($email, $name, $job_title);
    }
}
?>
