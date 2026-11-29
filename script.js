/* ETERNAL VOWS | Ubah data pada bagian CONFIG di bawah ini. */
const CONFIG = {
  couple: {
    groom: "Rayyan Alfarezi",
    bride: "Aleena Zafeera"
  },

  // Isi tanggal dalam format ISO lokal: "2027-06-12T09:00:00+07:00"
  // Biarkan null jika tanggal belum ditentukan.
  weddingDate: "2035-07-17T09:00:00+07:00",

  // Isi nomor WhatsApp dengan kode negara, tanpa +, spasi, atau tanda baca.
  // Contoh format Indonesia: "6281234567890"
  whatsappNumber: "6281328702852",

  // Nama tamu dapat diisi melalui URL: ?to=Nama%20Tamu
  defaultGuestName: "Tamu Undangan",

  events: {
    akad: {
      dateText: "Tanggal menyusul",
      timeText: "2035-07-17",
      venue: "Lokasi akad",
      address: "Hermes Palace Hotel",
      mapsUrl: "https://maps.app.goo.gl/sVqR6Jnrar8Ehf4B7?g_st=ac"
    },
    reception: {
      dateText: "Tanggal menyusul",
      timeText: "2035-07-19",
      venue: "Lokasi resepsi",
      address: "Hermes Palace Hotel",
      mapsUrl: "https://maps.app.goo.gl/sVqR6Jnrar8Ehf4B7?g_st=ac"
    }
  },

  // Isi URL gambar langsung (jpg/png/webp/gif). Kosongkan untuk memakai fallback lokal.
  // Fallback lokal akan digunakan otomatis jika gambar online gagal dimuat.
  images: {
    cover:    { online: "https://www.google.com/search?client=ms-android-xiaomi-terr1-rso1&hs=aMQW&sca_esv=48e602bcb25e4014&sxsrf=AKL5yDhxfoKcJqFOqDp84Qpa8xF0o4Ostg:1795962212141&udm=2&fbs=ACAhTvymEiI0a3sHxztLZaftdaFO2CSdtRXyg5hYzpS17vCZMu7wlYUAQm2TS0LHpt8GUYeLTjeIPUmxSFBf6C9Qx2nQ5nLSi8gIbJUvLbVJ7A19IH5-Tq6faKhhYrmEHF11zk4dimzG_jhNa-X0KC6iimmv1KDf4YJgS-Qh1znMw5-YXEL3OZ1TsTQDJivDuPTSqPYOSmi3CMYHv1IsEgiF0mOyw1qO422jvtVbf6wEzIPsEkdtiHc&q=gif+chibi+pentol&sa=X&ved=2ahUKEwiF2bzNsK2YAxVi-jgGHQt6LW4QtKgLegQIEhAB&biw=360&bih=706&dpr=2#sv=CAMSZBoyKhBlLWg4UnZxM3FvU0s3YmFNMg5oOFJ2cTNxb1NLN2JhTToOaTlNRWFNNXJXaTBhX00gBCokCg5yTzdGWE02U0hJdTZxTRIQZS1oOFJ2cTNxb1NLN2JhTRgAMAFKBAgBEAIYByDcker3DUoIEAIYASACKAE", fallback: "assets/img1.gif" },
    story:    { online: "https://www.google.com/search?client=ms-android-xiaomi-terr1-rso1&hs=aMQW&sca_esv=48e602bcb25e4014&sxsrf=AKL5yDhxfoKcJqFOqDp84Qpa8xF0o4Ostg:1795962212141&udm=2&fbs=ACAhTvymEiI0a3sHxztLZaftdaFO2CSdtRXyg5hYzpS17vCZMu7wlYUAQm2TS0LHpt8GUYeLTjeIPUmxSFBf6C9Qx2nQ5nLSi8gIbJUvLbVJ7A19IH5-Tq6faKhhYrmEHF11zk4dimzG_jhNa-X0KC6iimmv1KDf4YJgS-Qh1znMw5-YXEL3OZ1TsTQDJivDuPTSqPYOSmi3CMYHv1IsEgiF0mOyw1qO422jvtVbf6wEzIPsEkdtiHc&q=gif+chibi+pentol&sa=X&ved=2ahUKEwiF2bzNsK2YAxVi-jgGHQt6LW4QtKgLegQIEhAB&biw=360&bih=706&dpr=2#sv=CAMSZBoyKhBlLXJ0eEFkMVZrLWVsREpNMg5ydHhBZDFWay1lbERKTToOMV95bkNuaklEam9IQk0gBCokCg5yTzdGWE02U0hJdTZxTRIQZS1ydHhBZDFWay1lbERKTRgAMAFKBAgBEAIYByDoo_rVAUoIEAIYASACKAE", fallback: "assets/img2.gif" },
    gallery1: { online: "https://www.google.com/search?client=ms-android-xiaomi-terr1-rso1&hs=aMQW&sca_esv=48e602bcb25e4014&sxsrf=AKL5yDhxfoKcJqFOqDp84Qpa8xF0o4Ostg:1795962212141&udm=2&fbs=ACAhTvymEiI0a3sHxztLZaftdaFO2CSdtRXyg5hYzpS17vCZMu7wlYUAQm2TS0LHpt8GUYeLTjeIPUmxSFBf6C9Qx2nQ5nLSi8gIbJUvLbVJ7A19IH5-Tq6faKhhYrmEHF11zk4dimzG_jhNa-X0KC6iimmv1KDf4YJgS-Qh1znMw5-YXEL3OZ1TsTQDJivDuPTSqPYOSmi3CMYHv1IsEgiF0mOyw1qO422jvtVbf6wEzIPsEkdtiHc&q=gif+chibi+pentol&sa=X&ved=2ahUKEwiF2bzNsK2YAxVi-jgGHQt6LW4QtKgLegQIEhAB&biw=360&bih=706&dpr=2#sv=CAMSZBoyKhBlLUs0LXh2WWlhNVVfMjVNMg5LNC14dllpYTVVXzI1TToOaTdzSEhKVnlTMlZUc00gBCokCg5BemxIYUZKd0pmQXkwTRIQZS1LNC14dllpYTVVXzI1TRgAMAFKBAgBEAIYByDa2aCJD0oIEAIYASACKAE", fallback: "assets/img3.gif" },
    gallery2: { online: "https://www.google.com/search?client=ms-android-xiaomi-terr1-rso1&hs=aMQW&sca_esv=48e602bcb25e4014&sxsrf=AKL5yDhxfoKcJqFOqDp84Qpa8xF0o4Ostg:1795962212141&udm=2&fbs=ACAhTvymEiI0a3sHxztLZaftdaFO2CSdtRXyg5hYzpS17vCZMu7wlYUAQm2TS0LHpt8GUYeLTjeIPUmxSFBf6C9Qx2nQ5nLSi8gIbJUvLbVJ7A19IH5-Tq6faKhhYrmEHF11zk4dimzG_jhNa-X0KC6iimmv1KDf4YJgS-Qh1znMw5-YXEL3OZ1TsTQDJivDuPTSqPYOSmi3CMYHv1IsEgiF0mOyw1qO422jvtVbf6wEzIPsEkdtiHc&q=gif+chibi+pentol&sa=X&ved=2ahUKEwiF2bzNsK2YAxVi-jgGHQt6LW4QtKgLegQIEhAB&biw=360&bih=706&dpr=2#sv=CAMSZhoyKhBlLWZodzl4cW9tVnZtLUJNMg5maHc5eHFvbVZ2bS1CTToOWWxneXY4ZVZJVmEzSk0gBCokCg41Tnhvd25mRHhkY19DTRIQZS1maHc5eHFvbVZ2bS1CTRgAMAFKBAgBEAJQARgHIMu4qrYGSggQAhgBIAIoAQ", fallback: "assets/img4.gif" },
    gallery3: { online: "https://www.google.com/search?client=ms-android-xiaomi-terr1-rso1&hs=aMQW&sca_esv=48e602bcb25e4014&sxsrf=AKL5yDhxfoKcJqFOqDp84Qpa8xF0o4Ostg:1795962212141&udm=2&fbs=ACAhTvymEiI0a3sHxztLZaftdaFO2CSdtRXyg5hYzpS17vCZMu7wlYUAQm2TS0LHpt8GUYeLTjeIPUmxSFBf6C9Qx2nQ5nLSi8gIbJUvLbVJ7A19IH5-Tq6faKhhYrmEHF11zk4dimzG_jhNa-X0KC6iimmv1KDf4YJgS-Qh1znMw5-YXEL3OZ1TsTQDJivDuPTSqPYOSmi3CMYHv1IsEgiF0mOyw1qO422jvtVbf6wEzIPsEkdtiHc&q=gif+chibi+pentol&sa=X&ved=2ahUKEwiF2bzNsK2YAxVi-jgGHQt6LW4QtKgLegQIEhAB&biw=360&bih=706&dpr=2#sv=CAMSZBoyKhBlLVRyUHNqODBZZGZvYjNNMg5UclBzajgwWWRmb2IzTToONWYxb1NTOGZvelFBbk0gBCokCg40YmJQcmRtdy1rOE01TRIQZS1UclBzajgwWWRmb2IzTRgAMAFKBAgBEAIYByDk0JbWAUoIEAIYASACKAE", fallback: "assets/img5.gif" },
    closing:  { online: "https://www.google.com/search?client=ms-android-xiaomi-terr1-rso1&hs=aMQW&sca_esv=48e602bcb25e4014&sxsrf=AKL5yDhxfoKcJqFOqDp84Qpa8xF0o4Ostg:1795962212141&udm=2&fbs=ACAhTvymEiI0a3sHxztLZaftdaFO2CSdtRXyg5hYzpS17vCZMu7wlYUAQm2TS0LHpt8GUYeLTjeIPUmxSFBf6C9Qx2nQ5nLSi8gIbJUvLbVJ7A19IH5-Tq6faKhhYrmEHF11zk4dimzG_jhNa-X0KC6iimmv1KDf4YJgS-Qh1znMw5-YXEL3OZ1TsTQDJivDuPTSqPYOSmi3CMYHv1IsEgiF0mOyw1qO422jvtVbf6wEzIPsEkdtiHc&q=gif+chibi+pentol&sa=X&ved=2ahUKEwiF2bzNsK2YAxVi-jgGHQt6LW4QtKgLegQIEhAB&biw=360&bih=706&dpr=2#sv=CAMSQBoyKhBlLU96aWc0Tko5ZHRFLWRNMg5PemlnNE5KOWR0RS1kTToOeUZtLVpjeVk4QWRMb00gBDgASgQIARACUAEYByC4255wSggQAhgBIAIoAQ", fallback: "assets/img6.gif" }
  },

  // Musik opsional. Letakkan file audio di assets/ lalu tulis path-nya.
  musicFile: "assets/bgm.mp3"
};

