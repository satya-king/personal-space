
import React, {
    useState,
    useEffect,
    useCallback,
    useRef
} from "react";

import { Link, useNavigate, useLocation } from "react-router-dom";

import {
    FaHome,
    FaUsers,
    FaChartBar,
    FaCog,
    FaFileAlt,
    FaBoxOpen,
    FaShoppingCart,
    FaTruck,
    FaWarehouse,
    FaClipboardList,
    FaMoneyBill,
    FaCalendarAlt,
    FaTools,
    FaDatabase,
    FaTags,
    FaUserShield,
    FaBell,
    FaPrint,
    FaSearch,
    FaStar,
    FaRegStar,
    FaChevronRight,
    FaBars,
    FaLayerGroup,
    FaHistory,
    FaTrashAlt,
    FaAngleDown,
    FaTimes
} from "react-icons/fa";

import {
    MdDashboard,
    MdInventory,
    MdPayment
} from "react-icons/md";

import { HiOutlineDocumentReport } from "react-icons/hi";

import {
    RiMenuFoldLine,
    RiMenuUnfoldLine
} from "react-icons/ri";

import CommonAPICallsService from "../utils/CommonAPICallsService";

import "./sidebar.css";

const iconMap = {
    home: <FaHome />,
    dashboard: <MdDashboard />,
    user: <FaUsers />,
    users: <FaUsers />,
    report: <FaChartBar />,
    reports: <HiOutlineDocumentReport />,
    setting: <FaCog />,
    settings: <FaCog />,
    config: <FaCog />,
    file: <FaFileAlt />,
    files: <FaFileAlt />,
    document: <FaFileAlt />,
    product: <FaBoxOpen />,
    products: <FaBoxOpen />,
    item: <FaTags />,
    items: <FaTags />,
    order: <FaShoppingCart />,
    orders: <FaShoppingCart />,
    cart: <FaShoppingCart />,
    delivery: <FaTruck />,
    transport: <FaTruck />,
    logistics: <FaTruck />,
    warehouse: <FaWarehouse />,
    stock: <FaWarehouse />,
    inventory: <MdInventory />,
    purchase: <FaClipboardList />,
    purchases: <FaClipboardList />,
    payment: <MdPayment />,
    finance: <FaMoneyBill />,
    billing: <FaMoneyBill />,
    calendar: <FaCalendarAlt />,
    schedule: <FaCalendarAlt />,
    tools: <FaTools />,
    utility: <FaTools />,
    data: <FaDatabase />,
    database: <FaDatabase />,
    role: <FaUserShield />,
    permission: <FaUserShield />,
    access: <FaUserShield />,
    notification: <FaBell />,
    alert: <FaBell />,
    print: <FaPrint />,
    category: <FaLayerGroup />,
    categories: <FaLayerGroup />,
    log: <FaHistory />,
    logs: <FaHistory />,
    audit: <FaHistory />
};

const resolveIcon = (title = "") => {
    const key = title.toLowerCase().replace(/[^a-z]/g, "");

    for (const [keyword, icon] of Object.entries(iconMap)) {
        if (key.includes(keyword)) return icon;
    }

    return <FaLayerGroup />;
};

const Highlight = ({ text = "", query = "" }) => {
    if (!query.trim()) return <span>{text}</span>;

    const index = text.toLowerCase().indexOf(query.toLowerCase());

    if (index === -1) return <span>{text}</span>;

    return (
        <span>
            {text.slice(0, index)}
            <mark className="sb-highlight">
                {text.slice(index, index + query.length)}
            </mark>
            {text.slice(index + query.length)}
        </span>
    );
};

