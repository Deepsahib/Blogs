import { useNavigate } from "react-router-dom";
import Myprofile from "../pages/Myprofile.jsx";

const Navbar = () => {
  const navigate=useNavigate();

  const navbaritems = [
    { title: "Home", path: "/" },
    { title: "Explore", path: "/explore" },
    { title: "Categories", path: "/categories" },
    { title: "Get started", path: "/login" },
    { title: "Create Blog", path: "/create-blog" },
    { title: "Your Blogs", path: "user-blog" },
  ];

  function handleRoutes(path) {
    navigate(path)
  }


  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#e9e5dc] bg-[#f7f5f0]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        <h1
          onClick={() => navigate("/")}
          className="cursor-pointer text-xl font-semibold tracking-tight text-gray-900"
        >
          journal<span className="text-gray-400">.</span>
        </h1>

        <div className="flex items-center gap-1 sm:gap-2">
          {navbaritems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleRoutes(item.path)}
              className={`hidden rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 md:block sm:px-4 ${
                item.title === "Get started"
                  ? "bg-black text-white hover:bg-gray-800"
                  : "text-gray-500 hover:bg-gray-100 hover:text-black"
              }`}
            >
              {item.title}
            </button>
          ))}
          <Myprofile />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;