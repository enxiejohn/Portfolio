// Vercel Web Analytics
// Loads Vercel's tracking script. It only records visits once the site is
// deployed on Vercel and Analytics is enabled in the project's dashboard.

window.va = window.va || function () {
  (window.vaq = window.vaq || []).push(arguments);
};

// Skip on your own computer and on GitHub Pages (it would just log a failed request there)
const host = location.hostname;
const skip = host === "" || host === "localhost" || host === "127.0.0.1" || host.endsWith("github.io");

if (!skip) {
  const tag = document.createElement("script");
  tag.defer = true;
  tag.src = "/_vercel/insights/script.js";
  document.head.appendChild(tag);
}
