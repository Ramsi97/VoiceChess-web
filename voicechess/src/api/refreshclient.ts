// Isolated plain axios instance — NO interceptors.
// Used exclusively for the /auth/refresh call so it can never
// trigger the 401 response handler on `api` (infinite loop risk).
import axios from 'axios';

const authRefreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,   // must send the httpOnly refresh-token cookie
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default authRefreshClient;
