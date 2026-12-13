
export default function loadHome() {
    const content = document.querySelector("#content");

    document.body.className = "home-page";

    content.innerHTML = `
        <section class="hero">

            <p class="script-text">
                A dining room in three acts
            </p>

            <h1>L'Étoile</h1>

            <p class="tagline">
                Come for dinner, stay for the whole performance.
            </p>

            <button class="menu-link" id="check-menu">
                Check our menu
            </button>

        </section>
    `;
}
