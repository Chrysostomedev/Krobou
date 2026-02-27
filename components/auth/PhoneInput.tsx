"use client";

import { Phone, ChevronDown } from "lucide-react";
import { useState } from "react";

const PAYS = [
  { code: "+225", flag: "🇨🇮", nom: "Côte d'Ivoire" },
  { code: "+33",  flag: "🇫🇷", nom: "France" },
  { code: "+32",  flag: "🇧🇪", nom: "Belgique" },
  { code: "+41",  flag: "🇨🇭", nom: "Suisse" },
  { code: "+1",   flag: "🇺🇸", nom: "États-Unis" },
  { code: "+44",  flag: "🇬🇧", nom: "Royaume-Uni" },
  { code: "+237", flag: "🇨🇲", nom: "Cameroun" },
  { code: "+221", flag: "🇸🇳", nom: "Sénégal" },
];

interface PhoneInputProps {
  value: string;
  onChange: (val: string) => void;
  error?: string;
  disabled?: boolean;
}

export default function PhoneInput({
  value,
  onChange,
  error,
  disabled,
}: PhoneInputProps) {
  const [indicatif, setIndicatif] = useState(PAYS[0]);
  const [openPays, setOpenPays] = useState(false);

  const hasError = !!error;

  return (
    <div style={{ width: "100%", position: "relative" }}>
      {/* Label */}
      <label
        style={{
          display: "block",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.82rem",
          fontWeight: 600,
          color: "#7A5040",
          marginBottom: 8,
          letterSpacing: "0.2px",
        }}
      >
        <Phone size={13} style={{ display: "inline", marginRight: 5, verticalAlign: "middle" }} />
        Numéro de téléphone
      </label>

      {/* Input wrapper */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#FFFFFF",
          border: `1.5px solid ${hasError ? "#9B2335" : openPays ? "#E8896A" : "#EAD9C4"}`,
          borderRadius: 14,
          overflow: "visible",
          boxShadow: openPays
            ? "0 0 0 3px rgba(232,137,106,0.18)"
            : hasError
            ? "0 0 0 3px rgba(155,35,53,0.12)"
            : "0 2px 8px rgba(74,44,26,0.07)",
          transition: "all 0.2s ease",
          position: "relative",
        }}
      >
        {/* Sélecteur pays */}
        <button
          type="button"
          onClick={() => !disabled && setOpenPays(!openPays)}
          disabled={disabled}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "14px 12px 14px 16px",
            borderRight: "1.5px solid #EAD9C4",
            background: "transparent",
            border: "none",
            borderRight: "1.5px solid #EAD9C4",
            cursor: disabled ? "default" : "pointer",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 20 }}>{indicatif.flag}</span>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "#4A2C1A",
            }}
          >
            {indicatif.code}
          </span>
          <ChevronDown
            size={14}
            color="#8B6A58"
            style={{
              transform: openPays ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          />
        </button>

        {/* Input numéro */}
        <input
          type="tel"
          inputMode="numeric"
          placeholder="07 00 00 00 00"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d\s]/g, ""))}
          disabled={disabled}
          style={{
            flex: 1,
            padding: "14px 16px",
            background: "transparent",
            border: "none",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            color: "#3A1F10",
            letterSpacing: "0.5px",
          }}
        />
      </div>

      {/* Dropdown pays */}
      {openPays && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            background: "#FFFFFF",
            borderRadius: 14,
            border: "1.5px solid #EAD9C4",
            boxShadow: "0 8px 32px rgba(74,44,26,0.14)",
            zIndex: 50,
            overflow: "hidden",
            animation: "fadeIn 0.15s ease",
          }}
        >
          {PAYS.map((p) => (
            <button
              key={p.code}
              type="button"
              onClick={() => {
                setIndicatif(p);
                setOpenPays(false);
              }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 16px",
                background: indicatif.code === p.code ? "#FDE8DF" : "transparent",
                border: "none",
                cursor: "pointer",
                borderBottom: "1px solid #F5EDE0",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#FDE8DF")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  indicatif.code === p.code ? "#FDE8DF" : "transparent")
              }
            >
              <span style={{ fontSize: 20 }}>{p.flag}</span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.85rem",
                  color: "#4A2C1A",
                  flex: 1,
                  textAlign: "left",
                }}
              >
                {p.nom}
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "#E8896A",
                }}
              >
                {p.code}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Erreur */}
      {hasError && (
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            color: "#9B2335",
            marginTop: 6,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          ⚠ {error}
        </p>
      )}
    </div>
  );
}