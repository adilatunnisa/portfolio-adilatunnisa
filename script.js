document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  const notif = document.getElementById("notif");
  const btn = document.getElementById("sendBtn");

  const hamburger = document.getElementById("hamburger");
  const menu = document.querySelector(".menu");
  const nav = document.querySelector("nav");

  if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
      menu.classList.toggle("active");
    });

    document.querySelectorAll(".menu a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
      });
    });
  }

 
  window.addEventListener("scroll", function () {
    if (nav) {
      nav.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  if (form) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();

      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        showNotif("Harap isi semua field!");
        return;
      }

      btn.classList.add("loading");
      btn.innerText = "Sending...";

      try {
        const response = await fetch("https://formspree.io/f/mpqkrlnj", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ name, email, message })
        });

        if (response.ok) {
          showNotif("Pesan berhasil dikirim!");
          form.reset();
        } else {
          showNotif("Gagal mengirim pesan");
        }

      } catch (error) {
        showNotif("Terjadi error!");
      }


      btn.classList.remove("loading");
      btn.innerText = "Send Message";
    });
  }

  window.downloadCV = function () {
    window.open(
      "https://drive.google.com/uc?export=download&id=1G5L9h6a2F5v7kJFk6Xh5Kcyn09K-pLeK",
      "_blank"
    );
  };

  function showNotif(text) {
    if (!notif) return;

    notif.innerText = text;
    notif.classList.add("show");

    setTimeout(() => {
      notif.classList.remove("show");
    }, 3000);
  }

});