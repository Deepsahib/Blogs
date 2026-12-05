import React, { useEffect, useState } from "react";
import { getUserProfileService, handleLogoutService } from "../services/userService.js";
import { useAuth } from "../context/AuthContext.jsx";

const Myprofile = () => {
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);


  const value=useAuth();
  console.log("value is ",value);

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

   async function handleLogout(){
      await handleLogoutService();
      localStorage.removeItem("token");
      value.setUser(null);

    }

  return (
    <div className="relative ml-1">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white p-1 pr-2 shadow-sm transition-all hover:border-gray-300 hover:shadow-md"
        aria-expanded={open}
        aria-label="Open profile menu"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white">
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

      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] w-[260px] overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
          {loading ? (
            <div className="px-3 py-4 text-sm text-gray-500">Loading profile...</div>
          ) : user ? (
            <>
              <div className="flex items-center gap-3 rounded-xl px-3 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {firstName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
              </div>
              <div className="my-1 border-t border-gray-100" />
              <button
                type="button"
                className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                My profile
              </button>

              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <div className="px-3 py-4">
              <p className="text-sm font-medium text-gray-900">Not signed in</p>
              <p className="mt-1 text-xs text-gray-500">
                Sign in to view your profile.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Myprofile;