const $ = (selector) => document.querySelector(selector);

function setText(selector, value) {
  const el = $(selector);
  if (el && value) el.textContent = value;
}

function initImages() {
  document.querySelectorAll("img[data-image-key]").forEach((img) => {
    const key = img.dataset.imageKey;
    const source = CONFIG.images[key];
    if (!source) return;

    // Fallback lokal dipasang lebih dahulu agar selalu ada gambar dasar.
    img.src = source.fallback;
    if (source.online && source.online.trim()) {
      const remote = new Image();
      remote.onload = () => { img.src = source.online; };
      remote.onerror = () => { img.src = source.fallback; };
      remote.src = source.online;
    }
  });
}

function initPersonalization() {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to");
  setText("#guestName", guest ? guest.replace(/[<>]/g, "").slice(0, 70) : CONFIG.defaultGuestName);
  setText(".hero h1 span:first-child", CONFIG.couple.groom.split(" ")[0]);
  setText(".hero h1 span:last-child", CONFIG.couple.bride.split(" ")[0]);
  document.title = `The Wedding of ${CONFIG.couple.groom} & ${CONFIG.couple.bride}`;
  const date = CONFIG.weddingDate ? new Date(CONFIG.weddingDate) : null;
  if (date && !Number.isNaN(date.getTime())) {
    setText("#heroDate", new Intl.DateTimeFormat("id-ID", {day:"numeric",month:"long",year:"numeric"}).format(date).toUpperCase());
  }
}

