
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaGraduationCap,
    FaHome,
    FaChevronLeft,
    FaUserCircle,
    FaClock,
    FaChevronDown,
    FaShieldAlt
} from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import Swal from "sweetalert2";
import { getRoleIcon, getRoleStyle } from "../utils/CommonFunctions";

const parseExpiry = (raw) => {
    if (!raw) return null;

    const match = raw.trim().match(
        /^(\d{2})-(\d{2})-(\d{4}) (\d{2}):(\d{2}):(\d{2})$/
    );

    if (!match) return null;

    const [, dd, mm, yyyy, hh, min, ss] = match;

    const date = new Date(
        Number(yyyy),
        Number(mm) - 1,
        Number(dd),
        Number(hh),
        Number(min),
        Number(ss)
    );

    if (
        date.getFullYear() !== Number(yyyy) ||
        date.getMonth() !== Number(mm) - 1 ||
        date.getDate() !== Number(dd)
    ) {
        return null;
    }

    return date;
};

const formatCountdown = (totalSecs) => {
    if (totalSecs <= 0) return "00:00";

    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;

    const pad = (n) => String(n).padStart(2, "0");

    return h > 0
        ? `${pad(h)}:${pad(m)}:${pad(s)}`
        : `${pad(m)}:${pad(s)}`;
};

