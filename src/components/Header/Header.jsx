import React from "react";
import image from "../../assets/banner.jpg";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";

const Header = () => {
  return (
    <div className="h-[45rem]">
      <Parallax
        pages={1.2}
        style={{
          maxWidth: "1280px",
          scrollBehavior: "smooth",
          scrollbarWidth: "none",
          maxHeight: "45rem",
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
      </Parallax>
    </div>
  );
};

export default Header;