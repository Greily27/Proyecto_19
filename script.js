document.addEventListener("DOMContentLoaded", () => {
  const subredditInput = document.getElementById("subredditInput");
  const addSubredditBtn = document.getElementById("addSubredditBtn");
  const subredditContainer = document.getElementById("subredditContainer");
  const statusDiv = document.getElementById("status");

  // Lista de carriles de subreddit
  let subreddits = [];

  // ================================
  // Mostrar estado
  // ================================
  function showStatus(message, statusClass) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${statusClass}`;
  }

  // ================================
  // Añadir subreddit
  // ================================
  async function addSubreddit() {
    const subredditName = subredditInput.value.trim();

    if (!subredditName) return;

    showStatus("Cargando datos...", "loading");

    try {
      const response = await fetch(
        `https://www.reddit.com/r/${subredditName}.json`
      );
      const data = await response.json();

      if (!data.data) {
        throw new Error("Subreddit no encontrado");
      }

      // Crear carril de subreddit
      const subredditData = {
        name: subredditName,
        posts: data.data.children.slice(0, 5),
      };

      subreddits.push(subredditData);
      renderSubreddits();
      subredditInput.value = "";
    } catch (error) {
      showStatus("Error al obtener subreddit", "error");
    }
  }

  // ================================
  // Renderizar carriles de subreddit
  // ================================
  function renderSubreddits() {
    subredditContainer.innerHTML = "";

    subreddits.forEach((subreddit, index) => {
      const subredditElement = document.createElement("div");
      subredditElement.classList.add("subreddit");

      const title = document.createElement("h3");
      title.textContent = `/r/${subreddit.name}`;
      subredditElement.appendChild(title);

      subreddit.posts.forEach((post) => {
        const postElement = document.createElement("p");
        postElement.textContent = `${post.data.title} (by ${post.data.author})`;
        subredditElement.appendChild(postElement);
      });

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Eliminar";
      removeBtn.classList.add("remove-btn");
      removeBtn.addEventListener("click", () => removeSubreddit(index));
      subredditElement.appendChild(removeBtn);

      subredditContainer.appendChild(subredditElement);
    });
  }

  // ================================
  // Eliminar carril de subreddit
  // ================================
  function removeSubreddit(index) {
    subreddits.splice(index, 1);
    renderSubreddits();
  }

  // ================================
  // Eventos
  // ================================
  addSubredditBtn.addEventListener("click", addSubreddit);

  subredditInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addSubreddit();
    }
  });
});
