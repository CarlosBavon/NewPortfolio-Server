const nodemailer = require('nodemailer');
const { logger } = require('./logger');
const { getAdminContactTemplate, getUserReplyTemplate, getAdminBookingTemplate } = require('./emailTemplates');

const createTransporter = () => {
    if (process.env.EMAIL_SERVICE === 'gmail') {
        return nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    return nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.EMAIL_PORT || '587'),
        secure: process.env.EMAIL_SECURE === 'true',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
};

const sendEmail = async (options) => {
    try {
        const transporter = createTransporter();
        await transporter.verify();

        const info = await transporter.sendMail({
            from: `"BavDev Portfolio" <${process.env.EMAIL_USER}>`,
            to: options.email,
            subject: options.subject,
            html: options.html,
        });

        logger.info(`Email sent: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        logger.error('Email send error:', error);
        throw new Error(`Failed to send email: ${error.message}`);
    }
};

// Send admin notification for contact form
const sendAdminContactNotification = async (name, email, subject, message) => {
    const html = getAdminContactTemplate(name, email, subject, message);
    return sendEmail({
        email: process.env.ADMIN_EMAIL,
        subject: `Portfolio Contact: ${subject} from ${name}`,
        html,
    });
};

// Send auto-reply to user
const sendUserAcknowledgement = async (userEmail, userName) => {
    const html = getUserReplyTemplate(userName);
    return sendEmail({
        email: userEmail,
        subject: 'Thank you for reaching out - BavDev',
        html,
    });
};

// Send admin notification for booking
const sendAdminBookingNotification = async (booking) => {
    const html = getAdminBookingTemplate(booking);
    return sendEmail({
        email: process.env.ADMIN_EMAIL,
        subject: `New Booking: ${booking.service} from ${booking.name}`,
        html,
    });
};

module.exports = {
    sendEmail,
    sendAdminContactNotification,
    sendUserAcknowledgement,
    sendAdminBookingNotification,
};

