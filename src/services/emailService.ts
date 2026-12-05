import emailjs from '@emailjs/browser';

/**
 * MT Production Official EmailJS Credentials
 * Embedded directly into the codebase so the inquiry and dispatch form works
 * out-of-the-box upon deployment (Netlify, Vercel, Cloud Run, etc.) without
 * creating or setting any environment variables.
 */
export const EMAILJS_CREDENTIALS = {
  serviceId: 'service_vlcz8wd',
  templateId: 'template_ji4zdno',
  publicKey: 'CaZI687yx7H4db3O5',
  recipientEmail: 'warriorsonu2@gmail.com',
} as const;

export const DEFAULT_EMAILJS_SERVICE_ID = EMAILJS_CREDENTIALS.serviceId;
export const DEFAULT_EMAILJS_TEMPLATE_ID = EMAILJS_CREDENTIALS.templateId;
export const DEFAULT_EMAILJS_PUBLIC_KEY = EMAILJS_CREDENTIALS.publicKey;
export const DEFAULT_RECIPIENT_EMAIL = EMAILJS_CREDENTIALS.recipientEmail;

/**
 * Active EmailJS Configuration:
 * Directly embeds the production credentials so no environment variables are required.
 */
export const EMAILJS_CONFIG = {
  serviceId: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_SERVICE_ID) || EMAILJS_CREDENTIALS.serviceId,
  templateId: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_TEMPLATE_ID) || EMAILJS_CREDENTIALS.templateId,
  publicKey: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_PUBLIC_KEY) || EMAILJS_CREDENTIALS.publicKey,
  recipientEmail: EMAILJS_CREDENTIALS.recipientEmail,
};

export interface InquiryFormData {
  name: string;
  email: string;
  inquiry_type: string;
  phone: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  inquiry_type?: string;
  phone?: string;
  message?: string;
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const PHONE_REGEX = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{5,18}$/;
const COOLDOWN_SECONDS = 15;
const RATE_LIMIT_STORAGE_KEY = 'mt_last_inquiry_submit_ts';

/**
 * Validates inquiry form inputs according to studio production specifications
 */
export function validateInquiryForm(data: InquiryFormData): {
  isValid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name or company name (min 2 characters).';
  }

  if (!data.email || !data.email.trim()) {
    errors.email = 'An email address is required so we can reply to your inquiry.';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please provide a valid email format (e.g., name@domain.com).';
  }

  if (data.phone && data.phone.trim()) {
    const cleanedPhone = data.phone.trim();
    if (!PHONE_REGEX.test(cleanedPhone) || cleanedPhone.replace(/\D/g, '').length < 6) {
      errors.phone = 'Please provide a valid telephone or WhatsApp contact number.';
    }
  }

  if (!data.inquiry_type || !data.inquiry_type.trim()) {
    errors.inquiry_type = 'Please select a primary inquiry classification.';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Please provide additional project details or inquiry context (min 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Enforces anti-spam checks:
 * 1. Honeypot check (hidden input filled by bot scripts)
 * 2. Rate limit cooldown between consecutive submissions to conserve quota
 */
export function checkSpamAndRateLimit(honeypotValue?: string): {
  allowed: boolean;
  reason?: string;
} {
  // 1. Honeypot check: humans will leave this field blank
  if (honeypotValue && honeypotValue.trim().length > 0) {
    return {
      allowed: false,
      reason: 'Automated submission blocked by spam filtering.',
    };
  }

  // 2. Client-side cooldown check
  try {
    const lastTimestamp = localStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (lastTimestamp) {
      const elapsedSeconds = (Date.now() - parseInt(lastTimestamp, 10)) / 1000;
      if (elapsedSeconds < COOLDOWN_SECONDS) {
        const remaining = Math.ceil(COOLDOWN_SECONDS - elapsedSeconds);
        return {
          allowed: false,
          reason: `Rate protection active. Please wait ${remaining}s before dispatching another inquiry.`,
        };
      }
    }
  } catch {
    // localStorage may be disabled in private/sandboxed iframe modes; ignore
  }

  return { allowed: true };
}

/**
 * Record successful submission timestamp to enforce cooldown
 */
export function recordSubmissionTimestamp(): void {
  try {
    localStorage.setItem(RATE_LIMIT_STORAGE_KEY, Date.now().toString());
  } catch {
    // ignore
  }
}

/**
 * Submits the inquiry form using EmailJS sendForm
 * Uses the exact template variables:
 * - name
 * - email
 * - inquiry_type
 * - phone
 * - message
 */
export async function sendInquiryForm(formElement: HTMLFormElement): Promise<{
  success: boolean;
  status?: number;
  text?: string;
  errorMessage?: string;
}> {
  const serviceId = EMAILJS_CONFIG.serviceId || DEFAULT_EMAILJS_SERVICE_ID;
  const templateId = EMAILJS_CONFIG.templateId || DEFAULT_EMAILJS_TEMPLATE_ID;
  const publicKey = EMAILJS_CONFIG.publicKey || DEFAULT_EMAILJS_PUBLIC_KEY;

  try {
    const response = await emailjs.sendForm(
      serviceId,
      templateId,
      formElement,
      {
        publicKey,
      }
    );

    // EmailJS returns status 200 and text 'OK' upon acceptance
    if (response.status === 200 || response.text === 'OK') {
      recordSubmissionTimestamp();
      return {
        success: true,
        status: response.status,
        text: response.text,
      };
    }

    return {
      success: false,
      status: response.status,
      text: response.text,
      errorMessage: `Service returned unexpected response: ${response.text || response.status}`,
    };
  } catch (error: any) {
    console.error('EmailJS submission error:', error);
    const detailedMessage =
      error?.text ||
      error?.message ||
      'Unable to connect to EmailJS service. Please verify network connectivity or dispatch directly via email.';

    return {
      success: false,
      errorMessage: detailedMessage,
    };
  }
}
