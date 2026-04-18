"use client";

import Script from "next/script";
import { useRef } from "react";

const SERVICES = [
  "Custom Software Development",
  "Mobile App Development",
  "Digital Marketing",
  "AI Development",
  "Other",
];

export default function ZohoLeadForm() {
  const formRef = useRef<HTMLFormElement>(null);

  function checkMandatory(e: React.FormEvent<HTMLFormElement>) {
    const form = formRef.current;
    if (!form) return;

    const mandatoryFields = [
      { name: "Company", label: "Company" },
      { name: "First Name", label: "First Name" },
      { name: "Last Name", label: "Last Name" },
      { name: "Designation", label: "Title" },
      { name: "Zip Code", label: "Zip Code" },
      { name: "LEADCF13", label: "Which service would you like to explore?" },
      { name: "LEADCF8", label: "Describe your requirements" },
    ];

    for (const field of mandatoryFields) {
      const el = form.elements.namedItem(field.name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
      if (!el) continue;

      const value = el.value.replace(/^\s+|\s+$/g, "");
      if (value.length === 0) {
        alert(`${field.label} cannot be empty.`);
        el.focus();
        e.preventDefault();
        return;
      }
      if (el.tagName === "SELECT" && (el as HTMLSelectElement).options[(el as HTMLSelectElement).selectedIndex].value === "-None-") {
        alert(`${field.label} cannot be none.`);
        el.focus();
        e.preventDefault();
        return;
      }
    }

    const privacyBox = document.getElementById("privacyToolZoho") as HTMLInputElement | null;
    if (privacyBox && !privacyBox.checked) {
      const privacyErr = document.getElementById("privacyErrZoho");
      if (privacyErr) privacyErr.style.visibility = "visible";
      privacyBox.focus();
      e.preventDefault();
      return;
    }

    // Disable submit to prevent double-submit
    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
  }

  function handlePrivacyChange(e: React.ChangeEvent<HTMLInputElement>) {
    const privacyErr = document.getElementById("privacyErrZoho");
    if (e.target.checked && privacyErr) {
      privacyErr.style.visibility = "hidden";
    }
  }

  return (
    <>
      <div className="contact-form contact-form-3 tj-fade-anim" data-delay="0.2">
        <h3 className="title">
          Get in <span>Touch</span>
        </h3>

        <form
          ref={formRef}
          id="webformZohoLead"
          action="https://crm.zoho.com/crm/WebToLeadForm"
          name="WebToLeadsZohoLead"
          method="POST"
          onSubmit={checkMandatory}
          acceptCharset="UTF-8"
        >
          {/* Zoho required hidden fields */}
          <input type="text" style={{ display: "none" }} name="xnQsjsdp" value="e0fb7932124aac5e9a61164f4a69f5fd4b362b17341459597af29fa7804fde04" readOnly />
          <input type="hidden" name="zc_gad" id="zc_gad" value="" />
          <input type="text" style={{ display: "none" }} name="xmIwtLD" value="121098cc24cb7a2573baad2e49ef1156d22a937da62bd8f6fcd403925593988197ea9772f92541dc636dc65bc4c9abb6" readOnly />
          <input type="text" style={{ display: "none" }} name="actionType" value="TGVhZHM=" readOnly />
          <input type="text" style={{ display: "none" }} name="returnURL" value="null" readOnly />
          {/* Zoho visitor tracking — do not remove */}
          <input type="text" style={{ display: "none" }} id="ldeskuid" name="ldeskuid" />
          <input type="text" style={{ display: "none" }} id="LDTuvid" name="LDTuvid" />
          {/* Pre-select lead source as Website Inquiry */}
          <input type="hidden" name="Lead Source" value="Website Inquiry" />
          {/* Honeypot anti-spam */}
          <input type="text" style={{ display: "none" }} name="aG9uZXlwb3Q" value="" readOnly />

          <div className="row g-4">
            {/* Service */}
            <div className="col-12">
              <div className="form-input">
                <label htmlFor="LEADCF13" className="cf-label">
                  Which service would you like to explore? <span>*</span>
                </label>
                <div className="tj-nice-select-box">
                  <div className="tj-select">
                    <select id="LEADCF13" name="LEADCF13" aria-required="true">
                      <option value="-None-">— Select a service —</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* First / Last Name */}
            <div className="col-md-6">
              <div className="form-input">
                <label htmlFor="First_Name" className="cf-label">
                  First Name <span>*</span>
                </label>
                <input
                  type="text"
                  id="First_Name"
                  name="First Name"
                  placeholder="Jane"
                  maxLength={40}
                  aria-required="true"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-input">
                <label htmlFor="Last_Name" className="cf-label">
                  Last Name <span>*</span>
                </label>
                <input
                  type="text"
                  id="Last_Name"
                  name="Last Name"
                  placeholder="Smith"
                  maxLength={80}
                  aria-required="true"
                />
              </div>
            </div>

            {/* Title */}
            <div className="col-md-6">
              <div className="form-input">
                <label htmlFor="Designation" className="cf-label">
                  Title <span>*</span>
                </label>
                <input
                  type="text"
                  id="Designation"
                  name="Designation"
                  placeholder="CEO"
                  maxLength={100}
                  aria-required="true"
                />
              </div>
            </div>

            {/* Company */}
            <div className="col-md-6">
              <div className="form-input">
                <label htmlFor="Company" className="cf-label">
                  Company <span>*</span>
                </label>
                <input
                  type="text"
                  id="Company"
                  name="Company"
                  placeholder="Acme Corp"
                  maxLength={200}
                  aria-required="true"
                />
              </div>
            </div>

            {/* Website */}
            <div className="col-md-6">
              <div className="form-input">
                <label htmlFor="Website" className="cf-label">
                  Website
                </label>
                <input
                  type="text"
                  id="Website"
                  name="Website"
                  placeholder="https://yourcompany.com"
                  maxLength={255}
                />
              </div>
            </div>

            {/* Zip Code */}
            <div className="col-md-6">
              <div className="form-input">
                <label htmlFor="Zip_Code" className="cf-label">
                  Zip Code <span>*</span>
                </label>
                <input
                  type="text"
                  id="Zip_Code"
                  name="Zip Code"
                  placeholder="10001"
                  maxLength={30}
                  aria-required="true"
                />
              </div>
            </div>

            {/* LinkedIn */}
            <div className="col-12">
              <div className="form-input">
                <label htmlFor="LEADCF32" className="cf-label">
                  Connect on LinkedIn
                </label>
                <input
                  type="text"
                  id="LEADCF32"
                  name="LEADCF32"
                  placeholder="https://linkedin.com/in/yourprofile"
                  maxLength={450}
                />
              </div>
            </div>

            {/* Requirements */}
            <div className="col-12">
              <div className="form-input message-input">
                <label htmlFor="LEADCF8" className="cf-label">
                  Describe your requirements <span>*</span>
                </label>
                <textarea
                  id="LEADCF8"
                  name="LEADCF8"
                  placeholder="Tell us about your project or challenge..."
                  aria-required="true"
                />
              </div>
            </div>

            {/* Privacy */}
            <div className="col-12">
              <div className="zoho-form-privacy">
                <label className="zoho-form-privacy__label">
                  <input
                    id="privacyToolZoho"
                    type="checkbox"
                    onChange={handlePrivacyChange}
                    className="zoho-form-privacy__checkbox"
                  />
                  <span className="zoho-form-privacy__text">
                    I agree to the{" "}
                    <a href="/contact-us" className="zoho-form-privacy__link">
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a href="/contact-us" className="zoho-form-privacy__link">
                      Terms of Service
                    </a>
                    .
                  </span>
                </label>
                <p id="privacyErrZoho" style={{ visibility: "hidden" }} className="zoho-form-privacy__error">
                  Please accept this to continue.
                </p>
              </div>
            </div>

            {/* Submit */}
            <div className="col-12">
              <div className="submit-btn">
                <button type="submit" className="tj-primary-btn">
                  <span className="btn-text">
                    <span>Send Message</span>
                  </span>
                  <span className="btn-icon">
                    <i className="tji-arrow-right-2"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* SalesIQ is loaded globally in app/layout.tsx — do not duplicate it here */}
      <Script
        id="zoho-webform"
        src="https://crm.zohopublic.com/crm/WebFormServlet?rid=216ea542b89b3c0403ae3e2a60af23021a1bd113acaa8bf112f0da332428e066"
        strategy="lazyOnload"
      />
      <Script
        id="zoho-analytics"
        src="https://crm.zohopublic.com/crm/WebFormAnalyticsServeServlet?rid=105ac6591c0968fded84d7718fb9ca10368ef4798b92f31e1fc5c9aac9c081a45b690e9a23519e1d20ec83f2d2d7c7cagidecd9092163c6f6e9eff02d9291c6b029670e481964a578b53bfa31b951a4cb3cgid4260f3486259d03455bdb70ce53225d1209d2a971c08578a9d65a6f3cca5979agid45552cc10b1c705eba756b7816c8e2aec85d86dd64feb0dac541a136b2a1973f&tw=cc24d1bc49a130559e7696e1f00a3df643682416acaaeee856a7be2d37ecbf6b"
        strategy="lazyOnload"
      />
    </>
  );
}
