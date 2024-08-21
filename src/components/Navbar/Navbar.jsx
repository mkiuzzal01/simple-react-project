import React, { useEffect, useState } from "react";
import menu_icon from "../.././assets/menu-alt-2-svgrepo-com.svg";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [bgNav, setBgNav] = useState(false);

  const handleToggle = (toggle) => {
    setToggle(toggle);
  };

  useEffect(() => {
    //Scrolling Manage
    const handleScroll = () => {
      if (window.scrollY) {
        // console.log("Scroll");
        setBgNav(true);
      } else {
        setBgNav(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    //Menu Reset function
    const handleResetSmallMenu = () => {
      if (window.innerWidth >= 1024) {
        // console.log("ok");
        setToggle(false);
      }
    };
    window.addEventListener("resize", handleResetSmallMenu);
  }, []);
//   console.log(bgNav);

  return (
    <div className="fixed top-0 left-0 right-0 z-20 max-w-7xl m-auto ">
      <div
        className={`flex items-center justify-between p-4 bg-green-300 ${
          bgNav ? "bg-opacity-100" : "bg-opacity-20"
        }`}
      >
        <div className="inline-flex items-center space-x-1 ">
          <div onClick={() => handleToggle(!toggle)}>
            <img src={menu_icon} alt="icon" className="w-7 lg:hidden" />
          </div>
          <h1 className="lg:text-3xl text-xl font-bold">E-Buy</h1>
        </div>
      </div>
    </div>
  );
};

export default Navbar;