const nodemailer = require('nodemailer');

// ============================================================================
// SYRA EMAIL SERVICE
// Premium branded email delivery using Nodemailer
// ============================================================================

// Email configuration from environment variables
const EMAIL_CONFIG = {
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    // Handle self-signed certificates in development
    tls: {
        rejectUnauthorized: false
    }
};

// Create reusable transporter
let transporter = null;

const getTransporter = () => {
    // Always create fresh transporter to pick up latest config
    if (!transporter) {
        transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.EMAIL_PORT) || 587,
            secure: process.env.EMAIL_SECURE === 'true',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            },
            tls: {
                rejectUnauthorized: false
            }
        });
    }
    return transporter;
};

// SYRA Brand Colors
const BRAND = {
    red: '#FF0000',
    black: '#000000',
    white: '#FFFFFF',
    gray: '#666666',
    lightGray: '#F5F5F5'
};

// Base HTML Email Template
const createEmailTemplate = ({ title, preheader, heroText, bodyContent, ctaText, ctaLink }) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <!--[if mso]>
    <style type="text/css">
        body, table, td {font-family: Arial, Helvetica, sans-serif !important;}
    </style>
    <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: ${BRAND.lightGray}; font-family: 'Helvetica Neue', Arial, sans-serif;">
    <!-- Preheader text (hidden but shows in email preview) -->
    <div style="display: none; max-height: 0; overflow: hidden;">
        ${preheader}
    </div>
    
    <!-- Main Container -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: ${BRAND.lightGray};">
        <tr>
            <td align="center" style="padding: 40px 20px;">
                <!-- Email Card -->
                <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="background-color: ${BRAND.white}; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                    
                    <!-- Header with Logo -->
                    <tr>
                        <td align="center" style="padding: 40px 40px 30px; background-color: ${BRAND.white};">
                            <!-- SYRA Logo -->
                            <table role="presentation" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td style="font-size: 36px; font-weight: 900; letter-spacing: -2px; color: ${BRAND.black};">
                                        SYRA
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Red Accent Bar -->
                    <tr>
                        <td style="height: 4px; background: linear-gradient(90deg, ${BRAND.red} 0%, ${BRAND.red} 100%);"></td>
                    </tr>
                    
                    <!-- Hero Section -->
                    <tr>
                        <td align="center" style="padding: 50px 40px 30px;">
                            <h1 style="margin: 0; font-size: 28px; font-weight: 800; color: ${BRAND.black}; text-transform: uppercase; letter-spacing: 2px; line-height: 1.3;">
                                ${heroText}
                            </h1>
                        </td>
                    </tr>
                    
                    <!-- Body Content -->
                    <tr>
                        <td align="center" style="padding: 0 40px 40px;">
                            <p style="margin: 0; font-size: 16px; line-height: 1.7; color: ${BRAND.gray}; max-width: 480px;">
                                ${bodyContent}
                            </p>
                        </td>
                    </tr>
                    
                    <!-- CTA Button -->
                    ${ctaText ? `
                    <tr>
                        <td align="center" style="padding: 0 40px 50px;">
                            <table role="presentation" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td style="border-radius: 50px; background-color: ${BRAND.red};">
                                        <a href="${ctaLink}" target="_blank" style="display: inline-block; padding: 16px 40px; font-size: 14px; font-weight: 700; color: ${BRAND.white}; text-decoration: none; text-transform: uppercase; letter-spacing: 2px;">
                                            ${ctaText}
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    ` : ''}
                    
                    <!-- Tagline -->
                    <tr>
                        <td align="center" style="padding: 30px 40px; background-color: ${BRAND.black};">
                            <p style="margin: 0; font-size: 14px; font-weight: 600; color: ${BRAND.white}; text-transform: uppercase; letter-spacing: 3px;">
                                Strive for Greatness
                            </p>
                        </td>
                    </tr>
                    
                </table>
                
                <!-- Footer -->
                <table role="presentation" width="600" cellspacing="0" cellpadding="0">
                    <tr>
                        <td align="center" style="padding: 30px 20px;">
                            <p style="margin: 0 0 10px; font-size: 12px; color: ${BRAND.gray};">
                                © ${new Date().getFullYear()} SYRA. All rights reserved.
                            </p>
                            <p style="margin: 0; font-size: 12px; color: ${BRAND.gray};">
                                You're receiving this email because you're part of the SYRA Tribe.
                            </p>
                        </td>
                    </tr>
                </table>
                
            </td>
        </tr>
    </table>
</body>
</html>
    `.trim();
};

// ============================================================================
// EMAIL TEMPLATES
// ============================================================================

/**
 * Welcome email for new signups
 */
const getWelcomeEmailTemplate = (firstName) => {
    const name = firstName || 'Champion';
    return createEmailTemplate({
        title: 'Welcome to SYRA',
        preheader: `Welcome to the tribe, ${name}! Your journey to greatness starts now.`,
        heroText: `Welcome to the Tribe, ${name}`,
        bodyContent: `
            Thank you for joining SYRA. You've just taken the first step toward defining your journey.
            <br><br>
            At SYRA, we believe in pushing boundaries, embracing challenges, and striving for excellence. 
            Whether you're in <strong>Gym Mode</strong>, <strong>Street Mode</strong>, or <strong>Chill Mode</strong> — we've got you covered.
            <br><br>
            <strong style="color: ${BRAND.red};">Leap into the tribe. Your progress defines you.</strong>
        `,
        ctaText: 'Shop Now',
        ctaLink: 'http://localhost:8080/'
    });
};

/**
 * Login notification email
 */
const getLoginEmailTemplate = (firstName) => {
    const name = firstName || 'Champion';
    return createEmailTemplate({
        title: "You're Back - SYRA",
        preheader: `Welcome back, ${name}! Continue your journey with SYRA.`,
        heroText: `You're Back in the Tribe`,
        bodyContent: `
            Hey ${name}, great to see you again!
            <br><br>
            Thank you for logging in. Your dedication to the grind is what sets you apart. 
            Continue your progress and leap into your next mode.
            <br><br>
            <strong style="color: ${BRAND.red};">New drops are waiting. Don't miss out.</strong>
        `,
        ctaText: 'View New Arrivals',
        ctaLink: 'http://localhost:8080/'
    });
};