function initEvents() {
  const events = [
    ["akad", CONFIG.events.akad],
    ["reception", CONFIG.events.reception]
  ];
  events.forEach(([key, event]) => {
    setText(`#${key === "akad" ? "akad" : "reception"}Date`, event.dateText);
    setText(`#${key === "akad" ? "akad" : "reception"}Time`, event.timeText);
    setText(`#${key === "akad" ? "akad" : "reception"}Venue`, event.venue);
    setText(`#${key === "akad" ? "akad" : "reception"}Address`, event.address);
    const link = $(`#${key === "akad" ? "akad" : "reception"}Map`);
    if (link) {
      if (event.mapsUrl) {
        link.href = event.mapsUrl;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    }
  });
}

let countdownTimer = null;
function initCountdown() {
  const target = CONFIG.weddingDate ? new Date(CONFIG.weddingDate).getTime() : NaN;
  const note = $("#countdownNote");
  if (!Number.isFinite(target)) {
    note.textContent = "Tanggal acara akan segera diumumkan.";
    return;
  }
  const update = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      $("#countdown").innerHTML = "<div class='countdown-finished'>Hari bahagia telah tiba ♡</div>";
      note.textContent = "Semoga menjadi awal perjalanan yang penuh berkah.";
      clearInterval(countdownTimer);
      return;
    }
    const units = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000)
    };
    Object.entries(units).forEach(([id, value]) => setText(`#${id}`, String(value).padStart(2, "0")));
    note.textContent = "Kami menantikan hari istimewa bersama Anda.";
  };
  update();
  countdownTimer = setInterval(update, 1000);
}

