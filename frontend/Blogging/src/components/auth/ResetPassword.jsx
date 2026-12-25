import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { checkResetPasswordService, sendResestPasswordService } from "../../services/userService.js";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const { token } = useParams();
  const [showpassword, setshowpassword] = useState(false);
  const [open, setopen] = useState(false);
  const [data, setdata] = useState({
    password: "",
    confirmPassword: "",
  });

  const navigate=useNavigate();

  async function resetPassword() {
    const response = await checkResetPasswordService(token);
    if (response.data == true) {
      setopen(true);
    }
  }
  useEffect(() => {
    resetPassword();
  }, []);

  async function handleFormSubmit(e) {
    e.preventDefault();
    if (!data.password) {
      alert("please enter a valid password");
      return;
    }
    if (!data.confirmPassword) {
      alert("Please confirm your password");
      return;
    }
    if (data.password != data.confirmPassword) {
      alert("Both password should be same ");
      return;
    }

    const response = await sendResestPasswordService(data, token);
    toast.success(response.message);
    console.log("response from the backend is ", response);

    if (response.success) {
      navigate("/login")
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className="rp-page">
      <style>{`
        .rp-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          padding: 48px 20px;
          background: #f7f5f0;
          color: #111827;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .rp-shell { width: 100%; max-width: 440px; }
        .rp-heading { margin-bottom: 36px; text-align: center; }
        .rp-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #292823;
          color: #fff;
        }
        .rp-heading h1, .rp-invalid h1 {
          margin: 0;
          color: #111827;
          font-weight: 650;
          letter-spacing: -0.03em;
        }
        .rp-heading h1 { font-size: 30px; }
        .rp-heading p {
          margin: 8px 0 0;
          color: #6b7280;
          font-size: 14px;
        }
        .rp-card {
          box-sizing: border-box;
          border: 1px solid #e9e5dc;
          border-radius: 16px;
          background: #fff;
          padding: 36px;
          box-shadow: 0 4px 30px rgba(54, 48, 37, 0.04);
        }
        .rp-form { display: flex; flex-direction: column; gap: 20px; }
        .rp-field label {
          display: block;
          margin-bottom: 8px;
          color: #374151;
          font-size: 14px;
          font-weight: 600;
        }
        .rp-input {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #e3ded4;
          border-radius: 12px;
          background: #fffefa;
          padding: 12px 16px;
          color: #111827;
          font: inherit;
          font-size: 14px;
          outline: none;
          transition: border-color 150ms ease, box-shadow 150ms ease;
        }
        .rp-input::placeholder { color: #9ca3af; }
        .rp-input:hover { border-color: #cfc8ba; }
        .rp-input:focus {
          border-color: #9b9589;
          box-shadow: 0 0 0 1px #9b9589;
        }
        .rp-toggle {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 0;
          background: transparent;
          padding: 0;
          color: #4b5563;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }
        .rp-toggle:hover { color: #111827; }
        .rp-submit {
          width: 100%;
          border: 0;
          border-radius: 12px;
          background: #292823;
          padding: 14px 16px;
          color: #fff;
          font: inherit;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
          transition: background 150ms ease, transform 100ms ease;
        }
        .rp-submit:hover { background: #45433c; }
        .rp-submit:active { transform: scale(0.99); }
        .rp-invalid {
          box-sizing: border-box;
          border: 1px solid #e9e5dc;
          border-radius: 16px;
          background: #fff;
          padding: 40px;
          text-align: center;
          box-shadow: 0 4px 30px rgba(54, 48, 37, 0.04);
        }
        .rp-invalid-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #fef2f2;
          color: #dc2626;
        }
        .rp-invalid h1 { font-size: 26px; }
        .rp-invalid p {
          margin: 8px 0 0;
          color: #6b7280;
          font-size: 14px;
          line-height: 24px;
        }
        .rp-footer {
          margin: 32px 0 0;
          color: #9ca3af;
          text-align: center;
          font-size: 12px;
        }
        @media (max-width: 480px) {
          .rp-page { padding: 32px 16px; }
          .rp-card { padding: 24px; }
          .rp-invalid { padding: 32px 24px; }
        }
      `}</style>
      <div className="rp-shell">
        {open ? (
          <>
            <div className="rp-heading">
              <div className="rp-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>

              <h1>Reset your password</h1>
              <p>Create a new password to secure your account.</p>
            </div>

            <div className="rp-card">
              <form onSubmit={handleFormSubmit} className="rp-form">
                <div className="rp-field">
                  <label htmlFor="password">New password</label>
                  <input
                    id="password"
                    name="password"
                    value={data.password}
                    onChange={handleChange}
                    type={showpassword ? "text" : "password"}
                    placeholder="Enter a new password"
                    autoComplete="new-password"
                    className="rp-input"
                  />
                </div>

                <div className="rp-field">
                  <label htmlFor="confirmPassword">Confirm password</label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    value={data.confirmPassword}
                    onChange={handleChange}
                    type={showpassword ? "text" : "password"}
                    placeholder="Re-enter your new password"
                    autoComplete="new-password"
                    className="rp-input"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setshowpassword((current) => !current)}
                  className="rp-toggle"
                  aria-pressed={showpassword}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {showpassword ? (
                      <>
                        <path d="m2 2 20 20" />
                        <path d="M6.7 6.7C4.7 8 3.2 9.9 2.5 12c1.5 4.2 5.2 7 9.5 7 1.5 0 3-.3 4.3-1" />
                        <path d="M10.7 5.1c.4-.1.9-.1 1.3-.1 4.3 0 8 2.8 9.5 7-.4 1.1-1 2.1-1.7 3" />
                      </>
                    ) : (
                      <>
                        <path d="M2.5 12c1.5-4.2 5.2-7 9.5-7s8 2.8 9.5 7c-1.5 4.2-5.2 7-9.5 7s-8-2.8-9.5-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                  {showpassword ? "Hide passwords" : "Show passwords"}
                </button>

                <button type="submit" className="rp-submit">
                  Reset password
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="rp-invalid">
            <div className="rp-invalid-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
            </div>
            <h1>This link is invalid</h1>
            <p>This reset link may have expired or is no longer valid.</p>
          </div>
        )}

        <p className="rp-footer">© 2026. All rights reserved.</p>
      </div>
    </div>
  );
};

export default ResetPassword;
