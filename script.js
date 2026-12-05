fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then((entries) => {
    const list = document.querySelector("#entries");
    const status = document.querySelector("#status");

    if (
      !Array.isArray(entries) ||
      !entries.every((entry) => typeof entry === "string")
    ) {
      throw new TypeError("Log entry data has an invalid format");
    }

    entries.forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = entry;
      list.appendChild(item);
    });

    status.textContent = entries.length
      ? `Loaded ${entries.length} entries.`
      : "No entries found.";
  })
  .catch((error) => {
    console.error("Could not load log entries:", error);
    document.querySelector("#status").textContent =
      "Unable to load entries. Please try again later.";
  });