/**
 * Order confirmation email
 */
const getOrderConfirmationTemplate = (orderNumber, total, firstName) => {
    const name = firstName || 'Champion';
    return createEmailTemplate({
        title: 'Order Confirmed - SYRA',
        preheader: `Your SYRA order ${orderNumber} is confirmed!`,
        heroText: 'Order Confirmed',
        bodyContent: `
            Thanks for your order, ${name}!
            <br><br>
            <strong>Order Number:</strong> <span style="color: ${BRAND.red}; font-family: monospace;">${orderNumber}</span>
            <br>
            <strong>Total:</strong> ₹${total.toLocaleString('en-IN')}
            <br><br>
            We're preparing your order and you'll receive a shipping confirmation soon. 
            Your journey with SYRA continues.
        `,
        ctaText: 'Track Order',
        ctaLink: `http://localhost:8080/orders/${orderNumber}`
    });
};

/**
 * Test email template
 */
const getTestEmailTemplate = () => {
    return createEmailTemplate({
        title: 'SYRA Email Test',
        preheader: 'This is a test email from SYRA',
        heroText: 'Email System Active',
        bodyContent: `
            This is a test email to verify the SYRA email delivery system is working correctly.
            <br><br>
            <strong>Timestamp:</strong> ${new Date().toISOString()}
            <br><br>
            If you received this, the email configuration is correct!
        `,
        ctaText: 'Visit SYRA',
        ctaLink: 'http://localhost:8080/'
    });
};

// ============================================================================
// EMAIL SENDING FUNCTIONS
// ============================================================================

/**
 * Send an email (async, non-blocking)
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} html - HTML content
 * @returns {Promise<{success: boolean, messageId?: string, error?: string}>}
 */
const sendEmail = async (to, subject, html) => {
    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('[Mail] Email not configured. Skipping email to:', to);
        return { success: false, error: 'Email not configured' };
    }

    try {
        const transporter = getTransporter();

        const mailOptions = {
            from: `"SYRA" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('[Mail] Email sent successfully:', info.messageId, 'to:', to);

        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('[Mail] Error sending email:', error.message);
        return { success: false, error: error.message };
    }
};

/**
 * Send welcome email (non-blocking)
 */
const sendWelcomeEmail = (email, firstName) => {
    const html = getWelcomeEmailTemplate(firstName);
    // Fire and forget - don't await
    sendEmail(email, 'Welcome to the SYRA Tribe 🚀', html)
        .then(result => {
            if (!result.success) {
                console.log('[Mail] Welcome email failed:', result.error);
            }
        })
        .catch(err => console.error('[Mail] Welcome email error:', err.message));
};

/**
 * Send login notification email (non-blocking)
 */
const sendLoginEmail = (email, firstName) => {
    const html = getLoginEmailTemplate(firstName);
    // Fire and forget - don't await
    sendEmail(email, "You're Back in the Tribe", html)
        .then(result => {
            if (!result.success) {
                console.log('[Mail] Login email failed:', result.error);
            }
        })
        .catch(err => console.error('[Mail] Login email error:', err.message));
};

/**
 * Send order confirmation email (non-blocking)
 */
const sendOrderConfirmationEmail = (email, orderNumber, total, firstName) => {
    const html = getOrderConfirmationTemplate(orderNumber, total, firstName);
    // Fire and forget - don't await
    sendEmail(email, `Order Confirmed: ${orderNumber}`, html)
        .then(result => {
            if (!result.success) {
                console.log('[Mail] Order email failed:', result.error);
            }
        })
        .catch(err => console.error('[Mail] Order email error:', err.message));
};

/**
 * Send test email (awaited for verification)
 */
const sendTestEmail = async (to) => {
    const html = getTestEmailTemplate();
    return await sendEmail(to, 'SYRA Email System Test ✓', html);
};

/**
 * Verify email configuration
 */
const verifyEmailConfig = async () => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('[Mail] ⚠️  Email not configured. Set EMAIL_USER and EMAIL_PASS in .env');
        return false;
    }

    try {
        const transporter = getTransporter();
        await transporter.verify();
        console.log('[Mail] ✅ Email configuration verified');
        return true;
    } catch (error) {
        console.error('[Mail] ❌ Email configuration error:', error.message);
        return false;
    }
};

module.exports = {
    sendEmail,
    sendWelcomeEmail,
    sendLoginEmail,
    sendOrderConfirmationEmail,
    sendTestEmail,
    verifyEmailConfig,
    getWelcomeEmailTemplate,
    getLoginEmailTemplate,
    getOrderConfirmationTemplate
};
