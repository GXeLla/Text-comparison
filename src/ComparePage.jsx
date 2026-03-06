import { useState, useRef } from "react";
import "./ComparePage.css";

export default function ComparePage() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  function startCompare() {
    if (loading) return;
    setLoading(true);
    setProgress(0);

    let value = 0;
    const interval = setInterval(() => {
      value++;
      setProgress(value);
      if (value >= 100) {
        clearInterval(interval);
        runDiff();
        setLoading(false);
      }
    }, 25);
  }

  function runDiff() {
    const leftText = leftRef.current.textContent;
    const rightText = rightRef.current.textContent;

    const leftWords = leftText.split(/\s+/);
    const rightWords = rightText.split(/\s+/);
    const max = Math.max(leftWords.length, rightWords.length);

    let leftOutput = "";
    let rightOutput = "";

    for (let i = 0; i < max; i++) {
      const lw = leftWords[i] || "";
      const rw = rightWords[i] || "";

      if (lw !== rw) {
        if (lw) leftOutput += `<span class="deleted">${lw}</span> `;
        if (rw) rightOutput += `<span class="added">${rw}</span> `;
      } else {
        if (lw) leftOutput += lw + " ";
        if (rw) rightOutput += rw + " ";
      }
    }

    leftRef.current.innerHTML = leftOutput;
    rightRef.current.innerHTML = rightOutput;
  }

  return (
    <div className="compare-page">
      {/* Top Filtering */}
      <div className={`filtering-wrapper ${loading ? "hidden" : ""}`}>
        <div className="filtering-row-wrapper">
          <div className="filtering-row">
            <select className="select-dropdown">
              <option>ქართული</option>
            </select>
            <label className="checkbox-wrapper">
              <input type="checkbox" />
              <span>ფორმატის შენარჩუნება</span>
            </label>
          </div>
          <button className="filter-btn">
            <img src="plus.png" alt="icon" />
            ახლის გახსნა
          </button>
        </div>
      </div>

      {/* Inputs + arrow + compare button */}
      <div className={`inputs-wrapper ${loading ? "hidden" : ""}`}>
        <div className="inputs">
          <div
            ref={leftRef}
            className="editable"
            contentEditable
            placeholder="დაიწყე წერა..."
            suppressContentEditableWarning
          />
          <div className="arrow" />
          <div
            ref={rightRef}
            className="editable"
            contentEditable
            placeholder="დაიწყე წერა..."
            suppressContentEditableWarning
          />
        </div>

        <button className={`compare-btn ${loading ? "" : "active"}`} onClick={startCompare}>
          შედარება
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="loader-small">
          <div className="loader-box-small">
            <div className="loader-top">
              <div className="outer-circle">
                <div className="inner-circle" style={{ transform: `scale(${progress / 100})` }} />
              </div>
              <div className="loader-text">
                <p>Converting... Thank you for your patience</p>
            <div className="loader-bottom">
              <div className="loader-progress-number">{progress}%</div>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
