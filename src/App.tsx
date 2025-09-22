import clsx from "clsx";
import { useState, useEffect } from "react";
import "boxicons/css/boxicons.min.css";
import BY from "./bgImage/BY.jpg";
import BR from "./bgImage/BR.jpg";
import BG from "./bgImage/BG.jpg";
import BP from "./bgImage/BP.jpg";
import BB from "./bgImage/BB.jpg";

const App = () => {
  const [screenSize, setScreenSize] = useState(window.innerWidth);
  const [scrollY, setScrollY] = useState(0);
  const [num, setNum] = useState(0);
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState("home");

  const bgImage = [BY, BR, BG, BP, BB];
  // const borderColor = ["border-gold", "border-blood", "border-leaf", "border-lilac", , "border-water"];
  const bgColor = ["bg-gold", "bg-blood", "bg-leaf", "bg-lilac", "bg-water"];
  const fontColor = ["text-gold", "text-blood", "text-leaf", "text-lilac", "text-water"];
  // const hoverBgColor = ["hover:bg-gold", "hover:bg-blood", "hover:bg-leaf", "hover:bg-lilac", "hover:bg-water"];
  const hoverfontColor = ["hover:text-gold", "hover:text-blood", "hover:text-leaf", "hover:text-lilac", "hover:text-water"];
  const beforebgColor = ["before:bg-gold", "before:bg-blood", "before:bg-leaf", "before:bg-lilac", "before:bg-water"];
  const beforefontColor = ["before:text-gold", "before:text-blood", "before:text-leaf", "before:text-lilac", "before:text-water"];

  useEffect(() => {
    const handleResize = () => setScreenSize(window.innerWidth);
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    handleResize();
    handleScroll();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={clsx(
        "flex flex-col justify-start items-center",
        "w-full h-[auto] min-h-screen px-40",
        "bg-center bg-cover bg-no-repeat"
      )}
      style={{
        backgroundImage: `url(${bgImage[num]})`,
        backgroundColor: "rgba(0,0,0,0.5)",
        backgroundBlendMode: "darken",
      }}
    >
      <header
        className={clsx(
          "fixed top-0 left-0",
          "flex flex-col ",
          "w-full h-auto",
          "p-10 px-[8%]",
          "bg-transparent",
          scrollY > 50 || menu ? "backdrop-blur-[1rem]" : "backdrop-blur-0",
          "font-semibold text-[rgba(255,255,255,0.3)]",
          "transition-all duration-300 ease-in-out"
        )}
        style={{ textShadow: "0px 0px 5px rgba(0,0,0.2)" }}
      >
        <div
          className={clsx(
            "flex flex-row justify-between items-center",
            "w-full h-auto"
          )}
        >
          <div
            className={clsx(
              "text-[2rem]",
              "cursor-pointer",
              "transition-all duration-300 ease-in-out",
              "hover:text-white",
              "max-s6:text-[2.5rem]"
            )}
            onClick={() => num !== bgImage.length-1 ? setNum(num+1) : setNum(0)}
          >
            MWB
          </div>
          <div
            className={clsx(
              "flex flex-row justify-center items-center",
              "gap-10",
              "text-[1.5rem]"
            )}
          >
            {screenSize > 500 ? (
              <>
                <p
                  className={clsx(
                    "hover:text-white",
                    "cursor-pointer",
                    "transition-colors duration-300 ease-in-out",
                    "border-solid",
                    current === "home" &&
                      "text-white border-b-[.2rem] border-b-white"
                  )}
                  onClick={() => setCurrent("home")}
                >
                  Home
                </p>
                <p
                  className={clsx(
                    "hover:text-white",
                    "cursor-pointer",
                    "transition-colors duration-300 ease-in-out",
                    "border-solid",
                    current === "about" &&
                      "text-white border-b-[.2rem] border-b-white"
                  )}
                  onClick={() => setCurrent("about")}
                >
                  About
                </p>
                <p
                  className={clsx(
                    "hover:text-white",
                    "cursor-pointer",
                    "transition-colors duration-300 ease-in-out",
                    "border-solid",
                    current === "project" &&
                      "text-white border-b-[.2rem] border-b-white"
                  )}
                  onClick={() => setCurrent("project")}
                >
                  Project
                </p>
              </>
            ) : (
              <p
                className={clsx(
                  !menu ? "bx bx-menu" : "bx bx-x",
                  "text-[3rem]",
                  "cursor-pointer",
                  "hover:text-white",
                  "max-s6:text-[4rem]"
                )}
                onClick={() => setMenu(!menu)}
              ></p>
            )}
          </div>
        </div>
        {menu && (
          <div
            className={clsx(
              "flex flex-col justify-center",
              "left-0 top-[8rem]",
              "w-full h-auto",
              "bg-transparent",
              "backdrop-blur-[1rem]",
              "text-[1.5rem] text-[rgba(255,255,255,0.3)] font-semibold",
              "max-s6:text-[2rem]"
            )}
            style={{ textShadow: "0px 0px 5px rgba(0,0,0.2)" }}
          >
            <p
              className={clsx(
                "hover:text-white",
                "cursor-pointer",
                current === "home" && "text-white"
              )}
              onClick={() => {
                setCurrent("home");
                setMenu(!menu);
              }}
            >
              Home
            </p>
            <p
              className={clsx("hover:text-white", "cursor-pointer",
                current === "about" && "text-white")}
              onClick={() => {
                setCurrent("about");
                setMenu(!menu);
              }}
            >
              About
            </p>
            <p
              className={clsx("hover:text-white", "cursor-pointer",
                current === "project" && "text-white")}
              onClick={() => {
                setCurrent("project");
                setMenu(!menu);
              }}
            >
              Project
            </p>
          </div>
        )}
      </header>
      <div className={clsx("w-full h-[8rem]")}></div>
      <div
        className={clsx(
          "flex flex-col justify-center items-center",
          "bg-transparent",
          "w-full h-auto"
        )}
      >
        {current === "home" && (
          <div
            className={clsx(
              "flex flex-col justify-center items-center",
              "w-[40rem] h-auto min-h-[61.52rem]",
              "text-[rgba(255,255,255,0.3)]",
              "gap-10"
            )}
            style={{ textShadow: "0px 0px 5px rgba(0,0,0.2)" }}
          >
            <div
              className={clsx(
                "w-full h-auto",
                "text-[5rem] text-white text-center"
              )}
            >
              Mark W. B.
            </div>
            <div
              className={clsx(
                "relative",
                "text-[4rem] font-semibold",
                "bg-clip-text text-transparent"
              )}
            >
              <p
                className={clsx(
                  "flex justify-center items-center",
                  "w-full h-auto",
                  "font-semibold text-center",
                  fontColor[num]
                )}
              >
                Frontend Developer
              </p>
            </div>

            <div
              className={clsx(
                "w-full h-auto",
                "text-[1.5rem] text-center text-white"
              )}
              style={{ textShadow: "2px 2px 5px black" }}
            >
              Computer Engineering graduate with a strong foundation in frontend
              development and expertise in HTML, CSS, JavaScript, and React.
              Passionate about building responsive, user-friendly web interfaces
              and eager to contribute to innovative projects that deliver real
              impact.
            </div>
            <div
              className={clsx(
                "flex flex-row justify-between items-center",
                "w-full h-auto",
                "text-[2rem]"
              )}
            >
              <button
                className={clsx(
                  "relative",
                  "w-[15rem] h-auto p-5",
                  "rounded-[.8rem]",
                  "shadow-[0px_0px_5px_rgba(0,0,0.2)]",
                  "text-black font-semibold",
                  "transition-all duration-300 ease-in-out",
                  "z-[1]",
                  "overflow-hidden",
                  "before:absolute",
                  "before:content-['']",
                  "before:w-0 before:h-full",
                  "before:left-0 before:top-0",
                  "before:bg-black",
                  "before:transition-all duration-300 ease-in-out",
                  "before:z-[-1]",
                  "hover:before:w-full",
                  bgColor[num],
                  hoverfontColor[num],
                  beforefontColor[num]
                )}
              >
                My CV
              </button>
              <button
                className={clsx(
                  "relative",
                  "w-[15rem] h-auto p-5",
                  "rounded-[.8rem]",
                  "shadow-[0px_0px_5px_rgba(0,0,0.2)]",
                  "bg-black",
                  "font-semibold",
                  "transition-all duration-300 ease-in-out",
                  "z-[1]",
                  "hover:text-black",
                  "overflow-hidden",
                  "before:absolute",
                  "before:content-['']",
                  "before:w-0 before:h-full",
                  "before:left-0 before:top-0",
                  "before:text-black",
                  "before:transition-all duration-300 ease-in-out",
                  "before:z-[-1]",
                  "hover:before:w-full",
                  fontColor[num],
                  beforebgColor[num]
                )}
              >
                Contact Me
              </button>
            </div>
            <div
              className={clsx(
                "flex flex-row justify-evenly items-center",
                "w-full h-auto",
                "text-[2.5rem]"
              )}
            >
              <p
                className={clsx(
                  "bx bxl-facebook",
                  "rounded-[50%]",
                  "border-solid border-[.2rem] border-black",
                  "p-5",
                  "cursor-pointer",
                  "transition-shadow duration-300 ease-in-out",
                  "shadow-[inset_0px_0px_5px_white]",
                  "hover:shadow-[0px_0px_5px_rgba(0,0,0.2)]",
                  fontColor[num]
                )}
              ></p>
              <p
                className={clsx(
                  "bx bxl-linkedin",
                  "rounded-[50%]",
                  "border-solid border-[.2rem] border-black",
                  "p-5",
                  "cursor-pointer",
                  "transition-shadow duration-300 ease-in-out",
                  "shadow-[inset_0px_0px_5px_white]",
                  "hover:shadow-[0px_0px_5px_rgba(0,0,0.2)]",
                  fontColor[num]
                )}
              ></p>
              <p
                className={clsx(
                  "bx bxl-github",
                  "rounded-[50%]",
                  "border-solid border-[.2rem] border-black",
                  "p-5",
                  "cursor-pointer",
                  "transition-shadow duration-300 ease-in-out",
                  "shadow-[inset_0px_0px_5px_white]",
                  "hover:shadow-[0px_0px_5px_rgba(0,0,0.2)]",
                  fontColor[num]
                )}
              ></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
