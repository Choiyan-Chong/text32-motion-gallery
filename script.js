"use strict";

(() => {
  const videos = Array.from(document.querySelectorAll(".video-card video"));

  for (const video of videos) {
    const card = video.closest(".video-card");
    const button = card.querySelector(".cover-button");
    const status = card.querySelector(".media-status");

    button.addEventListener("click", () => {
      status.hidden = true;
      if (!video.getAttribute("src") || video.error) {
        // No MP4 URL is attached until this explicit user action.
        video.src = video.dataset.src;
        video.load();
      }
      card.classList.add("is-activated");
      video.removeAttribute("aria-hidden");
      video.tabIndex = 0;
      video.focus({ preventScroll: true });
      const request = video.play();
      if (request) {
        request.catch(() => {
          if (video.error) return;
          status.textContent = "请点击播放器的播放按钮继续。";
          status.hidden = false;
        });
      }
    });

    video.addEventListener("play", () => {
      status.hidden = true;
      for (const other of videos) {
        if (other !== video && !other.paused) other.pause();
      }
    });

    video.addEventListener("error", () => {
      card.classList.remove("is-activated");
      video.setAttribute("aria-hidden", "true");
      video.tabIndex = -1;
      status.textContent = "视频暂时无法加载，点击重试。";
      status.hidden = false;
    });
  }
})();
