import { useState } from "react";
import { supabase } from "../lib/supabase";
import "./Waitlist.css";

function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!email) {
      setStatus("Please enter your email.");
      return;
    }

    setLoading(true);
    setStatus("");

    const { error } = await supabase
      .from("waitlist")
      .insert([{ email }]);

    if (error) {
      console.error(error);
      setStatus("Something went wrong. Please try again.");
    } else {
      setEmail("");
      setStatus("You're on the waitlist!");
    }

    setLoading(false);
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-card">
        <span>Launching Soon</span>

        <h2>Be first to try The 2% Club.</h2>

        <p>
          Join the waitlist and get notified when the Chrome extension is ready.
        </p>

        <form className="waitlist-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Joining..." : "Join Waitlist"}
          </button>
        </form>

        {status && <p className="waitlist-status">{status}</p>}
      </div>
    </section>
  );
}

export default Waitlist;