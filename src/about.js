
export default function loadAbout() {
    const content = document.querySelector("#content");

    document.body.className = "about-page";

    content.innerHTML = `
        <main class="about-container">

            <p class="script-text">A little about us</p>

            <h1>Our story</h1>

            <p>
                At L'Étoile, dinner is more than just a meal.
                It is an experience, a celebration of food,
                people and beautiful moments.
            </p>

            <p>
                Inspired by Mediterranean flavours and the
                warmth of sharing a table, we bring fresh
                ingredients and thoughtful cooking together.
            </p>

            <p>
                Every dish has a story, every ingredient has
                a purpose, and every evening is an opportunity
                to create something memorable.
            </p>

            <h2>Good food. Good company. Good evenings.</h2>

            <div class="contact-details">

                    <div class="contact-item">
                        <span>Email : </span>
                        <a href="mailto:armanaris@gmail.com">
                            armanaris@gmail.com
                        </a>
                    </div>

                    <div class="contact-item">
                        <span>Address : </span>
                        
                            13 Rue de l'Ancienne Comédie,
                            75006 Paris, France
                        </a>
                    </div>

                </div>

        </main>

        
    `;
}
