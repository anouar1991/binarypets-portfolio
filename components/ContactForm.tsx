"use client";

import { useState, FormEvent, ChangeEvent, FocusEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

/** Submission state machine: idle → submitting → success/error */
type SubmissionState = "idle" | "submitting" | "success" | "error";

interface ContactFormProps {
  /** Callback when form is submitted with valid data */
  onSubmit?: (data: ContactFormData) => void | Promise<void>;
  /** Additional CSS classes for the form container */
  className?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Contact form component with client-side validation.
 * Features:
 * - Name, email, company (optional), and message fields
 * - Real-time email format validation
 * - Error message display with accessible ARIA attributes
 * - Submit button disabled when form is invalid
 *
 * @example
 * <ContactForm onSubmit={(data) => console.log(data)} />
 */
export default function ContactForm({
  onSubmit,
  className = "",
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  /**
   * Validate email format using RFC 5322 simplified pattern
   */
  function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate all form fields and return errors object
   */
  function validateForm(): FormErrors {
    const newErrors: FormErrors = {};

    // Name validation - required, minimum 2 characters
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation - required and valid format
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Message validation - required, minimum 10 characters
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  }

  /**
   * Handle input field changes
   */
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field if it was touched and now valid
    if (touched[name]) {
      const updatedData = { ...formData, [name]: value };
      const tempErrors = validateFormField(name, value, updatedData);
      const fieldKey = name as keyof FormErrors;
      setErrors((prev) => ({ ...prev, [fieldKey]: tempErrors[fieldKey] }));
    }
  }

  /**
   * Validate a single field
   */
  function validateFormField(
    fieldName: string,
    value: string,
    data: ContactFormData
  ): FormErrors {
    const fieldErrors: FormErrors = {};

    switch (fieldName) {
      case "name":
        if (!value.trim()) {
          fieldErrors.name = "Name is required";
        } else if (value.trim().length < 2) {
          fieldErrors.name = "Name must be at least 2 characters";
        }
        break;
      case "email":
        if (!value.trim()) {
          fieldErrors.email = "Email is required";
        } else if (!isValidEmail(value)) {
          fieldErrors.email = "Please enter a valid email address";
        }
        break;
      case "message":
        if (!value.trim()) {
          fieldErrors.message = "Message is required";
        } else if (value.trim().length < 10) {
          fieldErrors.message = "Message must be at least 10 characters";
        }
        break;
    }

    return fieldErrors;
  }

  /**
   * Handle field blur - mark as touched and validate
   */
  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Validate this field on blur
    const fieldErrors = validateFormField(name, formData[name as keyof ContactFormData], formData);
    setErrors((prev) => ({ ...prev, ...fieldErrors }));
  }

  /**
   * Reset form to initial state
   */
  function resetForm() {
    setFormData({ name: "", email: "", company: "", message: "" });
    setErrors({});
    setTouched({});
    setSubmissionState("idle");
    setErrorMessage("");
  }

  /**
   * Handle form submission with state management
   */
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ name: true, email: true, message: true });

    // Validate all fields
    const validationErrors = validateForm();
    setErrors(validationErrors);

    // If errors, don't proceed
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Begin submission
    setSubmissionState("submitting");
    setErrorMessage("");

    try {
      // Call onSubmit callback if provided
      if (onSubmit) {
        await onSubmit(formData);
      }

      // Simulate network delay for demo purposes (only if no callback)
      if (!onSubmit) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Success - transition to success state and reset form
      setSubmissionState("success");

      // Reset form after showing success briefly
      setTimeout(() => {
        resetForm();
      }, 3000);
    } catch (err) {
      // Handle submission error
      setSubmissionState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  /**
   * Check if form is valid for submission
   */
  const isFormValid =
    formData.name.trim().length >= 2 &&
    isValidEmail(formData.email) &&
    formData.message.trim().length >= 10;

  return (
    <form onSubmit={handleSubmit} className={`space-y-5 ${className}`}>
      {/* Name field */}
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-mono text-white/80 mb-1.5"
        >
          Name <span className="text-coral">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.name && !!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`w-full bg-space-blue-200/50 border rounded-lg px-4 py-2.5 text-white placeholder-white/40 font-sans text-sm focus:outline-none focus:ring-1 transition-colors ${
            touched.name && errors.name
              ? "border-coral/60 focus:border-coral focus:ring-coral/30"
              : "border-white/10 focus:border-electric-cyan/50 focus:ring-electric-cyan/30"
          }`}
          placeholder="Your name"
        />
        <ErrorMessage id="name-error" message={errors.name} show={touched.name && !!errors.name} />
      </div>

      {/* Email field */}
      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-mono text-white/80 mb-1.5"
        >
          Email <span className="text-coral">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`w-full bg-space-blue-200/50 border rounded-lg px-4 py-2.5 text-white placeholder-white/40 font-sans text-sm focus:outline-none focus:ring-1 transition-colors ${
            touched.email && errors.email
              ? "border-coral/60 focus:border-coral focus:ring-coral/30"
              : "border-white/10 focus:border-electric-cyan/50 focus:ring-electric-cyan/30"
          }`}
          placeholder="you@example.com"
        />
        <ErrorMessage id="email-error" message={errors.email} show={touched.email && !!errors.email} />
      </div>

      {/* Company field (optional) */}
      <div>
        <label
          htmlFor="contact-company"
          className="block text-sm font-mono text-white/80 mb-1.5"
        >
          Company <span className="text-white/40">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          value={formData.company}
          onChange={handleChange}
          className="w-full bg-space-blue-200/50 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/40 font-sans text-sm focus:outline-none focus:border-electric-cyan/50 focus:ring-1 focus:ring-electric-cyan/30 transition-colors"
          placeholder="Your company"
        />
      </div>

      {/* Message field */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-mono text-white/80 mb-1.5"
        >
          Message <span className="text-coral">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={4}
          aria-invalid={touched.message && !!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`w-full bg-space-blue-200/50 border rounded-lg px-4 py-2.5 text-white placeholder-white/40 font-sans text-sm focus:outline-none focus:ring-1 transition-colors resize-none ${
            touched.message && errors.message
              ? "border-coral/60 focus:border-coral focus:ring-coral/30"
              : "border-white/10 focus:border-electric-cyan/50 focus:ring-electric-cyan/30"
          }`}
          placeholder="Tell us about your project..."
        />
        <ErrorMessage id="message-error" message={errors.message} show={touched.message && !!errors.message} />
      </div>

      {/* Submission error message */}
      <AnimatePresence>
        {submissionState === "error" && errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-3 bg-coral/20 border border-coral/40 rounded-lg"
          >
            <p className="text-sm font-sans text-coral">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success message */}
      <AnimatePresence>
        {submissionState === "success" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-4 bg-electric-cyan/20 border border-electric-cyan/40 rounded-lg text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <svg className="w-5 h-5 text-electric-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-mono font-semibold text-electric-cyan">Message Sent!</span>
            </div>
            <p className="text-sm font-sans text-white/70">
              Thanks for reaching out. We&apos;ll get back to you soon.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit button */}
      <button
        type="submit"
        disabled={!isFormValid || submissionState === "submitting" || submissionState === "success"}
        className="w-full px-6 py-3 bg-coral text-white font-mono font-semibold text-sm rounded-lg hover:bg-coral-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-coral/20 flex items-center justify-center gap-2"
      >
        {submissionState === "submitting" ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Sending...
          </>
        ) : submissionState === "success" ? (
          "Sent!"
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}

/**
 * Animated error message component
 */
function ErrorMessage({
  id,
  message,
  show,
}: {
  id: string;
  message?: string;
  show: boolean;
}) {
  if (!show || !message) return null;

  return (
    <motion.p
      id={id}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2 }}
      className="mt-1.5 text-xs font-sans text-coral"
      role="alert"
    >
      {message}
    </motion.p>
  );
}
