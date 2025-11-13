// export async function getCsrfToken() {
//     const response = await fetch("http://localhost:8000/api/csrf/", {
//       credentials: "include",
//     });
//     const data = await response.json();
//     console.log("CSRF cookie set:", data);
//   }

// csrf.ts
export async function initCsrf(): Promise<void> {
    await fetch("http://localhost:8000/csrf", {
      credentials: "include", // ensures cookie is stored
    });
    console.log("CSRF cookie initialized");
  }
  
  export function getCookie(name: string): string | null {
    const cookies = document.cookie ? document.cookie.split(";") : [];
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + "=")) {
        return decodeURIComponent(cookie.substring(name.length + 1));
      }
    }
    return null;
  }
  