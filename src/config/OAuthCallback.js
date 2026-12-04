import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function OAuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get("token");
        const refreshToken = searchParams.get("refreshToken");
        const username = searchParams.get("username");
        const roleId = searchParams.get("roleId");
        const exp = searchParams.get("exp");

        if (token) {
            localStorage.setItem("token", token);
            localStorage.setItem("isAuthenticated", "true");
            if (refreshToken) {
                localStorage.setItem("refreshToken", refreshToken);
            }
            if (username) {
                localStorage.setItem("userName", username);
            }
            if (roleId) {
                localStorage.setItem("roleId", roleId);
            }
            if (exp) {
                localStorage.setItem("exp", exp);
            }

            window.history.replaceState({}, document.title, "/oauth-callback");
            navigate("/home", { replace: true });
        } else {
            navigate("/login", { replace: true });
        }
    }, [searchParams, navigate]);

    return <div>Completing Google sign-in...</div>;
}