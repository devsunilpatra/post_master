// components/Input/Input.tsx

import React, { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";
import type { FormFieldProps } from "../../../types/form";

interface InputProps
  extends FormFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      required = false,
      error,
      helperText,
      disabled,
      startIcon,
      endIcon,
      className = "",
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();

    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const describedBy = error ? errorId : helperText ? helperId : undefined;

    return (
      <div className="">
        {/* label */}
        {label && (
          <label htmlFor={inputId} className="">
            {label}

            {required && (
              <span aria-hidden="true" className="required">
                {" "}
                *
              </span>
            )}
          </label>
        )}

        {/* wrapper */}
        <div className="">
          {startIcon && <span className="">{startIcon}</span>}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            aria-required={required}
            className={`input ${error ? "input-error" : ""} ${className}`}
            {...props}
          />

          {/* end icon */}
          {endIcon && <span className="">{endIcon}</span>}
        </div>

        {/* error */}
        {error && (
          <p id={errorId} className="form-error" role="alert">
            {error}
          </p>
        )}

        {/* helper */}
        {!error && helperText && (
          <p id={helperId} className="form-helper">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
