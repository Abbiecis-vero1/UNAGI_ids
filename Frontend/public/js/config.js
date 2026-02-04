const isLocalhost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

const CONFIG = {
    API_URL: isLocalhost 
        ? "http://localhost:3000" 
        : "https://unagi-ids-dtfd.onrender.com"
};

export default CONFIG;