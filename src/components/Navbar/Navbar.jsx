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

  }, []);
  return <div className="fixed top-0 left-0 right-0 z-20"></div>;
};

export default Navbar;