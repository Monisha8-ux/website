fetch("projects.json")
  .then(response => response.json())
  .then(projects => {
    const grid = document.getElementById("projectsGrid");

    projects.forEach(project => {
      const card = document.createElement("article");
      card.className = "project-card";

      card.innerHTML = `
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}">
        </div>

        <h3>${project.title}</h3>
        <p>${project.description}</p>

        <div class="project-links">
          <a href="${project.live}" target="_blank" class="btn-link">
            Live Demo →
          </a>

          ${
            project.github && project.github.trim() !== ""
              ? `<a href="${project.github}" target="_blank" class="btn-link secondary">
                   GitHub
                 </a>`
              : ""
          }
        </div>
      `;

      grid.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Error loading projects:", error);
  });
