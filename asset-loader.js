// script.js
fetch("https://cdn-assets-loader-sensa.netlify.app//status.json", { cache: "no-store" })
  .then(res => res.json())
  .then(data => {
    if (data.status === "blocked") {
      document.body.innerHTML = `
        <div style="background:black; color:white; font-size:2rem; text-align:center; height:100vh; display: flex; justify-content: center; align-items: center;">
          Ce site est temporairement désactivé.<br>
          Merci de contacter l'administrateur du site.
        </div>
      `;
    }
  })
  .catch(err => {
    console.error("Kill switch check failed", err);
  });