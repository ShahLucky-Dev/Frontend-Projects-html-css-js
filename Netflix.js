const searchInput = document.getElementById("movieSearchInput");
const searchBtn = document.getElementById("movieSearchBtn");
const apiResults = document.getElementById("apiResults");
const searchStatus = document.getElementById("searchStatus");

const modal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalDesc = document.getElementById("modalDesc");

// Helper to open movie preview modal
function openPreview(title, meta, desc, posterUrl) {
  modalTitle.innerText = title;
  modalMeta.innerText = meta;
  modalDesc.innerText = desc || "No description available.";
  modalPoster.src = posterUrl;
  modal.classList.add("show");
}

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

// Fetch movies/shows from free public TVMaze API (no API key needed)
async function searchShows(query) {
  if (!query.trim()) return;

  searchStatus.innerText = `Searching for "${query}"...`;
  apiResults.innerHTML = "";

  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`,
    );
    const data = await response.json();

    if (data.length === 0) {
      searchStatus.innerText = `No results found for "${query}". Try another title.`;
      return;
    }

    searchStatus.innerText = `Showing top results for "${query}"`;

    data.slice(0, 10).forEach((item) => {
      const show = item.show;
      const poster = show.image
        ? show.image.medium
        : "https://via.placeholder.com/210x295/141414/e50914?text=No+Poster";
      const rating = show.rating?.average
        ? `★ ${show.rating.average}/10`
        : "★ New";
      const genres = show.genres.length ? show.genres.join(" • ") : "Drama";
      const cleanSummary = show.summary
        ? show.summary.replace(/<[^>]*>?/gm, "")
        : "Stream this title exclusively on Netflix.";

      const card = document.createElement("div");
      card.classList.add("api-card");
      card.innerHTML = `
        <img src="${poster}" alt="${show.name}" />
        <div class="api-card-body">
          <h4>${show.name}</h4>
          <span>${rating}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        openPreview(show.name, `${rating} • ${genres}`, cleanSummary, poster);
      });

      apiResults.appendChild(card);
    });
  } catch (error) {
    searchStatus.innerText =
      "Network error while fetching movies. Please try again.";
  }
}

// Search button & Enter key listeners
searchBtn.addEventListener("click", () => searchShows(searchInput.value));
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchShows(searchInput.value);
});

// Load popular titles automatically on page open
searchShows("Stranger Things");

// Click handler for your local Trending Now posters (.b1 - .b8)
document.querySelectorAll(".movie-card").forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.getAttribute("data-title");
    const genre = card.getAttribute("data-genre");
    const desc = card.getAttribute("data-desc");
    const bgStyle = getComputedStyle(card).backgroundImage;
    const posterUrl = bgStyle.slice(5, -2); // Extracts local image filename

    openPreview(title, `Trending • ${genre}`, desc, posterUrl);
  });
});

// FAQ Accordion toggle
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("open");
  });
});

// Get Started button validation
document.getElementById("getStartedBtn").addEventListener("click", () => {
  const email = document.getElementById("emailInput").value.trim();
  if (!email || !email.includes("@")) {
    alert("Please enter a valid email address to get started!");
  } else {
    alert(`Welcome to Netflix! Membership setup started for ${email}`);
  }
});
