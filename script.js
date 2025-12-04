document.addEventListener('DOMContentLoaded', () => {
    const activateButton = document.getElementById('activate-button');
    const confettiContainer = document.getElementById('confetti-container');
    const flames = document.querySelectorAll('.flame');
    const birthdaySong = document.getElementById('birthday-song'); 

    let hasInteracted = false; // Bandera para controlar la interacción inicial

    // Función para obtener un color aleatorio para el confeti
    function getRandomColor() {
        const colors = ['#ff69b4', '#00bcd4', '#ffd700', '#ff4500', '#7fff00'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Función para generar confeti
    function generateConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            const startX = Math.random() * window.innerWidth;
            confetti.style.left = `${startX}px`;
            confetti.style.top = `-20px`; 
            confetti.style.backgroundColor = getRandomColor();

            const size = Math.random() * 8 + 4; 
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            
            if (Math.random() > 0.5) {
                 confetti.style.borderRadius = '0'; 
                 confetti.style.transform = `rotate(${Math.random() * 90}deg)`;
            }

            confetti.style.animationDelay = `${Math.random() * 1.5}s`;
            
            confettiContainer.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 2500); 
        }
    }
    
    // --- LÓGICA DE REPRODUCCIÓN AL PRIMER CLIC (Solución al bloqueo de navegadores) ---
    
    const handleInitialInteraction = () => {
        if (!hasInteracted && birthdaySong) {
            birthdaySong.loop = true;
            // Quitamos el muted para que el usuario escuche el audio al interactuar
            birthdaySong.muted = false; 
            
            birthdaySong.play().catch(error => {
                console.error("Error al intentar reproducir la canción:", error);
                // Si la reproducción falla, es un indicio de que se necesita interacción explícita.
            });
            
            hasInteracted = true;
            document.removeEventListener('click', handleInitialInteraction);
            document.removeEventListener('touchstart', handleInitialInteraction);
        }
    };
    
    // Escucha el primer clic o toque en cualquier parte de la ventana
    document.addEventListener('click', handleInitialInteraction);
    document.addEventListener('touchstart', handleInitialInteraction); 


    // --- EVENTO PRINCIPAL: SOPLAR VELAS ---
    activateButton.addEventListener('click', () => {
        // Asegura que solo se ejecute una vez
        if (activateButton.disabled) {
            return; 
        }
        
        // 1. APAGA LAS LLAMAS
        flames.forEach(flame => {
            flame.classList.remove('active');
        });

        // 2. DETIENE LA CANCIÓN
        if (birthdaySong) {
            birthdaySong.pause();
            birthdaySong.currentTime = 0; // Opcional: rebobina
        }
        
        // 3. Lanza el confeti
        setTimeout(() => {
            generateConfetti();
        }, 500); 

        // 4. Cambia el mensaje y desactiva el botón
        activateButton.textContent = "¡Deseo Cumplido! 🥳";
        activateButton.disabled = true;

        const message = document.querySelector('.message-container p');
        message.textContent = "¡Feliz cumpleaños!\nPerdón por saludar un poco tarde, pero de corazón espero que hayas tenido un día muy bonito y lleno de cosas buenas. 🎉💛 !";
    });
});