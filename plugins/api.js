import { auth } from "@/plugins/firebase";

// Client for the v3 API. Public calls send no credentials. Pass { authenticated: true } to send the Firebase ID token.
export default ({ $config }, inject) => {
  const base = $config.API_URL;

  async function request(
    path,
    { method = "GET", body, authenticated = false } = {}
  ) {
    const headers = { "Content-Type": "application/json" };
    if (authenticated) {
      const user = auth.currentUser;
      if (!user) throw new Error("Not signed in");
      headers.Authorization = `Bearer ${await user.getIdToken()}`;
    }
    const res = await fetch(base + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw Object.assign(new Error(data.error || res.statusText), {
        status: res.status,
        code: data.error,
      });
    }
    return data;
  }

  inject("api", {
    get: (path, opts) => request(path, { ...opts, method: "GET" }),
    post: (path, body, opts) =>
      request(path, { ...opts, method: "POST", body }),
    patch: (path, body, opts) =>
      request(path, { ...opts, method: "PATCH", body }),
    put: (path, body, opts) => request(path, { ...opts, method: "PUT", body }),
  });
};
