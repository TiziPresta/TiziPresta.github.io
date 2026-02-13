// script.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos de la interfaz
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const response = document.getElementById('response');
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    const actionBtn = document.getElementById("action-button");
    const countdownEl = document.getElementById("countdown");

    // 2. Crear corazones flotantes
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }
    setInterval(createHeart, 500);

    // 3. Botón No (juguetón)
    if (noBtn) {
        noBtn.addEventListener('mouseover', () => {
            const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
            const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
            noBtn.style.position = 'absolute';
            noBtn.style.left = x + 'px';
            noBtn.style.top = y + 'px';
        });

        noBtn.addEventListener('click', () => {
            response.textContent = 'pensalo bien cuchi cuchii';
            response.classList.remove('hidden');
            setTimeout(() => response.classList.add('hidden'), 2000);
        });
    }

    // 4. Lógica de la Cuenta Regresiva
    // Definimos la fecha objetivo: Año, Mes (0-11), Día, Hora, Min, Seg
    // Nota: Febrero es el mes 1 en JavaScript
    const targetDate = new Date(2026, 1, 13, 23, 0, 0).getTime();

    const countdownTimer = setInterval(function() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        // Si los elementos existen, actualizamos el texto
        if (hoursEl && minutesEl && secondsEl) {
            const hours = Math.floor((distance / (1000 * 60 * 60)));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            hoursEl.innerText = hours.toString().padStart(2, '0');
            minutesEl.innerText = minutes.toString().padStart(2, '0');
            secondsEl.innerText = seconds.toString().padStart(2, '0');
        }

        // Al terminar
        if (distance < 0) {
            clearInterval(countdownTimer);
            if (countdownEl) countdownEl.style.display = "none";
            
            if (actionBtn) {
                actionBtn.classList.add("show-btn");
                actionBtn.style.animation = "bounce 1s infinite"; 
            }
        }
    }, 1000);
});