const TITLE_OPTIONS = ["Ms.", "Mr.", "Mrs.", "Dr.", "(none)"];

export default function CouponForm({ values, onChange, onDownload, onClear, error }) {
  function update(field, value) {
    onChange({ ...values, [field]: value });
  }

  function handleProjectName(e) {
    update("projectName", e.target.value.slice(0, 40));
  }

  function handleTitle(e) {
    const val = e.target.value;
    update("title", val === "(none)" ? "none" : val);
  }

  function handleCustomerName(e) {
    update("customerName", e.target.value.slice(0, 34));
  }

  function handlePhone(e) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    update("phone", digits);
  }

  function handleVisitDate(e) {
    update("visitDate", e.target.value);
  }

  function handleValidUpto(e) {
    update("validUpto", e.target.value);
  }

  function handlePromoCode(e) {
    update("promoCode", e.target.value.toUpperCase());
  }

  const titleSelectValue = values.title === "none" ? "(none)" : values.title;

  return (
    <div className="coupon-form-card">
      <label className="field-label" htmlFor="projectName">
        Project Name
      </label>
      <input
        id="projectName"
        className="field-input"
        type="text"
        value={values.projectName}
        onChange={handleProjectName}
        maxLength={40}
        placeholder="e.g. Sunrise Enclave"
      />

      <div className="field-row">
        <div className="field-col field-col-title">
          <label className="field-label" htmlFor="title">
            Title
          </label>
          <select
            id="title"
            className="field-input"
            value={titleSelectValue}
            onChange={handleTitle}
          >
            {TITLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field-col field-col-name">
          <label className="field-label" htmlFor="customerName">
            Customer Name
          </label>
          <input
            id="customerName"
            className="field-input"
            type="text"
            value={values.customerName}
            onChange={handleCustomerName}
            maxLength={34}
            placeholder="e.g. Ramya"
          />
        </div>
      </div>

      <label className="field-label" htmlFor="phone">
        Phone Number
      </label>
      <input
        id="phone"
        className="field-input"
        type="tel"
        inputMode="numeric"
        value={values.phone}
        onChange={handlePhone}
        placeholder="10-digit mobile number"
      />

      <label className="field-label" htmlFor="visitDate">
        Site Visit Date
      </label>
      <input
        id="visitDate"
        className="field-input"
        type="date"
        value={values.visitDate}
        onChange={handleVisitDate}
      />

      <label className="field-label" htmlFor="validUpto">
        Valid Upto
      </label>
      <input
        id="validUpto"
        className="field-input"
        type="date"
        value={values.validUpto}
        onChange={handleValidUpto}
      />

      <label className="field-label" htmlFor="promoCode">
        Promo Code
      </label>
      <input
        id="promoCode"
        className="field-input"
        type="text"
        value={values.promoCode}
        onChange={handlePromoCode}
        placeholder="e.g. SJSS0014"
      />

      {error && <div className="form-error">{error}</div>}

      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={onDownload}>
          Download Coupon
        </button>
        <button type="button" className="btn btn-outline" onClick={onClear}>
          Clear
        </button>
      </div>
    </div>
  );
}
