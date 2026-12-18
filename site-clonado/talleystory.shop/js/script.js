const imageList = [
    "canetinhas/01.png",
    "canetinhas/02.jpg",
    "canetinhas/03.jpg",
    "canetinhas/04.jpg",
    "canetinhas/05.jpg",
    "canetinhas/06.jpg",
    "canetinhas/07.jpg",
    "canetinhas/08.jpg"
];

let currentImage = 0;

// Aguardar DOM carregar para garantir que elementos existam
window.addEventListener('DOMContentLoaded', () => {
    const mainImage = document.getElementById("main-product-image");
    const imageCounter = document.getElementById("image-counter");
    const imageDots = document.getElementById("image-dots");
    const thumbnailsContainer = document.getElementById("image-thumbnails");

    function updateMainImage(index) {
        if (!imageList[index]) return;
        currentImage = index;
        mainImage.src = imageList[index];
        imageCounter.textContent = `${index + 1}/${imageList.length}`;

        document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });

        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // Função GLOBAL para setas funcionarem no HTML
    window.changeImage = function(delta) {
        currentImage = (currentImage + delta + imageList.length) % imageList.length;
        updateMainImage(currentImage);
    };

    // Gerar thumbnails
    thumbnailsContainer.innerHTML = '';
    imageList.forEach((src, index) => {
        const thumb = document.createElement('div');
        thumb.classList.add('thumbnail');
        if (index === 0) thumb.classList.add('active');

        const img = document.createElement('img');
        img.src = src;
        img.alt = `Imagem ${index + 1}`;
        img.onclick = () => updateMainImage(index);

        thumb.appendChild(img);
        thumbnailsContainer.appendChild(thumb);
    });

    // Gerar os pontos
    imageDots.innerHTML = '';
    imageList.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.onclick = () => updateMainImage(index);
        imageDots.appendChild(dot);
    });

    // Iniciar com a imagem 0
    updateMainImage(0);

    // Timer de oferta
    const tempo = 60 * 5; // 5 minutos
    const display = document.querySelector('.countdown');
    if (display) {
        let timer = tempo;
        setInterval(() => {
            let min = String(Math.floor(timer / 60)).padStart(2, '0');
            let sec = String(timer % 60).padStart(2, '0');
            display.textContent = `Termina em 00:${min}:${sec}`;
            timer = Math.max(0, timer - 1);
        }, 1000);
    }
});

// BOTÃO "Ver Avaliações" com popup verde
document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("btn-avaliacoes");
    const secao = document.getElementById("avaliacoes");

    if (botao && secao) {
        botao.addEventListener("click", () => {
            secao.scrollIntoView({ behavior: "smooth", block: "start" });

            const popup = document.createElement("div");
            popup.textContent = "Mostrando avaliações dos clientes!";
            popup.style.position = "fixed";
            popup.style.top = "80px";
            popup.style.left = "50%";
            popup.style.transform = "translateX(-50%)";
            popup.style.background = "#28a745";
            popup.style.color = "#fff";
            popup.style.padding = "12px 24px";
            popup.style.borderRadius = "20px";
            popup.style.zIndex = "9999";
            popup.style.fontSize = "14px";
            popup.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
            document.body.appendChild(popup);

            setTimeout(() => {
                popup.remove();
            }, 3000);
        });
    }
});

// 👁️‍🗨️ Função para scroll + popup verde ao clicar em "Ver Avaliações"
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-avaliacoes");
  const reviews = document.getElementById("avaliacoes");
  if (!btn || !reviews) return;

  btn.addEventListener("click", () => {
    reviews.scrollIntoView({ behavior: "smooth", block: "start" });

    const popup = document.createElement("div");
    popup.textContent = "Mostrando avaliações dos clientes!";
    Object.assign(popup.style, {
      position: "fixed", top: "80px", left: "50%",
      transform: "translateX(-50%)",
      background: "#28a745", color: "#fff",
      padding: "12px 24px", borderRadius: "20px",
      zIndex: "9999", fontSize: "14px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    });
    document.body.appendChild(popup);

    setTimeout(() => popup.remove(), 3000);
  });
});
