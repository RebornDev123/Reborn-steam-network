
const form = document.getElementById("game-form");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const adminKey = document.getElementById("admin-key").value;

  const game = {
    name: document.getElementById("game-name").value.trim(),
    description: document.getElementById("game-description").value.trim(),
    category: document.getElementById("game-category").value,
    image_url: document.getElementById("game-image").value.trim(),
    download_url: document.getElementById("game-download").value.trim()
  };

  if (!game.name) {
    statusText.textContent = "Введите название игры.";
    return;
  }

  statusText.textContent = "Добавляем игру...";

  try {
    const response = await fetch("/api/admin-games", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${adminKey}`
      },
      body: JSON.stringify(game)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Не удалось добавить игру.");
    }

    statusText.textContent = "Игра успешно добавлена!";
    form.reset();
  } catch (error) {
    statusText.textContent = error.message;
  }
});
