fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    const status = document.querySelector("#status");

    if (
      !Array.isArray(events) ||
      !events.every(
        (event) =>
          event &&
          typeof event.name === "string" &&
          typeof event.starred === "string",
      )
    ) {
      throw new TypeError("Starred repository data has an invalid format");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent = events.length
      ? `Loaded ${events.length} starred repositories.`
      : "No starred repositories found.";
  })
  .catch((error) => {
    console.error("Could not load starred repositories:", error);
    document.querySelector("#status").textContent =
      "Unable to load starred repositories. Please try again later.";
  });