const StickyHeader = () => {
    const navigate = useNavigate();

    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [remaining, setRemaining] = useState(null);

    const dropdownRef = useRef(null);
    const expiryHandled = useRef(false);
    const warningShown = useRef(false);

    const roleId = Number(localStorage.getItem("roleId"));
    const userName = localStorage.getItem("userName") || "User";

    const roleStyle = getRoleStyle(roleId);

    useEffect(() => {
        const expDate = parseExpiry(localStorage.getItem("exp"));

        if (!expDate) {
            setRemaining(null);
            return;
        }

        let interval;

        const handleExpiry = () => {
            if (expiryHandled.current) return;

            expiryHandled.current = true;
            clearInterval(interval);

            Swal.fire({
                title: "Session Expired",
                text: "Your session has expired. Please login again.",
                icon: "warning",
                confirmButtonColor: "#315A47",
                confirmButtonText: "Login",
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then(() => {
                localStorage.clear();
                navigate("/login", { replace: true });
            });
        };

        const updateTimer = () => {
            const seconds = Math.max(
                0,
                Math.floor((expDate.getTime() - Date.now()) / 1000)
            );

            setRemaining(seconds);

            if (seconds <= 300 && seconds > 0 && !warningShown.current) {
                warningShown.current = true;

                Swal.fire({
                    title: "Session Expiring Soon",
                    text: "Your session will expire in five minutes. Please save your work.",
                    icon: "warning",
                    confirmButtonColor: "#315A47",
                    confirmButtonText: "Understood",
                    timer: 10000,
                    timerProgressBar: true
                });
            }

            if (seconds <= 0) {
                handleExpiry();
            }
        };

        updateTimer();

        if (!expiryHandled.current) {
            interval = setInterval(updateTimer, 1000);
        }

        return () => clearInterval(interval);
    }, [navigate]);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownVisible(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setDropdownVisible(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const handleLogout = () => {
        setDropdownVisible(false);

        Swal.fire({
            title: "Logout",
            text: "Are you sure you want to logout?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#315A47",
            cancelButtonColor: "#A65F59",
            confirmButtonText: "Yes, Logout",
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.clear();
                localStorage.setItem("isVerified", "true");

                navigate("/login", { replace: true });
            }
        });
    };

    const getTimerClass = () => {
        if (remaining <= 300) return "sh-timer-urgent";
        if (remaining <= 600) return "sh-timer-warning";
        return "";
    };

    return (
        <header className="sh-header">

            <div className="sh-header-main">

                <div className="sh-brand-section">

                    <button
                        className="sh-logo"
                        onClick={() => navigate("/home")}
                        title="Learner Home"
                        aria-label="Learner Home"
                    >
                        <FaGraduationCap size={25} />
                    </button>

                    <div
                        className="sh-brand-details"
                        onClick={() => navigate("/home")}
                    >
                        <div className="sh-brand-name">
                            LEARNER
                            <span className="sh-brand-dot">.</span>
                        </div>

                        <div className="sh-brand-subtitle">
                            MANAGEMENT PORTAL
                        </div>
                    </div>

                    <div className="sh-brand-divider" />

                    <div className="sh-brand-description">
                        <FaShieldAlt size={13} />
                        <span>Chaos.exe Running</span>
                    </div>

                </div>

                <div className="sh-header-actions">

                    {remaining !== null && (
                        <div
                            className={`sh-timer ${getTimerClass()}`}
                            role="timer"
                            aria-label={`Session expires in ${formatCountdown(remaining)}`}
                        >
                            <div className="sh-timer-icon">
                                <FaClock size={15} />
                            </div>

                            <div className="sh-timer-info">
                                <span className="sh-timer-label">
                                    SESSION EXPIRES IN
                                </span>

                                <strong className="sh-timer-countdown">
                                    {remaining > 0
                                        ? formatCountdown(remaining)
                                        : "Expired"}
                                </strong>
                            </div>

                            {remaining > 0 && remaining <= 300 && (
                                <span className="sh-timer-pulse" />
                            )}
                        </div>
                    )}

                    <div className="sh-header-separator" />

                    <div className="sh-profile-wrapper" ref={dropdownRef}>

                        <button
                            className={`sh-profile ${dropdownVisible ? "sh-profile-active" : ""
                                }`}
                            onClick={() =>
                                setDropdownVisible((prev) => !prev)
                            }
                            aria-expanded={dropdownVisible}
                            aria-haspopup="true"
                        >
                            <div className="sh-profile-avatar">
                                <FaUserCircle size={29} />
                            </div>

                            <div className="sh-profile-info">
                                <span className="sh-profile-name">
                                    {userName}
                                </span>

                                <span className="sh-profile-role">
                                    {getRoleIcon(roleId)}
                                    <span>Account</span>
                                </span>
                            </div>

                            <FaChevronDown
                                className={`sh-profile-arrow ${dropdownVisible ? "sh-arrow-open" : ""
                                    }`}
                                size={11}
                            />
                        </button>

                        {dropdownVisible && (
                            <div className="sh-dropdown">

                                <div className="sh-dropdown-header">

                                    <div className="sh-dropdown-avatar">
                                        <FaUserCircle size={37} />
                                    </div>

                                    <div className="sh-dropdown-user">
                                        <strong>{userName}</strong>

                                        <span
                                            className="sh-dropdown-role"
                                            style={
                                                roleStyle &&
                                                    typeof roleStyle === "object"
                                                    ? roleStyle
                                                    : {}
                                            }
                                        >
                                            {getRoleIcon(roleId)}
                                            &nbsp; Role - {roleId}
                                        </span>
                                    </div>
                                </div>

                                <div className="sh-dropdown-divider" />

                                <button
                                    className="sh-logout-button"
                                    onClick={handleLogout}
                                >
                                    <IoMdLogOut size={19} />
                                    <span>Logout</span>
                                </button>

                            </div>
                        )}
                    </div>

                </div>
            </div>

            <div className="sh-header-bottom">

                <div className="sh-navigation">

                </div>

                <div className="sh-header-context">
                    <button
                        className="sh-nav-button"
                        onClick={() => navigate(-1)}
                        title="Go Back"
                    >
                        <FaChevronLeft size={11} />
                        <span>Back</span>
                    </button>

                    <span className="sh-nav-divider" />
                    <button
                        className="sh-nav-button"
                        onClick={() => navigate("/home")}
                        title="Home"
                    >
                        <FaHome size={13} />
                        <span>Home</span>
                    </button>
                </div>

            </div>

        </header>
    );
};

export default StickyHeader;
