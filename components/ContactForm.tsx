"use client";

import { useState, FormEvent, ChangeEvent, FocusEvent } from "react";
import { motion } from "framer-motion";

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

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
      setErrors((prev) => ({ ...prev, [name]: tempErrors[name] }));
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
   * Handle form submission
   */
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ name: true, email: true, message: true });

    // Validate all fields
    const validationErrors = validateForm();
    setErrors(validationErrors);

    // If no errors, submit
    if (Object.keys(validationErrors).length === 0 && onSubmit) {
      await onSubmit(formData);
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

      {/* Submit button */}
      <button
        type="submit"
        disabled={!isFormValid}
        className="w-full px-6 py-3 bg-coral text-white font-mono font-semibold text-sm rounded-lg hover:bg-coral-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-coral/20"
      >
        Send Message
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
