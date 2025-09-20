document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const existingFlowers = [];
    const minDistance = 100; // Distancia mínima en píxeles para que no se superpongan

    // Función para crear una flor completa
    function createFlower() {
        let newFlowerPosition = {};
        let isOverlapping = true;
        let attempts = 0;
        const maxAttempts = 50;

        // Bucle para encontrar una posición no superpuesta
        while (isOverlapping && attempts < maxAttempts) {
            newFlowerPosition = {
                left: Math.random() * (window.innerWidth - 80),
                top: Math.random() * (window.innerHeight - 180)
            };
            isOverlapping = existingFlowers.some(flower => {
                const dx = newFlowerPosition.left - flower.left;
                const dy = newFlowerPosition.top - flower.top;
                return Math.sqrt(dx * dx + dy * dy) < minDistance;
            });
            attempts++;
        }

        // Si se encontró una posición válida, crea la flor
        if (!isOverlapping) {
            const flowerContainer = document.createElement('div');
            flowerContainer.classList.add('flower-container');
            
            // Crear el tallo y la cabeza
            const stem = document.createElement('div');
            stem.classList.add('stem');
            const leafLeft = document.createElement('div');
            leafLeft.classList.add('leaf', 'left');
            const leafRight = document.createElement('div');
            leafRight.classList.add('leaf', 'right');
            const flowerHeadGroup = document.createElement('div');
            flowerHeadGroup.classList.add('flower-head-group');
            const flowerCenter = document.createElement('div');
            flowerCenter.classList.add('flower-center');

            flowerContainer.appendChild(stem);
            flowerContainer.appendChild(leafLeft);
            flowerContainer.appendChild(leafRight);
            flowerContainer.appendChild(flowerHeadGroup);
            flowerHeadGroup.appendChild(flowerCenter);

            const numPetals = 12;
            for (let i = 0; i < numPetals; i++) {
                const angle = (360 / numPetals) * i;
                const petal = document.createElement('div');
                petal.classList.add('petal');
                petal.style.transform = `rotate(${angle}deg) translateY(-30px)`;
                flowerHeadGroup.appendChild(petal);
            }

            flowerContainer.style.left = `${newFlowerPosition.left}px`;
            flowerContainer.style.top = `${newFlowerPosition.top}px`;

            const duration = Math.random() * 4 + 4;
            flowerContainer.style.animationDuration = `${duration}s`;
            const delay = Math.random() * 3;
            flowerContainer.style.animationDelay = `${delay}s`;

            body.appendChild(flowerContainer);
            existingFlowers.push(newFlowerPosition);

            // Eliminar la flor y su posición del array cuando desaparece
            setTimeout(() => {
                flowerContainer.remove();
                const index = existingFlowers.findIndex(p => p.left === newFlowerPosition.left && p.top === newFlowerPosition.top);
                if (index > -1) {
                    existingFlowers.splice(index, 1);
                }
            }, duration * 1000);
        }
    }

    // Crear flores cada cierto intervalo
    setInterval(createFlower, 400);
});