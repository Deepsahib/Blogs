import React, { useEffect, useState } from "react";
import { getUserProfileService, handleLogoutService } from "../services/userService.js";
import { useAuth } from "../context/AuthContext.jsx";

const Myprofile = () => {
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(false);
  const [popup, setpopup] = useState(false);
  const [loading, setLoading] = useState(true);

  const value = useAuth();
  console.log("value is ", value);

  const getMyprofile = async () => {
    try {
      const getprofile = await getUserProfileService();
      setData(getprofile.data);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMyprofile();
  }, []);

  const user = data?.data;
  const firstName = user?.userName?.trim();
  const initials = firstName
    ? firstName
        .split(/\s+/)
        .slice(0, 2)
        .map((name) => name[0])
        .join("")
        .toUpperCase()
    : "U";

  async function handleLogout() {
    const response = await handleLogoutService();
    localStorage.removeItem("token");
    value.setUser(null);
    if (response.success) {
      setpopup(false);
      setOpen(false);
    }
  }

  return (
    <div className="relative ml-1">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white p-1 pr-2 shadow-sm transition-all hover:border-gray-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
        aria-expanded={open}
        aria-label="Open profile menu"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-950 text-xs font-semibold text-white">
          {loading ? "…" : initials}
        </span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {popup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/40 px-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl shadow-gray-950/20"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>
            </div>
            <h2 id="logout-title" className="text-lg font-semibold tracking-tight text-gray-900">
              Sign out?
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-gray-500">Are you sure you want to log out of your account?</p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setpopup(false)}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
              >
                Yes, log out
              </button>
            </div>
          </div>
        </div>
      )}

      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-72 overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-2 shadow-[0_16px_48px_rgba(15,23,42,0.16)]">
          {loading ? (
            <div className="px-3 py-4 text-sm text-gray-500">Loading profile...</div>
          ) : user ? (
            <>
              <div className="flex items-center gap-3 rounded-xl bg-gray-50/80 px-3 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-950 text-sm font-semibold text-white">
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">{firstName}</p>
                  <p className="mt-0.5 truncate text-xs text-gray-500">{user.email}</p>
                </div>
              </div>
              <div className="my-1 border-t border-gray-100" />
              <button
                type="button"
                className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
              >
                My profile
              </button>

              <button
                type="button"
                onClick={() => setpopup(true)}
                className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-200"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="px-3 py-4">
              <p className="text-sm font-medium text-gray-900">Not signed in</p>
              <p className="mt-1 text-xs text-gray-500">Sign in to view your profile.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Myprofile;
