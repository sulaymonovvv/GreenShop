import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa";
import { useReduxDispatch, useReduxSelector } from "../../hooks/useRedux";
import { setAuthorizationModalVisibility } from "../../redux/modal-store";

const Header = () => {
  const dispatch = useReduxDispatch();
  const navigate = useNavigate();
  const { user, isAuth } = useReduxSelector((state) => state.userSlice);
  return (
    <div className="flex items-center justify-between w-[90%] mx-auto pt-4 border-b-2 border-b-gray-200 pb-3">
      <img
        src="https://green-shop-otabek.vercel.app/assets/logo-nyVMFuKc.svg"
        alt=""
      />
      <nav className="flex items-center justify-center gap-5">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-black font-bold" : "text-gray-500 font-semibold"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/blog"
          className={({ isActive }) =>
            isActive ? "text-black font-bold " : "text-gray-500 font-semibold"
          }
        >
          Blog
        </NavLink>
        <NavLink
          to="/plantcare"
          className={({ isActive }) =>
            isActive ? "text-black font-bold" : "text-gray-500 font-semibold"
          }
        >
          Plant Care
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            isActive ? "text-black font-bold" : "text-gray-500 font-semibold"
          }
        >
          Shop
        </NavLink>
      </nav>
      <div className="flex items-center justify-center gap-3">
        <IoSearch />
        <FaCartShopping />
        <button
          onClick={() => {
            if (isAuth) {
              return navigate("/profile");
            }
            dispatch(setAuthorizationModalVisibility());
          }}
          className="flex gap-2 items-center border bg-green-600 rounded-lg font-medium text-white p-[7px_25px] cursor-pointer"
        >
          <FaAngleRight />
          {user ? user.name : "Login"}
        </button>
      </div>
    </div>
  );
};

export default Header;
