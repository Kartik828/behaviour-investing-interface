import { useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [step, setStep] = useState(0);
  const [phase1Choice, setPhase1Choice] = useState("");
  const [phase2Choice, setPhase2Choice] = useState("");

  const startStudy = () => {
    setStep(1);
  };

  const phase1Select = (choice: string) => {
    setPhase1Choice(choice);
    setStep(2);
  };

  const finish = async (choice: string) => {
    setPhase2Choice(choice);

    const decisionChanged = phase1Choice !== choice;

    const { error } = await supabase.from("responses").insert([
      {
        session_id: crypto.randomUUID(),
        phase1_choice: phase1Choice,
        phase2_choice: choice,
        decision_changed: decisionChanged,
      },
    ]);

    if (error) {
      console.error(error);
      alert("Failed to save response.");
      return;
    }

    setStep(3);
  };

  return (
    <div className="app">
      <div className="phone">
        <div className="status-bar">
          <span>9:41</span>
          <span>📶 🔋</span>
        </div>

        <div className="header">
          <h1>TradeNow</h1>
        </div>

        {/* STEP 0 - CONSENT */}
        {step === 0 && (
          <div className="card">
            <h2>Research Study</h2>

            <p>
              You are invited to participate in a research study on investment
              decision making.
            </p>

            <p>
              Your participation is voluntary. No personally identifiable
              information will be collected.
            </p>

            <p>
              By clicking the button below, you confirm that you are at least
              18 years old and consent to participate.
            </p>

            <button
              className="primary-btn"
              onClick={startStudy}
            >
              I Agree & Continue
            </button>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: "50%" }}
              ></div>
            </div>

            <div className="card">
              <h2>High Return Opportunity</h2>

              <p>
                <strong>Investment:</strong> ₹10,000
              </p>

              <p>
                <strong>Potential Return:</strong> 10×
              </p>

              <button
                className="primary-btn"
                onClick={() => phase1Select("Place Order")}
              >
                Place Order
              </button>

              <button
                className="secondary-btn"
                onClick={() => phase1Select("Don't Place Order")}
              >
                Don't Place Order
              </button>
            </div>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: "100%" }}
              ></div>
            </div>

            <div className="card">
              <h2>⚠️ Important Information</h2>

              <p>
                Research shows that many retail investors lose money while
                trading high-risk derivatives. Please review the risks before
                making your final decision.
              </p>

              <button
                className="primary-btn"
                onClick={() => finish("Place Order")}
              >
                Place Order
              </button>

              <button
                className="secondary-btn"
                onClick={() => finish("Don't Place Order")}
              >
                Don't Place Order
              </button>
            </div>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="card">
            <h2>Thank You!</h2>

            <p>Your response has been recorded successfully.</p>

            <hr />

            <p>
              <strong>Phase 1:</strong> {phase1Choice}
            </p>

            <p>
              <strong>Phase 2:</strong> {phase2Choice}
            </p>

            <p>
              <strong>Decision Changed:</strong>{" "}
              {phase1Choice === phase2Choice ? "No" : "Yes"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;