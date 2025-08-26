/* =========================== [ Lista de imagens do carrossel ] ============================ */
const bannerImages = [
    'Img/banner/1.png',
    'Img/banner/2.png',
    'Img/banner/3.png',
    'Img/banner/4.png',
    'Img/banner/5.png'
];


/* =========================== [ Variáveis de controle do carrossel ] ============================ */
let currentIndex = 0;
const bannerDiv = document.getElementById('banner-principal');


/* =========================== [ Função para criar elemento <img> do banner ] ============================ */
function createBannerImg(src, animate = false) {

    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Banner Principal';
    img.className = 'banner-img';
    if (animate) img.classList.add('slide-in');
    return img;

}


/* =========================== [ Função para criar navegação (botões prev/next) ] ============================ */
function createNav() {

    const nav = document.createElement('div');
    nav.className = 'banner-nav';

    // Botão direita (próximo)
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '›';
    nextBtn.className = 'banner-btn next';
    nextBtn.onclick = function() {
        showBanner((currentIndex + 1) % bannerImages.length, true);
        resetInterval();
    };

    // Botão esquerda (anterior)
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '‹';
    prevBtn.className = 'banner-btn prev';
    prevBtn.onclick = function() {
        showBanner((currentIndex - 1 + bannerImages.length) % bannerImages.length, true);
        resetInterval();
    };

    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);

    return nav;

}


/* =========================== [ Função principal para exibir o banner atual ] ============================ */
function showBanner(index, animate = false) {

    currentIndex = index;
    bannerDiv.innerHTML = '';
    const img = createBannerImg(bannerImages[index], animate);
    bannerDiv.appendChild(img);
    bannerDiv.appendChild(createNav());

    // Criação das bolinhas 'dots' de navegação
    const dots = document.createElement('div');
    dots.className = 'banner-dots';
    bannerImages.forEach((_, i) => {

        const dot = document.createElement('span');
        dot.className = 'banner-dot' + (i === currentIndex ? ' active' : '');
        dot.onclick = function() {
            showBanner(i, true);
            resetInterval();
        };
        dots.appendChild(dot);

    });
    bannerDiv.appendChild(dots);

    // Remover animação após tempo definido
    setTimeout(() => {
        if (img.classList.contains('slide-in')) {
            img.classList.remove('slide-in');
        }
    }, 1200);

}


/* =========================== [ Função para avançar automaticamente o banner ] ============================ */
function nextBanner() {
    showBanner((currentIndex + 1) % bannerImages.length, true);
}


/* =========================== [ Controle do intervalo automático do carrossel ] ============================ */
let intervalId;
function resetInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(nextBanner, 4000);
}


/* =========================== [ Inicialização do carrossel ao carregar a página ] ============================ */
window.addEventListener('DOMContentLoaded', function() {
    showBanner(currentIndex);
    intervalId = setInterval(nextBanner, 4000);
});
