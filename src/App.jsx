import { useEffect, useRef, useState } from "react";
import CouponForm from "./components/CouponForm";
import CouponPreview from "./components/CouponPreview";
import { addDaysToISODate, buildFileName, todayLocalISODate } from "./utils/format";
import "./App.css";

const PROJECT_NAME_STORAGE_KEY = "couponGenerator.projectName";

function loadStoredProjectName() {
  try {
    return localStorage.getItem(PROJECT_NAME_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function storeProjectName(name) {
  try {
    localStorage.setItem(PROJECT_NAME_STORAGE_KEY, name);
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}

function initialValues() {
  const visitDate = todayLocalISODate();
  return {
    projectName: loadStoredProjectName(),
    title: "Ms.",
    customerName: "",
    phone: "",
    visitDate,
    validUpto: addDaysToISODate(visitDate, 6),
    promoCode: "",
  };
}

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const canvasRef = useRef(null);
  const prevVisitDateRef = useRef(values.visitDate);

  useEffect(() => {
    if (values.visitDate !== prevVisitDateRef.current) {
      prevVisitDateRef.current = values.visitDate;
      setValues((prev) => ({
        ...prev,
        validUpto: addDaysToISODate(prev.visitDate, 6),
      }));
    }
  }, [values.visitDate]);

  function handleChange(next) {
    setValues(next);
  }

  function handleDownload() {
    const { projectName, title, customerName, phone, visitDate, validUpto, promoCode } = values;

    if (
      !projectName.trim() ||
      !customerName.trim() ||
      !phone.trim() ||
      !visitDate ||
      !validUpto ||
      !promoCode.trim()
    ) {
      setError("Please fill in every field before downloading.");
      return;
    }

    if (phone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    setError("");

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = buildFileName({ promoCode, title, customerName });
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      storeProjectName(projectName);
    }, "image/png");
  }

  function handleClear() {
    setValues((prev) => ({
      ...prev,
      customerName: "",
      phone: "",
      promoCode: "",
    }));
    setError("");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Coupon Generator</h1>
        <p>Fill in the details, then download the coupon as an image.</p>
      </header>

      <div className="app-layout">
        <div className="form-column">
          <CouponForm
            values={values}
            onChange={handleChange}
            onDownload={handleDownload}
            onClear={handleClear}
            error={error}
          />
        </div>
        <div className="preview-column">
          <CouponPreview ref={canvasRef} values={values} />
        </div>
      </div>
    </div>
  );
}
