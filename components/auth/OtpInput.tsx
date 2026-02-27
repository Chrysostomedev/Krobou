"use client";

import { useRef, useState, useEffect } from "react";

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

export default function OtpInput({
  length = 6,
  value,
  onChange,
  error,
  disabled,
  autoFocus = true,
}: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.split("").concat(Array(length).fill("")).slice(0, length);

  useEffect(() => {
    if (autoFocus && inputs.current[0]) {
      inputs.current[0].focus();
    }
  }, [autoFocus]);

  const handleChange = (idx: number, val: string) => {
    const char = val.replace(/\D/g, "").slice(-1);
    const next = digits.map((d, i) => (i === idx ? char : d)).join("");
    onChange(next);
    // Focus suivant
    if (char && idx < length - 1) {
      inputs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace") {
      if (!digits[idx] && idx > 0) {
        inputs.current[idx - 1]?.focus();
        const next = digits.map((d, i) => (i === idx - 1 ? "" : d)).join("");
        onChange(next);
      } else {
        const next = digits.map((d, i) => (i === idx ? "" : d)).join("");
        onChange(next);
      }
    }
    if (e.key === "ArrowLeft" && idx > 0) inputs.current[idx - 1]?.focus();
    if (e.key === "ArrowRight" && idx < length - 1) inputs.current[idx + 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pasted.padEnd(length, "").slice(0, length));
    const lastIdx = Math.min(pasted.length, length - 1);
    inputs.current[lastIdx]?.focus();
  };

  const hasError = !!error;
  const isFilled = value.length === length;

  return (
    <div style={{ width: "100%" }}>
      {/* Cases OTP */}
      <div
        style={{
          display: "flex",
          gap: 10,
          justifyContent: "center",
        }}
      >
        {digits.map((digit, idx) => {
          const isFocused = false; // géré par CSS :focus
          const isActive = !!digit;

          return (
            <input
              key={idx}
              ref={(el) => { inputs.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              disabled={disabled}
              style={{
                width: 46,
                height: 56,
                textAlign: "center",
                fontSize: "1.4rem",
                fontWeight: 700,
                fontFamily: "'DM Sans', sans-serif",
                color: "#4A2C1A",
                background: digit ? "#FDE8DF" : "#FFFFFF",
                border: `2px solid ${
                  hasError
                    ? "#9B2335"
                    : digit
                    ? "#E8896A"
                    : "#EAD9C4"
                }`,
                borderRadius: 14,
                outline: "none",
                transition: "all 0.15s ease",
                boxShadow: digit
                  ? "0 2px 12px rgba(232,137,106,0.22)"
                  : "0 1px 4px rgba(74,44,26,0.06)",
                caretColor: "#E8896A",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#E8896A";
                e.target.style.boxShadow = "0 0 0 3px rgba(232,137,106,0.18)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = digit ? "#E8896A" : "#EAD9C4";
                e.target.style.boxShadow = digit
                  ? "0 2px 12px rgba(232,137,106,0.22)"
                  : "0 1px 4px rgba(74,44,26,0.06)";
              }}
            />
          );
        })}
      </div>

      {/* Barre de progression discrète */}
      <div
        style={{
          height: 3,
          background: "#EAD9C4",
          borderRadius: 99,
          marginTop: 12,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(value.length / length) * 100}%`,
            background: hasError
              ? "#9B2335"
              : isFilled
              ? "#2E7D52"
              : "linear-gradient(90deg, #E8896A, #F4B49A)",
            borderRadius: 99,
            transition: "width 0.2s ease",
          }}
        />
      </div>

      {/* Message erreur ou succès */}
      {hasError && (
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.78rem",
            color: "#9B2335",
            marginTop: 8,
            textAlign: "center",
          }}
        >
          ⚠ {error}
        </p>
      )}

      {isFilled && !hasError && (
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.78rem",
            color: "#2E7D52",
            marginTop: 8,
            textAlign: "center",
          }}
        >
          ✓ Code complet
        </p>
      )}
    </div>
  );
}