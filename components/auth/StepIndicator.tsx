"use client";

import { Check } from "lucide-react";

interface StepIndicatorProps {
  steps: { label: string; icon: string }[];
  current: number; // 0-indexed
}

export default function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <div style={{ width: "100%", padding: "0 4px" }}>
      {/* Ligne de progression */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          position: "relative",
        }}
      >
        {steps.map((step, idx) => {
          const isDone    = idx < current;
          const isActive  = idx === current;
          const isPending = idx > current;

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                flex: idx < steps.length - 1 ? 1 : "none",
              }}
            >
              {/* Cercle étape */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: isDone ? 16 : 18,
                    fontWeight: 700,
                    transition: "all 0.3s ease",
                    background: isDone
                      ? "#2E7D52"
                      : isActive
                      ? "linear-gradient(135deg, #E8896A, #D4694A)"
                      : "#FFFFFF",
                    border: `2px solid ${
                      isDone ? "#2E7D52" : isActive ? "#E8896A" : "#EAD9C4"
                    }`,
                    boxShadow: isActive
                      ? "0 4px 16px rgba(232,137,106,0.35)"
                      : isDone
                      ? "0 2px 8px rgba(46,125,82,0.25)"
                      : "none",
                    color: isDone || isActive ? "#FFFFFF" : "#B89A88",
                    flexShrink: 0,
                  }}
                >
                  {isDone ? (
                    <Check size={18} strokeWidth={2.5} />
                  ) : (
                    <span style={{ fontSize: 16 }}>{step.icon}</span>
                  )}
                </div>

                {/* Label */}
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.68rem",
                    fontWeight: isActive ? 700 : 500,
                    color: isDone
                      ? "#2E7D52"
                      : isActive
                      ? "#D4694A"
                      : "#B89A88",
                    whiteSpace: "nowrap",
                    transition: "color 0.3s ease",
                  }}
                >
                  {step.label}
                </span>
              </div>

              {/* Ligne entre étapes */}
              {idx < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    marginBottom: 20, // aligne avec les cercles
                    background: idx < current ? "#2E7D52" : "#EAD9C4",
                    transition: "background 0.4s ease",
                    margin: "0 4px 20px 4px",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}