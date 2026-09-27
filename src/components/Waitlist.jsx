import { useState } from "react";
import { supabase } from "../lib/supabase";
import "./Waitlist.css";

function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setStatus("Please enter your email address.");
      setStatusType("error");
      return;
    }

    setLoading(true);
    setStatus("");
    setStatusType("");

    const { error } = await supabase
      .from("waitlist")
      .insert([{ email: trimmedEmail }]);

    if (error) {
      console.error(error);

      setStatus("Something went wrong. Please try again.");
      setStatusType("error");
    } else {
      setEmail("");
      setStatus("You're in! We'll let you know when The 2% Club is ready.");
      setStatusType("success");
    }

    setLoading(false);
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-card">
        <span className="waitlist-eyebrow">Launching Soon</span>

        <h2>Save Money. Effortlessly.</h2>

        <p>
          Join the waitlist for early access to The 2% Club Chrome extension
          and be one of the first to try effortless cashback.
        </p>

        <form className="waitlist-form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            aria-label="Email address"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Joining..." : "Get Early Access"}
          </button>
        </form>

        <div className="waitlist-trust">
          Free to join • No spam • Unsubscribe anytime
        </div>

        {status && (
          <p
            className={`waitlist-status ${
              statusType === "success"
                ? "waitlist-status-success"
                : "waitlist-status-error"
            }`}
          >
            {status}
          </p>
        )}
      </div>
    </section>
  );
}

export default Waitlist;