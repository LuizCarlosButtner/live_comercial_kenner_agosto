

// ==========================================
// Efeito Fullscreen na Sandália (Clique)
// ==========================================
const imagemSandalia = document.getElementById("imagem-sandalia");

if (imagemSandalia) {
    // Indica que é clicável
    imagemSandalia.style.cursor = "pointer";

    imagemSandalia.addEventListener("click", () => {
        // Cria a camada de fundo escura
        const overlay = document.createElement("div");
        overlay.className = "fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center transition-opacity duration-500 opacity-0 cursor-pointer";

        // Cria a imagem ampliada
        const img = document.createElement("img");
        img.src = imagemSandalia.dataset.fullscreenSrc || imagemSandalia.src;
        img.className = "max-w-[90vw] max-h-[90vh] object-contain transition-transform duration-500 scale-50";

        overlay.appendChild(img);
        document.body.appendChild(overlay);

        // Dispara a animação de entrada
        requestAnimationFrame(() => {
            overlay.classList.remove("opacity-0");
            img.classList.remove("scale-50");
            img.classList.add("scale-100");
        });

        // Função para remover da tela suavemente
        const fecharFullscreen = () => {
            overlay.classList.add("opacity-0");
            img.classList.remove("scale-100");
            img.classList.add("scale-50");

            // Aguarda o tempo da transição no CSS (500ms) para remover do DOM
            setTimeout(() => overlay.remove(), 500);
        };

        // Fecha automaticamente após 4 segundos (4000ms)
        const timeoutId = setTimeout(fecharFullscreen, 4000);

        // Permite que o usuário feche clicando na tela antes dos 4 segundos
        overlay.addEventListener("click", () => {
            clearTimeout(timeoutId);
            fecharFullscreen();
        });
    });
}
