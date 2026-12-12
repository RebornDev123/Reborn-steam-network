
async function loadGames() {
  const gamesContainer = document.getElementById("games");
  const catalogContainer = document.getElementById("catalog");

  try {
    const response = await fetch("/api/catalog");

    if (!response.ok) {
      throw new Error("Ошибка загрузки каталога");
    }

    const games = await response.json();

    gamesContainer.innerHTML = "";
    catalogContainer.innerHTML = "";

    if (!games.length) {
      gamesContainer.textContent = "Пока игр нет.";
      return;
    }

    games.forEach((game) => {
      const card = document.createElement("article");
      card.className = "game-card";

      const category = document.createElement("p");
      category.className = "game-category";
      category.textContent = game.category || "Games";

      const title = document.createElement("h3");
      title.textContent = game.name;

      const description = document.createElement("p");
      description.textContent = game.description || "Описание скоро появится.";

      card.append(category, title, description);

      if (game.category === "Reborn Originals") {
        gamesContainer.appendChild(card);
      }

      catalogContainer.appendChild(card.cloneNode(true));
    });
  } catch (error) {
    gamesContainer.textContent = "Не удалось загрузить игры.";
    catalogContainer.textContent = "Каталог временно недоступен.";
    console.error(error);
  }
}

loadGames();
