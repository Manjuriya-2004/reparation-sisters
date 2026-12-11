"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Landmark, QrCode } from "lucide-react";
import "./support-us.css";

const UPI_ID = "rsihmtrust@sbi";

interface BankDetailField {
  id: string;
  label: string;
  value: string;
  tabular?: boolean;
}

const BANK_DETAILS: BankDetailField[] = [
  { id: "account-name", label: "Account Name:", value: "RSIHM Trust" },
  {
    id: "account-number",
    label: "Account Number:",
    value: "35581969722",
    tabular: true,
  },
  { id: "ifsc-code", label: "IFSC Code:", value: "SBIN0015983", tabular: true },
  { id: "branch", label: "Branch:", value: "Keezhanatham" },
];

const ALL_BANK_DETAILS_TEXT = BANK_DETAILS.map(
  (field) => `${field.label} ${field.value}`
).join("\n");

/** Copy text using Clipboard API with a fallback textarea for non-HTTPS contexts. */
async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy when clipboard permission is denied.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function SupportUs() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (key: string, value: string, label: string) => {
    const ok = await copyTextToClipboard(value);
    if (!ok) {
      return;
    }

    setCopiedKey(key);
    setStatusMessage(`${label} copied to clipboard.`);

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      resetTimerRef.current = null;
    }, 2000);
  };

  return (
    <>
      <section className="support-us-section" id="support-us">
        <div className="support-us-layout">
          {/* LEFT IMAGE */}
          <div className="support-us-image">
            <img src="/images/supportus.png" alt="Saint Joseph" />
          </div>

          {/* RIGHT CONTENT */}
          <div className="support-us-content">
            <span className="support-us-label">OUR BENEFACTORS</span>

            <h2>
              Support
              <span> Our Mission</span>
            </h2>

            <p>
              Our Good God knows who you are. Every contribution, however small,
              is known to Him. We remember all our benefactors in our prayers
              and ask Our Lord and Our Lady to reward you abundantly.
            </p>

            <p>
              Thank you for considering our financial needs. We are grateful for
              whatever amount you wish to contribute.
            </p>

            <div className="support-us-highlight">
              <span>Every gift is remembered in our prayers.</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="support-giving-section"
        aria-label="Donation Payment Methods"
      >
        <div className="support-giving-container">
          <div className="support-giving-intro">
            <span className="support-giving-eyebrow">WAYS TO CONTRIBUTE</span>
            <h2 className="support-giving-heading">
              Offer Your Support With Ease
            </h2>
            <p className="support-giving-subtitle">
              You may contribute directly through our official UPI QR code or
              bank account details below.
            </p>
          </div>

          <div className="support-sr-status" role="status" aria-live="polite">
            {statusMessage}
          </div>

          <div className="support-giving-grid">
            {/* SECTION 1: SCAN & PAY – UPI QR CODE */}
            <section
              className="support-card support-qr-card"
              id="scan-and-pay"
              aria-labelledby="scan-pay-heading"
            >
              <div className="support-card-header">
                <div className="support-card-icon" aria-hidden="true">
                  <QrCode size={24} />
                </div>
                <div>
                  <span className="support-card-eyebrow">UPI PAYMENT</span>
                  <h2 id="scan-pay-heading" className="support-card-title">
                    SCAN &amp; PAY
                  </h2>
                </div>
              </div>

              <div className="support-card-body">
                <div className="support-qr-stage">
                  <div className="support-qr-frame">
                    <img
                      src="/images/upi-qr.jpg"
                      alt="Scan & Pay UPI QR Code for RSIHM Trust (rsihmtrust@sbi)"
                      width={572}
                      height={702}
                      className="support-qr-image"
                    />
                  </div>
                </div>

                <div className="support-upi-box">
                  <div className="support-upi-text">
                    <strong>UPI ID:</strong>
                    <span className="support-upi-value">{UPI_ID}</span>
                  </div>

                  <button
                    type="button"
                    className={`support-copy-btn${
                      copiedKey === "upi" ? " is-copied" : ""
                    }`}
                    onClick={() => handleCopy("upi", UPI_ID, "UPI ID")}
                    aria-label={`Copy UPI ID ${UPI_ID}`}
                  >
                    {copiedKey === "upi" ? (
                      <>
                        <Check size={15} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span>Copy UPI ID</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="support-card-note">
                  Scan this QR code using BHIM, SBI Pay, Google Pay, Paytm, or
                  any UPI-enabled app on desktop or mobile.
                </p>
              </div>
            </section>

            {/* SECTION 2: SUPPORT US – BANK DETAILS */}
            <section
              className="support-card support-bank-card"
              id="bank-details"
              aria-labelledby="bank-details-heading"
            >
              <div className="support-card-header">
                <div className="support-card-icon" aria-hidden="true">
                  <Landmark size={24} />
                </div>
                <div>
                  <span className="support-card-eyebrow">
                    DIRECT BANK TRANSFER
                  </span>
                  <h2 id="bank-details-heading" className="support-card-title">
                    SUPPORT US – BANK DETAILS
                  </h2>
                </div>
              </div>

              <div className="support-card-body">
                <div className="support-bank-list">
                  {BANK_DETAILS.map((field) => {
                    const isCopied = copiedKey === field.id;
                    return (
                      <div key={field.id} className="support-bank-item">
                        <div className="support-bank-meta">
                          <span className="support-bank-label">
                            {field.label}
                          </span>
                          <span
                            className={`support-bank-value${
                              field.tabular ? " is-tabular" : ""
                            }`}
                          >
                            {field.value}
                          </span>
                        </div>

                        <button
                          type="button"
                          className={`support-copy-btn is-subtle${
                            isCopied ? " is-copied" : ""
                          }`}
                          onClick={() =>
                            handleCopy(
                              field.id,
                              field.value,
                              field.label.replace(":", "")
                            )
                          }
                          aria-label={`Copy ${field.label.replace(":", "")}: ${
                            field.value
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check size={14} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className={`support-copy-all-btn${
                    copiedKey === "all-bank" ? " is-copied" : ""
                  }`}
                  onClick={() =>
                    handleCopy(
                      "all-bank",
                      ALL_BANK_DETAILS_TEXT,
                      "All bank details"
                    )
                  }
                >
                  {copiedKey === "all-bank" ? (
                    <>
                      <Check size={17} />
                      <span>All Bank Details Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={17} />
                      <span>Copy All Bank Details</span>
                    </>
                  )}
                </button>

                <p className="support-card-note">
                  Use these account details for NEFT, RTGS, or IMPS transfers.
                  Every offering is remembered in our prayers.
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
