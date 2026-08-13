// components/TextArea/TextArea.tsx

import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import type { FormFieldProps } from "../../../types/form";

interface TextAreaProps
  extends FormFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id?: string;
  maxLength?: number;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      id,
      label,
      required = false,
      error,
      helperText,
      disabled,
      className = "",
      maxLength,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();

    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    return (
      <div className="form-field">
        {label && (
          <label htmlFor={textareaId} className="form-label">
            {label}

            {required && (
              <span aria-hidden="true"> *</span>
            )}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={
            error ? errorId : helperText ? helperId : undefined
          }
          aria-required={required}
          className={`textarea ${error ? "textarea-error" : ""} ${className}`}
          {...props}
        />

        {error && (
          <p id={errorId} className="form-error" role="alert">
            {error}
          </p>
        )}

        {!error && helperText && (
          <p id={helperId} className="form-helper">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";