// Content is loaded from JSON files so an editor can change it in Pages CMS.
// All text is inserted as text (not executable HTML) for safer display.
async function loadJson(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
  return response.json();
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && typeof value === "string") element.textContent = value;
}

function showLoadError(container, message) {
  if (!container) return;
  container.textContent = message;
  container.classList.add("empty-state");
}

async function loadHome() {
  const title = document.getElementById("home-title");
  if (!title) return;
  try {
    const data = await loadJson("content/home.json");
    setText("home-title", data.title);
    setText("home-welcome", data.welcome);
    const image = document.getElementById("home-image");
    if (image && data.heroImage) {
      image.src = data.heroImage;
      image.alt = data.heroAlt || "Community photograph";
    }
    setText("footer-text", data.footer || "© Our Community");
  } catch (error) {
    console.error(error);
  }
}

async function loadAbout() {
  const body = document.getElementById("about-body");
  if (!body) return;
  try {
    const data = await loadJson("content/about.json");
    setText("about-title", data.title);
    body.textContent = data.body || "";
    setText("footer-text", data.footer || "© Our Community");
  } catch (error) {
    showLoadError(body, "The About page content could not be loaded.");
    console.error(error);
  }
}

async function loadAnnouncements() {
  const list = document.getElementById("announcement-list");
  if (!list) return;
  try {
    const announcements = await loadJson("content/announcements.json");
    list.replaceChildren();
    const visible = (Array.isArray(announcements) ? announcements : [])
      .filter(item => item && item.published !== false)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    if (visible.length === 0) {
      showLoadError(list, "There are no announcements at this time.");
      return;
    }

    for (const item of visible) {
      const article = document.createElement("article");
      article.className = "announcement";

      const heading = document.createElement("h2");
      heading.textContent = item.title || "Announcement";
      article.appendChild(heading);

      if (item.date) {
        const date = document.createElement("time");
        date.dateTime = item.date;
        const parsed = new Date(`${item.date}T12:00:00`);
        date.textContent = Number.isNaN(parsed.getTime())
          ? item.date
          : parsed.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
        article.appendChild(date);
      }

      const message = document.createElement("p");
      message.textContent = item.message || "";
      article.appendChild(message);
      list.appendChild(article);
    }
  } catch (error) {
    showLoadError(list, "Announcements could not be loaded.");
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadHome();
  loadAbout();
  loadAnnouncements();
});
