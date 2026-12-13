
export default function loadMenu() {
    const content = document.querySelector("#content");

    document.body.className = "menu-page";

    content.innerHTML = `
        <main class="menu-container">

            <p class="script-text">L'Étoile presents</p>

            <h1>The program</h1>

            <p class="menu-intro">
                Three acts and an intermission. Order across
                the evening, or take the full performance for $85.
            </p>

            <!-- ACT I -->

            <section class="menu-act">

                <div class="act-heading">
                    <h2>ACT I</h2>
                    <span>To begin</span>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Saj bread and olive oil</h3>
                        <span>6</span>
                    </div>
                    <p>Blistered at the table with thyme salt.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Hummus beiruti</h3>
                        <span>9</span>
                    </div>
                    <p>Warm chickpeas, lemon and a lot of olive oil.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Burnt aubergine</h3>
                        <span>11</span>
                    </div>
                    <p>Smoked over coals, with tahini, mint and pomegranate.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Sea bream crudo</h3>
                        <span>18</span>
                    </div>
                    <p>Lime, green chili and fennel.</p>
                </div>

            </section>

            <!-- ACT II -->

            <section class="menu-act">

                <div class="act-heading">
                    <h2>ACT II</h2>
                    <span>The main event</span>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Wild mushroom risotto</h3>
                        <span>22</span>
                    </div>
                    <p>Creamy arborio rice, wild mushrooms and parmesan.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Roasted sea bass</h3>
                        <span>26</span>
                    </div>
                    <p>Fresh herbs, lemon butter and seasonal vegetables.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Slow cooked lamb</h3>
                        <span>28</span>
                    </div>
                    <p>Slow roasted lamb with rosemary and red wine jus.</p>
                </div>

            </section>

            <!-- INTERMISSION -->

            <section class="menu-intermission">
                <p class="script-text">A moment between acts</p>
                <h2>Intermission</h2>
                <p>Take a breath. Enjoy another glass. The evening is yours.</p>
            </section>

            <!-- ACT III -->

            <section class="menu-act">

                <div class="act-heading">
                    <h2>ACT III</h2>
                    <span>Something sweet</span>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Classic crème brûlée</h3>
                        <span>10</span>
                    </div>
                    <p>Vanilla custard beneath a crisp caramel layer.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Chocolate fondant</h3>
                        <span>12</span>
                    </div>
                    <p>Warm dark chocolate with a soft centre.</p>
                </div>

                <div class="menu-item">
                    <div class="item-heading">
                        <h3>Seasonal fruit tart</h3>
                        <span>9</span>
                    </div>
                    <p>Fresh seasonal fruit with delicate pastry cream.</p>
                </div>

            </section>

        </main>
    `;
}
