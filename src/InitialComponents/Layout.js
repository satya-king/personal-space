
import React from "react";
import { Outlet } from "react-router-dom";
import {
    FaGraduationCap,
    FaCircle,
    FaShieldAlt
} from "react-icons/fa";

import StickyHeader from "./StickyHeader";
import Sidebar from "./Sidebar";

const Layout = () => {
    return (
        <div className="app-layout">

            <header className="app-header">
                <StickyHeader />
            </header>

            <div className="app-content">

                <Sidebar />

                <main className="app-main">
                    <div className="app-page-content">
                        <Outlet />
                    </div>
                </main>

            </div>

            <footer className="app-footer">

                <div className="app-footer-brand">
                    <div className="app-footer-logo">
                        <FaGraduationCap size={17} />
                    </div>

                    <div className="app-footer-brand-info">
                        <strong>LEARNER</strong>
                        <span>MANAGEMENT PORTAL</span>
                    </div>
                </div>

                <div className="app-footer-copyright">
                    © {new Date().getFullYear()} Learner. All Rights Reserved.
                </div>

                <div className="app-footer-right">

                    <div className="app-footer-status">
                        <FaCircle size={7} />
                        <span>System Operational</span>
                    </div>

                    <span className="app-footer-divider" />

                    <div className="app-footer-version">
                        <FaShieldAlt size={11} />
                        <span>v1.0.0</span>
                    </div>

                </div>

            </footer>

        </div>
    );
};

export default Layout;