const readStorageArray = (key) => {
    try {
        const value = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
};

const normalizePath = (path = "") => {
    if (!path || path === "#") return "";

    return path.length > 1
        ? path.replace(/\/+$/, "")
        : path;
};

const Sidebar = () => {
    const [menuData, setMenuData] = useState([]);
    const [openMenus, setOpenMenus] = useState([]);
    const [activeItem, setActiveItem] = useState(null);
    const [collapsed, setCollapsed] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("all");

    const [favorites, setFavorites] = useState(() =>
        readStorageArray("sb_favorites")
    );

    const [recentItems, setRecentItems] = useState(() =>
        readStorageArray("sb_recent")
    );

    const [showRecent, setShowRecent] = useState(false);
    const [loading, setLoading] = useState(true);

    const searchRef = useRef(null);

    const navigate = useNavigate();
    const location = useLocation();

    const fetchMenus = useCallback(async () => {
        setLoading(true);

        try {
            const response =
                await CommonAPICallsService.getRoleServices();

            if (response?.data && Array.isArray(response.data)) {
                setMenuData(response.data);

                localStorage.setItem(
                    "menuData",
                    JSON.stringify(response.data)
                );
            } else {
                setMenuData([]);
            }
        } catch (error) {
            console.error("Unable to load sidebar menus:", error);
            setMenuData([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const stored = localStorage.getItem("menuData");

        if (stored) {
            try {
                const parsed = JSON.parse(stored);

                if (Array.isArray(parsed)) {
                    setMenuData(parsed);
                    setLoading(false);
                    return;
                }
            } catch {
                localStorage.removeItem("menuData");
            }
        }

        fetchMenus();
    }, [fetchMenus]);

    useEffect(() => {
        localStorage.setItem(
            "sb_favorites",
            JSON.stringify(favorites)
        );
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem(
            "sb_recent",
            JSON.stringify(recentItems)
        );
    }, [recentItems]);

    const allSubItems = menuData.flatMap((menu) =>
        (menu.subItems || []).map((sub) => ({
            ...sub,
            parentId: menu.id
        }))
    );

    useEffect(() => {
        if (!menuData.length) return;

        const currentPath = normalizePath(location.pathname);

        const matches = allSubItems
            .filter((item) => {
                const path = normalizePath(item.path);

                return (
                    path &&
                    (
                        currentPath === path ||
                        currentPath.startsWith(path + "/")
                    )
                );
            })
            .sort(
                (a, b) =>
                    normalizePath(b.path).length -
                    normalizePath(a.path).length
            );

        if (matches.length > 0) {
            const active = matches[0];

            setActiveItem(active.id);
            setOpenMenus((prev) =>
                prev.includes(active.parentId)
                    ? prev
                    : [...prev, active.parentId]
            );
        } else {
            setActiveItem(null);
        }
    }, [location.pathname, menuData]);

    useEffect(() => {
        const handler = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();

                if (collapsed) {
                    setCollapsed(false);
                    setTimeout(() => searchRef.current?.focus(), 100);
                } else {
                    searchRef.current?.focus();
                }
            }

            if (e.key === "Escape") {
                setSearchQuery("");
            }
        };

        window.addEventListener("keydown", handler);

        return () => window.removeEventListener("keydown", handler);
    }, [collapsed]);

    const isFav = useCallback(
        (id) => favorites.includes(id),
        [favorites]
    );

    const toggleFav = (e, id) => {
        e.preventDefault();
        e.stopPropagation();

        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const toggleMenu = (id) => {
        setOpenMenus((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const handleSubItemClick = (item) => {
        setActiveItem(item.id);

        setRecentItems((prev) => {
            const filtered = prev.filter(
                (recent) => recent.id !== item.id
            );

            return [
                {
                    id: item.id,
                    title: item.title,
                    path: item.path
                },
                ...filtered
            ].slice(0, 5);
        });
    };

    const getFilteredMenus = useCallback(() => {
        let data = menuData;

        if (activeTab === "favs") {
            data = data
                .map((menu) => ({
                    ...menu,
                    subItems: (menu.subItems || []).filter(
                        (sub) => isFav(sub.id)
                    )
                }))
                .filter(
                    (menu) =>
                        isFav(menu.id) ||
                        menu.subItems.length > 0
                );
        }

        if (!searchQuery.trim()) return data;

        const query = searchQuery.toLowerCase().trim();

        return data
            .map((menu) => {
                const parentMatch = menu.title
                    ?.toLowerCase()
                    .includes(query);

                return {
                    ...menu,
                    subItems: parentMatch
                        ? menu.subItems || []
                        : (menu.subItems || []).filter((sub) =>
                            sub.title?.toLowerCase().includes(query)
                        )
                };
            })
            .filter(
                (menu) =>
                    menu.title?.toLowerCase().includes(query) ||
                    menu.subItems.length > 0
            );
    }, [menuData, searchQuery, activeTab, isFav]);

    const filtered = getFilteredMenus();

    const openPage = (item) => {
        if (item.path && item.path !== "#") {
            handleSubItemClick(item);
            navigate(item.path);
        }
    };

    return (
        <aside className={`sb-root ${collapsed ? "sb-collapsed" : ""}`}>

            <div className="sb-brand">
                <div
                    className="sb-brand-logo"
                    onClick={() => navigate("/home")}
                    title="Learner Home"
                >
                    <span>L</span>
                </div>

                {!collapsed && (
                    <div
                        className="sb-brand-info"
                        onClick={() => navigate("/home")}
                    >
                        <span className="sb-brand-name">Learner</span>
                        <span className="sb-brand-caption">
                            MANAGEMENT PORTAL
                        </span>
                    </div>
                )}

                <button
                    className="sb-collapse-btn"
                    onClick={() => setCollapsed((prev) => !prev)}
                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    {collapsed
                        ? <RiMenuUnfoldLine size={17} />
                        : <RiMenuFoldLine size={17} />
                    }
                </button>
            </div>

            {!collapsed && (
                <>
                    <div className="sb-search-wrap">
                        <FaSearch className="sb-search-icon" />

                        <input
                            ref={searchRef}
                            className="sb-search"
                            placeholder="Search menu..."
                            value={searchQuery}
                            onChange={(e) => {
                                const value = e.target.value;

                                setSearchQuery(value);

                                if (value) {
                                    setOpenMenus(
                                        menuData.map((menu) => menu.id)
                                    );
                                }
                            }}
                        />

                        {!searchQuery ? (
                            <span className="sb-search-shortcut">
                                Ctrl K
                            </span>
                        ) : (
                            <button
                                className="sb-search-clear"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                            >
                                <FaTimes />
                            </button>
                        )}
                    </div>

                    <div className="sb-tabs">
                        <button
                            className={`sb-tab ${activeTab === "all" ? "sb-tab-active" : ""
                                }`}
                            onClick={() => setActiveTab("all")}
                        >
                            <FaBars size={12} />
                            <span>All Menus</span>
                        </button>

                        <button
                            className={`sb-tab ${activeTab === "favs" ? "sb-tab-active" : ""
                                }`}
                            onClick={() => setActiveTab("favs")}
                        >
                            <FaStar size={11} />
                            <span>Favorites</span>

                            {favorites.length > 0 && (
                                <span className="sb-badge">
                                    {favorites.length}
                                </span>
                            )}
                        </button>
                    </div>

                    {recentItems.length > 0 &&
                        activeTab === "all" &&
                        !searchQuery && (
                            <div className="sb-section">
                                <button
                                    className="sb-section-header"
                                    onClick={() =>
                                        setShowRecent((prev) => !prev)
                                    }
                                >
                                    <FaHistory size={12} />
                                    <span>Recently Visited</span>

                                    <FaAngleDown
                                        className={
                                            showRecent ? "sb-angle-open" : ""
                                        }
                                    />
                                </button>

                                {showRecent && (
                                    <div className="sb-recent-list">
                                        {recentItems.map((item) => (
                                            <button
                                                key={item.id}
                                                className={`sb-recent-item ${activeItem === item.id
                                                        ? "active"
                                                        : ""
                                                    }`}
                                                onClick={() => openPage(item)}
                                            >
                                                <span className="sb-recent-dot" />
                                                <span>{item.title}</span>
                                            </button>
                                        ))}

                                        <button
                                            className="sb-clear-recent"
                                            onClick={() => {
                                                setRecentItems([]);
                                                setShowRecent(false);
                                            }}
                                        >
                                            <FaTrashAlt size={10} />
                                            Clear history
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                </>
            )}

            {!collapsed && activeTab === "favs" &&
                filtered.length === 0 && (
                    <div className="sb-empty">
                        <FaRegStar size={27} />
                        <strong>No favorites yet</strong>
                        <span>Star menus to access them quickly.</span>
                    </div>
                )}

            {!collapsed && loading && (
                <div className="sb-loading">
                    Loading menus...
                </div>
            )}

            <div className="sb-menu-container">
                <ul className="sb-menu">

                    {filtered.map((menuItem) => {
                        const isOpen = openMenus.includes(menuItem.id);
                        const hasChildren =
                            (menuItem.subItems || []).length > 0;

                        const parentFav = isFav(menuItem.id);

                        return (
                            <li
                                key={menuItem.id}
                                className="sb-menu-item"
                            >
                                <div
                                    className={`sb-parent-row ${isOpen ? "sb-parent-open" : ""
                                        }`}
                                    onClick={() => {
                                        if (collapsed) {
                                            setCollapsed(false);
                                        } else {
                                            toggleMenu(menuItem.id);
                                        }
                                    }}
                                    title={collapsed ? menuItem.title : ""}
                                >
                                    <span className="sb-item-icon">
                                        {resolveIcon(menuItem.title)}
                                    </span>

                                    {!collapsed && (
                                        <>
                                            <span className="sb-item-label">
                                                <Highlight
                                                    text={menuItem.title}
                                                    query={searchQuery}
                                                />
                                            </span>

                                            <span className="sb-item-actions">
                                                <button
                                                    className={`sb-star ${parentFav
                                                            ? "sb-star-on"
                                                            : ""
                                                        }`}
                                                    onClick={(e) =>
                                                        toggleFav(e, menuItem.id)
                                                    }
                                                    title={
                                                        parentFav
                                                            ? "Remove favorite"
                                                            : "Add favorite"
                                                    }
                                                >
                                                    {parentFav
                                                        ? <FaStar size={11} />
                                                        : <FaRegStar size={11} />
                                                    }
                                                </button>

                                                {hasChildren && (
                                                    <FaChevronRight
                                                        className={`sb-chevron ${isOpen
                                                                ? "sb-chevron-open"
                                                                : ""
                                                            }`}
                                                        size={10}
                                                    />
                                                )}
                                            </span>
                                        </>
                                    )}
                                </div>

                                {!collapsed && hasChildren && (
                                    <ul
                                        className={`sb-submenu ${isOpen
                                                ? "sb-submenu-open"
                                                : ""
                                            }`}
                                    >
                                        {menuItem.subItems.map((sub) => {
                                            const subFav = isFav(sub.id);
                                            const isActive =
                                                activeItem === sub.id;

                                            return (
                                                <li
                                                    key={sub.id}
                                                    className="sb-submenu-item"
                                                >
                                                    <Link
                                                        to={sub.path || "#"}
                                                        className={`sb-sub-row ${isActive
                                                                ? "sb-sub-active"
                                                                : ""
                                                            }`}
                                                        onClick={(e) => {
                                                            if (
                                                                !sub.path ||
                                                                sub.path === "#"
                                                            ) {
                                                                e.preventDefault();
                                                                return;
                                                            }

                                                            handleSubItemClick(sub);
                                                        }}
                                                    >
                                                        <span className="sb-sub-icon">
                                                            {resolveIcon(sub.title)}
                                                        </span>

                                                        <span className="sb-sub-label">
                                                            <Highlight
                                                                text={sub.title}
                                                                query={searchQuery}
                                                            />
                                                        </span>
                                                    </Link>

                                                    <button
                                                        className={`sb-star sb-sub-star ${subFav
                                                                ? "sb-star-on"
                                                                : ""
                                                            }`}
                                                        onClick={(e) =>
                                                            toggleFav(e, sub.id)
                                                        }
                                                        title={
                                                            subFav
                                                                ? "Remove favorite"
                                                                : "Add favorite"
                                                        }
                                                        aria-label={
                                                            subFav
                                                                ? "Remove favorite"
                                                                : "Add favorite"
                                                        }
                                                    >
                                                        {subFav
                                                            ? <FaStar size={10} />
                                                            : <FaRegStar size={10} />
                                                        }
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}

                                {collapsed && hasChildren && (
                                    <div className="sb-tooltip-menu">
                                        <div className="sb-tooltip-title">
                                            {menuItem.title}
                                        </div>

                                        {menuItem.subItems.map((sub) => (
                                            <Link
                                                key={sub.id}
                                                to={sub.path || "#"}
                                                className={`sb-tooltip-item ${activeItem === sub.id
                                                        ? "active"
                                                        : ""
                                                    }`}
                                                onClick={(e) => {
                                                    if (
                                                        !sub.path ||
                                                        sub.path === "#"
                                                    ) {
                                                        e.preventDefault();
                                                        return;
                                                    }

                                                    handleSubItemClick(sub);
                                                }}
                                            >
                                                {sub.title}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </li>
                        );
                    })}

                </ul>
            </div>

            {!collapsed && (
                <div className="sb-footer">
                    <span className="sb-footer-status" />
                    <span>System Operational</span>
                    <span className="sb-version">v1.0.0</span>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
