const discordFallback = document.querySelector(".discord-fallback");
const browserLink = discordFallback.querySelector("a");
const userAgent = navigator.userAgent;
const isMobile = navigator.userAgentData?.mobile
  || /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)
  || (userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

if (!isMobile) {
  let activeLink;

  for (const link of document.querySelectorAll('a[href^="https://discord.com/channels/"]')) {
    if (link === browserLink) continue;

    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0
        || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activeLink = link;
      browserLink.href = link.href;
      discordFallback.hidden = false;
      window.location.assign(`discord://-${new URL(link.href).pathname}`);
      browserLink.focus({ preventScroll: true });
    });
  }

  discordFallback.querySelector("button").addEventListener("click", () => {
    discordFallback.hidden = true;
    activeLink.focus({ preventScroll: true });
  });
}
