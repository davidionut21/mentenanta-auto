export const API_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "mentenanta_token";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
}

let onUnauthorized = () => {};

export function setUnauthorizedHandler(fn) {
    onUnauthorized = fn;
}

async function request(path, options = {}) {
    const token = getToken();

    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers
        }
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({}));

        if (res.status === 401 && token && !path.startsWith("/auth/")) {
            onUnauthorized();
        }

        throw new Error(
            body.error || `Eroare server: ${res.status}`
        );
    }

    return res.status === 204 ? null : res.json();
}

export function login(email, parola) {
    return request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, parola })
    });
}

export function register(nume, email, parola) {
    return request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ nume, email, parola })
    });
}

export function fetchMe() {
    return request("/auth/me");
}

export async function fetchOperatiuni() {
    const data = await request("/operatiuni");

    if (!Array.isArray(data)) {
        throw new Error(
            "Răspunsul API-ului nu este o listă de operațiuni."
        );
    }

    return data;
}

export function fetchOperatiune(id) {
    return request(
        `/operatiuni/${encodeURIComponent(id)}`
    );
}

export function createOperatiune(operatiune) {
    return request("/operatiuni", {
        method: "POST",
        body: JSON.stringify(operatiune)
    });
}

export function updateOperatiune(id, changes) {
    return request(`/operatiuni/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
    });
}

export function deleteOperatiune(id) {
    return request(`/operatiuni/${id}`, {
        method: "DELETE"
    });
}

export function fetchCategorii() {
    return request("/categorii");
}