function initNavigation() {
  const menu = $("#menuToggle");
  const nav = $("#navLinks");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "☰";
  }));
  $("#openInvitation").addEventListener("click", () => {
    document.body.classList.add("invitation-opened");
    $("#story").scrollIntoView({behavior:"smooth"});
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  items.forEach((item) => observer.observe(item));
}

function initRSVP() {
  $("#rsvpForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#guestInput").value.trim();
    const attendance = $("#attendance").value;
    const count = $("#guestCount").value;
    const message = $("#message").value.trim();

    if (!name || !attendance) {
      $("#formNote").textContent = "Nama dan konfirmasi kehadiran wajib diisi.";
      return;
    }
    if (!CONFIG.whatsappNumber || !/^\d{8,15}$/.test(CONFIG.whatsappNumber)) {
      $("#formNote").textContent = "Nomor WhatsApp belum diatur. Isi CONFIG.whatsappNumber di script.js terlebih dahulu.";
      return;
    }

    const text = [
      `Assalamu'alaikum. Saya ${name}.`,
      `Konfirmasi kehadiran untuk pernikahan ${CONFIG.couple.groom} & ${CONFIG.couple.bride}:`,
      `Status: ${attendance}.`,
      attendance === "Hadir" ? `Jumlah tamu: ${count} orang.` : "",
      message ? `Ucapan dan doa: ${message}` : "",
      "Terima kasih."
    ].filter(Boolean).join("\n");

    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    $("#formNote").textContent = "WhatsApp dibuka. Periksa pesan lalu tekan Kirim.";
  });
}

function initMusic() {
  const audio = $("#backgroundMusic");
  const button = $("#musicToggle");
  const label = $("#musicLabel");
  if (CONFIG.musicFile) audio.src = CONFIG.musicFile;
  else {
    button.disabled = true;
    button.title = "Tambahkan file musik pada CONFIG.musicFile";
    label.textContent = "Musik";
    button.style.opacity = ".55";
    return;
  }
  button.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        label.textContent = "Pause";
        button.setAttribute("aria-label", "Jeda musik");
      } else {
        audio.pause();
        label.textContent = "Musik";
        button.setAttribute("aria-label", "Putar musik");
      }
    } catch {
      label.textContent = "Tidak tersedia";
    }
  });
  
  document.addEventListener("click", async () => {
  try {
    await audio.play();
    label.textContent = "Pause";
    button.setAttribute("aria-label", "Jeda musik");
  } catch {
    label.textContent = "Tidak tersedia";
  }
}, { once: true });
  
}

function initShare() {
  $("#shareButton").addEventListener("click", async () => {
    const shareData = {
      title: document.title,
      text: `Undangan pernikahan ${CONFIG.couple.groom} & ${CONFIG.couple.bride}`,
      url: window.location.href
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        $("#shareButton").textContent = "Tautan disalin ✓";
      } else {
        window.prompt("Salin tautan undangan ini:", window.location.href);
      }
    } catch (error) {
      if (error.name !== "AbortError") $("#shareButton").textContent = "Gagal membagikan";
    }
  });
}

function initFloatingHearts() {
  const container = $("#floatingHearts");
  const symbols = ["♥", "♡", "❤"];
  function createHeart() {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${10 + Math.random() * 13}px`;
    heart.style.animationDuration = `${8 + Math.random() * 7}s`;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 16000);
  }
  // Efek dibuat jarang agar tidak mengganggu teks atau performa HP.
  setInterval(createHeart, 1900);
}

window.addEventListener("load", () => {
  initImages();
  initPersonalization();
  initEvents();
  initCountdown();
  initNavigation();
  initReveal();
  initRSVP();
  initMusic();
  initShare();
  initFloatingHearts();
  setTimeout(() => $("#pageLoader").classList.add("hide"), 350);
});
