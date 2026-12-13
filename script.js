const DISCORD_INVITE_URL = "";

const inviteUrlIsValid = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "discord.gg" || url.hostname === "discord.com");
  } catch {
    return false;
  }
};

const inviteUrl = DISCORD_INVITE_URL.trim();
document.querySelectorAll(".invite-link").forEach((link) => {
  if (inviteUrlIsValid(inviteUrl)) {
    link.href = inviteUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.addEventListener("click", (event) => {
      if (!inviteUrlIsValid(inviteUrl)) event.preventDefault();
    });
    link.innerHTML = `${link.classList.contains("button-small") ? "서버 참여하기" : "디스코드 서버 참여하기"} <span aria-hidden="true">↗</span>`;
    return;
  }

  link.addEventListener("click", (event) => event.preventDefault());
});

document.getElementById("current-year").textContent = new Date().getFullYear();
