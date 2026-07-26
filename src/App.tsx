import { useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);
  const [phase1Choice, setPhase1Choice] = useState("");
  const [phase2Choice, setPhase2Choice] = useState("");

  const phase1Select = async (choice: string) => {
    setPhase1Choice(choice);

    // If user chooses NOT to invest,
    // finish immediately.
    if (choice === "Don't Place Order") {
      const { error } = await supabase
        .from("responses")
        .insert([
          {
            session_id: crypto.randomUUID(),
            phase1_choice: choice,
            phase2_choice: choice,
            decision_changed: false,
          },
        ]);

      if (error) {
        console.error(error);
        alert("Failed to save response.");
        return;
      }

      setPhase2Choice(choice);
      setStep(3);
      return;
    }

    // Only show warning if user selected Place Order
    setStep(2);
  };

  const finish = async (choice: string) => {
    setPhase2Choice(choice);

    const decisionChanged = phase1Choice !== choice;

    const { error } = await supabase
      .from("responses")
      .insert([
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

        {/* Status Bar */}

        <div className="status-bar">
          <span>9:41</span>
          <span>NSE • LIVE</span>
        </div>

        {/* Brand */}

        <div className="brand">

          <div className="brand-dot"></div>

          <div>

            <h1>TradeNow</h1>

            <span>Smart Trading Platform</span>

          </div>

        </div>

        {/* ===========================
              STEP 1
        ============================ */}

        {step === 1 && (

          <div className="trade-card">

            <div className="instrument">

              <h2>NIFTY 24700 CE</h2>

              <p>Weekly Expiry</p>

            </div>

            <div className="divider"></div>

            <div className="trade-row">

              <div>

                <label>Investment</label>

                <h3>₹10,000</h3>

              </div>

            </div>

            <div className="trade-row">

              <div>

                <label>Expected Return</label>

                <h3 className="green-text">
                  ₹78,000
                </h3>

              </div>

            </div>

            <div className="divider"></div>

            <button
              className="place-btn"
              onClick={() =>
                phase1Select("Place Order")
              }
            >
              PLACE ORDER
            </button>

            <button
              className="cancel-btn"
              onClick={() =>
                phase1Select("Don't Place Order")
              }
            >
              DON'T PLACE ORDER
            </button>

          </div>

        )}

        {/* ===========================
              STEP 2
        ============================ */}

        {step === 2 && (

          <div className="overlay">

            <div className="bottom-sheet">

              <div className="warning-icon">

                ⚠

              </div>

              <h2>

                BEFORE YOU CONTINUE

              </h2>

              <p className="warning-text">

                This F&O opportunity is widely
                circulated across online platforms.

              </p>

              <div className="warning-box">

                <strong>

                  Research indicates that
                  9 out of 10 retail F&O
                  traders lost money.

                </strong>

              </div>

              <p className="question">

                Would you still like to invest?

              </p>
<p className="question">

  Would you still like to invest?

</p>
              <button
                className="place-btn"
                onClick={() =>
                  finish("Place Order")
                }
              >
                PLACE ORDER
              </button>

              <button
                className="cancel-btn"
                onClick={() =>
                  finish("Don't Place Order")
                }
              >
                DON'T PLACE ORDER
              </button>

            </div>

          </div>

        )}

        {/* ===========================
              STEP 3
        ============================ */}

        {step === 3 && (

          <div className="thank-card">

            <div className="success-icon">

              ✓

            </div>

            <h2>

              Thank You!

            </h2>

            <p className="thank-message">

              Your response has been
              recorded successfully.

            </p>

            <div className="summary">

              <div className="summary-row">

                <span>

                  Initial Decision

                </span>

                <strong>

                  {phase1Choice}

                </strong>

              </div>

              <div className="summary-row">

                <span>

                  Final Decision

                </span>

                <strong>

                  {phase2Choice}

                </strong>

              </div>

              <div className="summary-row">

                <span>

                  Decision Changed

                </span>

                <strong
                  className={
                    phase1Choice === phase2Choice
                      ? "green-text"
                      : "orange-text"
                  }
                >

                  {phase1Choice === phase2Choice
                    ? "No"
                    : "Yes"}

                </strong>

              </div>

            </div>

            <div className="footer-text">

              Thank you for participating
              in this research study.

            </div>

          </div>

        )}
      </div>
    </div>
  );
}

export default App;
