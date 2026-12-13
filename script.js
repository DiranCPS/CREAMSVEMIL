const currentYear = document.getElementById("current-year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const themeToggle = document.querySelector("[data-theme-toggle]");
if (themeToggle) {
  const themeStorageKey = "creamsvemil-theme";
  let savedTheme = "light";

  try {
    savedTheme = window.localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
  }

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "밝은 테마로 전환" : "어두운 테마로 전환");

    const label = themeToggle.querySelector("[data-theme-label]");
    const icon = themeToggle.querySelector("[data-theme-icon]");
    if (label) {
      label.textContent = isDark ? "라이트 모드" : "다크 모드";
    }
    if (icon) {
      icon.textContent = isDark ? "☀" : "☾";
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = isDark ? "#11131d" : "#f7f8fc";
    }
  };

  applyTheme(savedTheme);
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  });
}
