
const stars = document.getElementById('stars');
const bouquet = document.getElementById('bouquet');
const bloomButton = document.getElementById('bloomButton');

// Crear estrellas brillantes.
for (let i = 0; i < 90; i++) {
    const star = document.createElement('div');

    star.className = 'star';

    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';

    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (2 + Math.random() * 4) + 's';

    stars.appendChild(star);
}

// Animación de florecimiento.
function bloom() {
    bouquet.animate(
        [
            {
                transform: 'scale(0.75)',
                opacity: 0.5
            },
            {
                transform: 'scale(1.08)',
                opacity: 1
            },
            {
                transform: 'scale(1)',
                opacity: 1
            }
        ],
        {
            duration: 1800,
            easing: 'ease-out'
        }
    );

    // Animar individualmente las flores.
    document.querySelectorAll('.flower, .lily').forEach((flower, index) => {
        flower.animate(
            [
                {
                    filter: 'brightness(0.5)',
                    translate: '0 30px'
                },
                {
                    filter: 'brightness(1.3)',
                    translate: '0 -8px'
                },
                {
                    filter: 'brightness(1)',
                    translate: '0 0'
                }
            ],
            {
                duration: 1800,
                delay: index * 100,
                easing: 'ease-out'
            }
        );
    });
}

bloomButton.addEventListener('click', bloom);

// Florecer al entrar.
window.addEventListener('load', () => {
    setTimeout(bloom, 500);
});
