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

    if (!supabase) {
      setStatus("Updates signup is temporarily unavailable. Please try again later.");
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
      setStatus("You're in! We'll send Club updates.");
      setStatusType("success");
    }

    setLoading(false);
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-card">
        <span className="waitlist-eyebrow">Club Updates</span>

        <h2>Save Money. Effortlessly.</h2>

        <p>
          Get updates about new participating stores, extension releases and reward availability.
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
            {loading ? "Joining..." : "Get Updates"}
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