import { useState, useEffect } from "react"
import { supabase } from "./lib/supabase"
import "./Account.css"

// Consume Supabase implicit-flow callbacks before HashRouter reads the fragment.
// Credentials stay in this tab's memory only and never enter the route.
function readCallback() {
  const hash = new URLSearchParams(location.hash.slice(1))
  const query = new URLSearchParams(location.search)
  if (hash.has("error") || hash.has("error_code") || query.has("error") ||
      query.has("error_code") || hash.has("access_token") || hash.has("refresh_token")) {
    history.replaceState(null, "", "/")
    const token = hash.get("access_token")
    const type = hash.get("type")
    if (token && ["signup", "recovery"].includes(type) && !hash.has("error")) {
      return { type, token }
    }
    return { type: "invalid" }
  }
  return { type: query.has("forgot-password") ? "request" : null }
}

const callback = readCallback()
export const accountMode = callback.type
const verify = callback.token && supabase
  ? supabase.auth.getUser(callback.token).then(({data, error}) =>
      !error && data.user?.email_confirmed_at ? callback.type : "invalid"
    ).catch(() => "invalid")
  : null

const copy = {
  checking: ["Checking your link…", "Keep this tab open."],
  signup: ["Email confirmed", "Open The 2% Club in your Chrome toolbar and sign in to start earning cashback."],
  request: ["Forgot your password?", "Enter the email you used for The 2% Club. We’ll send you a link to choose a new password."],
  sent: ["Check your inbox", "If that email is registered, you’ll receive a reset link. Open the newest email and check your spam folder if needed."],
  recovery: ["Choose a new password", "Use at least 8 characters."],
  done: ["Password updated", "Open The 2% Club extension and sign in with your new password."],
  invalid: ["This link is unavailable", "It may have expired or already been used. Try signing in through the extension or request a new password reset link."]
}

export default function Account() {
  const [mode, setMode] = useState(verify ? "checking" : callback.token ? "invalid" : accountMode)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  useEffect(() => {
    if (!verify) return
    let active = true
    verify.then(result => { if (active) setMode(result) })
    return () => { active = false }
  }, [])
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const fields = new FormData(event.currentTarget)
    setError("")
    setBusy(true)
    try {
      if (mode === "request") {
        const { error } = await supabase.auth.resetPasswordForEmail(fields.get("email").trim(), {
          redirectTo: "https://jointhe2club.com/"
        })
        if (error && error.status === 429) return setError("Please wait a minute before trying again.")
        if (error && error.code !== "user_not_found") throw error
        setMode("sent")
      } else if (mode === "recovery") {
        const password = fields.get("password")
        if (password !== fields.get("confirm")) return setError("The passwords don’t match.")
        // Use only the verified recovery token, never an existing signed-in session.
        const response = await fetch(import.meta.env.VITE_SUPABASE_URL + "/auth/v1/user", {
          method: "PUT",
          headers: {
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: "Bearer " + callback.token,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({password}),
          signal: AbortSignal.timeout(20000)
        })
        if ([401, 403].includes(response.status)) return setMode("invalid")
        if (response.status === 422) return setError("Choose a stronger password different from your current one.")
        if (!response.ok) throw new Error()
        callback.token = null
        setMode("done")
      }
    } catch {
      setError("We couldn’t complete that request. Please try again in a moment.")
    } finally {
      setBusy(false)
    }
  }
  const request = mode === "request"
  return <main className="club-auth">
    <section>
      <a href="/">2% &nbsp; The 2% Club</a>
      <div aria-live="polite"><h1>{copy[mode][0]}</h1><p>{copy[mode][1]}</p></div>
      {(request || mode === "recovery") && <form onSubmit={submit}>
        {request ? <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
          : ["password", "confirm"].map(name => <label key={name}>
              {name === "password" ? "New password" : "Confirm new password"}
              <input type="password" name={name} autoComplete="new-password" required minLength={8} maxLength={1024}/>
            </label>)}
        {error && <p role="alert">{error}</p>}
        <button disabled={busy}>{busy ? "Please wait…" : request ? "Send reset link" : "Update password"}</button>
      </form>}
      {["invalid", "sent"].includes(mode) && <p><a href="/?forgot-password">Request another reset link</a></p>}
      <a href="/">Return to homepage</a>
    </section>
  </main>
}
