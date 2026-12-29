import { useState } from "react";
import { NavLink } from "react-router-dom";
import { MdMenu, MdOutlineHome, MdAccountCircle } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";
import { BiCube } from "react-icons/bi";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";


const links = [
  { to: "/browse", label: "Home", Icon: MdOutlineHome },
  //{ to: "/products", label: "Products", Icon: AiFillProduct },
  { to: "/cart", label: "Cart", Icon: FaShoppingCart },
  { to: "/orders", label: "Orders", Icon: BiCube },
  { to: "/account", label: "Account", Icon: MdAccountCircle },
];

export default function Sidebar() {
  const [isOpen, setOpen] = useState(false);
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/v1/user/logout', {
        method: "POST",
        credentials: "include"
      });
      if (response.ok) {
        navigate("/")
      } else {
        throw new Error("Logout Fail")
      }

    } catch (error) {
      console.log("Logout Fail", error);

    }
  }


  return (
    <aside className={`sticky top-0 z-40 flex flex-col h-[calc(100dvh-72px)]
       sm:h-[calc(100dvh-80px)] self-start overflow-y-auto shrink-0 border-r border-white/10 bg-[#071735]
        text-white shadow-xl transition-[width] duration-200
     ${isOpen ? "w-44 sm:w-56" : "w-[68px] sm:w-[76px]"}`}>
      <button
        type="button"
        aria-label={isOpen ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={isOpen}
        onClick={() => setOpen((open) => !open)}
        className={`flex h-14 w-full items-center gap-4 px-5 text-slate-300 transition hover:bg-white/10 hover:text-white ${isOpen ? "justify-start" : "justify-center !px-0"}`}
      >
        <MdMenu size={25} />
        {isOpen && <span className="text-sm font-semibold">Menu</span>}
      </button>
      <nav aria-label="Main navigation" className="flex-1 space-y-1 px-2 pb-5">
        {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={!isOpen ? label : undefined}
            className={({ isActive }) => `flex min-h-12 items-center gap-4 rounded-xl px-3 text-slate-300 transition hover:bg-white/10 hover:text-white ${isOpen ? "justify-start" : "justify-center !px-0"} ${isActive ? "bg-blue-500/20 text-blue-200 ring-1 ring-inset ring-blue-300/20" : ""}`}
          >
            <Icon size={23} className="shrink-0" />
            {isOpen && <span className="text-sm font-medium">{label}</span>}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={() => {
          const isConfirm = window.confirm(
            "Are you sure you want to logout?"
          );

          if (isConfirm) {
            logout();
          }
        }}
        type="button"
        title={!isOpen ? "Logout" : undefined}
        className={`mb-4 mx-2 flex min-h-12 items-center gap-4 rounded-xl px-3 text-red-300 transition hover:bg-red-500/10 ${isOpen ? "justify-start" : "justify-center !px-0"
          }`}
      >
        <FiLogOut size={23} className="shrink-0" />
        {isOpen && <span className="text-sm font-medium">Logout</span>}
      </button>
    </aside>
  );
}
