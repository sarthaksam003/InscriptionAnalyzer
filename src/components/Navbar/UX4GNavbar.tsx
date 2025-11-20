import { useEffect } from "react";
import "@/assets/css/accessibility-style.css";
import "@/assets/css/owl-carousel.css";
import "@/assets/css/stylesheet.css";
import "@/assets/css/ux4g-v1.0.1.css";
import img1 from "@/assets/images/in-flag.png";
import img2 from "@/assets/images/glob.svg";
import img3 from "@/assets/images/accessible.svg";
import img4 from "@/assets/images/logo.svg";
import img5 from "@/assets/images/logo-m.png";

const UX4GNavbar = () => {
    useEffect(() => {

        const init = () => {
            if ((window as any).WOW) {
                new (window as any).WOW().init();
            } else {
                // Retry in case WOW loads a bit later
                setTimeout(init, 100);
            }
        };
        init();
    }, []);

    useEffect(() => {
        const trigger = document.getElementById("uw-widget-custom-trigger");
        if (trigger) {
            trigger.addEventListener("click", () => {
                const main = document.getElementById("uw-main");
                if (main) main.style.right = "0px";
            });
        }
    }, []);

    return (
        <header >
            <div className="header-top px-2">
                <div className="container" >
                    <div className="row d-flex align-items-center" >
                        <div className="col-xl-6 col-lg-3 d-flex col-sm-6 col-7 align-items-left">
                            <span className="goi">
                                <a href="https://www.india.gov.in/" target="_blank" className="goi">
                                    <img
                                        src={img1}
                                        className="img-fluid"
                                        alt="indian flag"
                                        loading="lazy"
                                    />
                                    <strong>Government of India</strong>
                                </a>
                            </span>
                        </div>
                        <div className="col-xl-6 col-lg-9 col-sm-6 col-5 text-end d-flex justify-content-end align-items-center">
                            <a href="#Skip-to-Main-Content" className="pr-5 d-none d-sm-inline" style={{ color: "#fff" }}>
                                Skip to Main Content
                            </a>
                            <span className="partition  ">|</span>
                            <span className="d-flex align-items-center ">
                                <button role="button" id="btn-decrease" className="font01" style={{ width: "100%" }} onClick={() => (window as any).decrease?.()}>
                                    A-
                                </button>
                                <button role="button" id="btn-orig" className="font01 active01" style={{ width: "100%" }} onClick={() => (window as any).reset?.()}>
                                    A
                                </button>
                                <button role="button" id="btn-increase" className="font01" style={{ width: "100%" }} onClick={() => (window as any).increase?.()}>
                                    A+
                                </button>
                                <span className="partition" style={{ marginLeft: "0.5rem" }}>|</span>
                            </span>

                            <span className="language01">
                                <form id="langForm" method="POST" className="d-flex align-items-center">
                                    <i className="glog-lang">
                                        <img src={img2} alt="glob" />
                                    </i>
                                    <select name="language" id="changeLang" onChange={() => (window as any).OnSelectedIndexChange?.()}>
                                        <option value="" defaultValue={""} disabled>
                                            Language
                                        </option>
                                        <option value="en" defaultValue={"en"}>English</option>
                                    </select>
                                </form>
                            </span>
                            <span className="d-none d-sm-inline-block">
                                <a className="skip01" id="uw-widget-custom-trigger" contentEditable={false} style={{ cursor: "pointer" }}>
                                    <img src={img3} alt="Accessibility" />
                                    <strong>More</strong>
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div id="header-sticky" className="header-area header-white px-2 pt-2 pb-2 mt-sm-0" >
                <div className="container" >
                    <nav className="navbar navbar-expand-lg bg-body-tertiary">
                        <div className="container-fluid d-flex justify-content-between align-items-center px-0">
                            <div className="d-flex align-items-center gap-2">
                                <a className="navbar-brand d-flex align-items-center gap-2" href="#">
                                    <img src={img4} alt="logo" loading="lazy" />
                                    <img src={img5} alt="dummy" style={{ width: "50%" }} />
                                </a>
                                <button
                                    className="navbar-toggler"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#navbarSupportedContent"
                                >
                                    <span className="navbar-toggler-icon"></span>
                                </button>
                            </div>

                            <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
                                <button type="button" className="btn btn-primary rounded-3 login-btn">
                                    Login
                                </button>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default UX4GNavbar;
