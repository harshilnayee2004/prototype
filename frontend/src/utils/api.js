const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function apiFetch(endpoint, options = {}) {
  // Prepend API_BASE_URL if it is a relative endpoint path
  const url = endpoint.startsWith('http://') || endpoint.startsWith('https://')
    ? endpoint
    : `${API_BASE_URL}${endpoint}`;

  const defaultOptions = {
    ...options,
    // Crucial for cross-origin cookie setting (Vercel -> AWS)
    credentials: options.credentials || 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    }
  };

  return fetch(url, defaultOptions);
}
