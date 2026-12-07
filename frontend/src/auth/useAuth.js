import { useContext } from "react";
import { AuthContext } from "./context.js";

export function useAuth() {
    const ctx = useContext(AuthContext);

    if (!ctx) {
        throw new Error("useAuth trebuie folosit în interiorul <AuthProvider>.");
    }

    return ctx;
}
