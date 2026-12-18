import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../hooks/useAuth.js"

function ProtectedRoute() {

    const { user, carregando } = useAuth()
    const location = useLocation()

    if (carregando) {

        return (
            <div>
                Carregando...
            </div>
        )

    }

    if (!user || user.isAnonymous) {

        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location
                }}
            />
        )

    }

    return <Outlet />
}

export default ProtectedRoute