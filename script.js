   document.addEventListener('DOMContentLoaded', function () {
      //=====================================================================//
      // JS DA NAVBAR (ESCONDER/MOSTRAR COM SCROLL)
      //=====================================================================//
      const navbar = document.getElementById('navbar');
      const menuToggle = document.getElementById('menuToggle');
      const scrollThreshold = 50; // Distância em pixels para acionar a mudança
   
      window.addEventListener('scroll', function() {
         if (window.scrollY > scrollThreshold) {
            navbar.classList.add('hide');
            menuToggle.classList.add('visible');
         } else {
            navbar.classList.remove('hide');
            menuToggle.classList.remove('visible');
         }
      });

      // Adiciona a funcionalidade de clique ao botão de menu para rolar para o topo
      menuToggle.addEventListener('click', function() {
         window.scrollTo({
            top: 0,
            behavior: 'smooth' // Isso faz a rolagem ser suave
         });
      });

      //=====================================================================//
      // JS DO CARD PIZZA GIRATORIA//
      //=====================================================================//

      // --- 1. CÓDIGO DA PIZZA GIRATÓRIA ---
      const rotating = document.getElementById('rotating');
      const imagem1 = document.getElementById('imagem1');
      const imagem2 = document.getElementById('imagem2');
      const blocos = [
         document.querySelector('.Bloco1'),
         document.querySelector('.Bloco2'),
         document.querySelector('.Bloco3'),
         document.querySelector('.Bloco4'),
         document.querySelector('.Bloco5'),
         document.querySelector('.Bloco6'),
         document.querySelector('.Bloco7'),
         document.querySelector('.Bloco8'),
         document.querySelector('.Bloco9'),
      ];

      if (rotating && imagem1 && imagem2 && blocos.every(b => b)) {
         let angle = 0;
         let cycle = 0;
         let currentBlockIndex = -1;
         let startTime = Date.now();

         function syncAnimation() {
            const computedStyle = window.getComputedStyle(rotating);
            if (!computedStyle) {
               requestAnimationFrame(syncAnimation);
               return;
            }
            const animationDuration = parseFloat(computedStyle.animationDuration) * 1000;

            if (animationDuration === 0) {
               requestAnimationFrame(syncAnimation);
               return;
            }

            const elapsedTime = (Date.now() - startTime) % animationDuration;
            const progress = elapsedTime / animationDuration;
            angle = progress * 720;

            const normalizedAngle = (angle - 20 + 720) % 720;
            let blockToShow = -1;

            if (normalizedAngle >= 640) blockToShow = 0;
            else if (normalizedAngle < 70) blockToShow = 1;
            else if (normalizedAngle < 150) blockToShow = 2;
            else if (normalizedAngle < 240) blockToShow = 3;
            else if (normalizedAngle < 330) blockToShow = 4;
            else if (normalizedAngle < 420) blockToShow = 5;
            else if (normalizedAngle < 510) blockToShow = 6;
            else if (normalizedAngle < 580) blockToShow = 7;
            else if (normalizedAngle < 640) blockToShow = 8;

            if (blockToShow !== -1 && blockToShow !== currentBlockIndex) {
               if (currentBlockIndex !== -1) blocos[currentBlockIndex].classList.remove('ativo');
               blocos[blockToShow].classList.add('ativo');
               currentBlockIndex = blockToShow;
            }

            if (angle >= 180 && angle < 360) {
               imagem1.style.backgroundImage = "url('Imagens/pizza_portuguesa.png')";
            } else if (angle >= 360 && angle < 540) {
               imagem2.style.backgroundImage = "url('Imagens/pizza_quatro.png')";
            } else if (angle >= 540) {
               imagem1.style.backgroundImage = "url('Imagens/pizza_calabresa.png')";
            }

            requestAnimationFrame(syncAnimation);
         }

         function preloadImages(...urls) {
            urls.forEach(url => {
               const img = new Image();
               img.src = url;
            });
         }
         preloadImages(
            'Imagens/pizza_portuguesa.png',
            'Imagens/pizza_quatro.png',
            'Imagens/pizza_calabresa.png',
            'Imagens/pizza_frango.png'
         );

         syncAnimation();
      }
      //=====================================================================//
      // JS DO CARD PROMOS//
      //=====================================================================//
      const sliderContainer = document.querySelector('.CardPromos .slider');

      const images = [
         'Imagens/Promo1.png',  // Imagem hot dog + guaraná
         'Imagens/Promo2.png',
         'Imagens/Promo3.png',
         'Imagens/Promo4.png'
      ];

      let currentIndex = 0;
      let slides = [];
      let isTransitioning = false;
      let autoPlayInterval;
      const autoPlayDelay = 5000; // 5 segundos

      function createSlides() {
         sliderContainer.innerHTML = '';
         slides = [];
         images.forEach((src, index) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = `Promoção ${index + 1}`;
            sliderContainer.appendChild(img);
            slides.push(img);

            img.addEventListener('click', () => {
               if (img.classList.contains('side')) {
                  if (img.classList.contains('left')) prevSlide();
                  if (img.classList.contains('right')) nextSlide();
               }
            });
         });
      }

      function updateSlides() {
         const total = images.length;
         const main = currentIndex;
         const left = (currentIndex - 1 + total) % total;
         const right = (currentIndex + 1) % total;

         slides.forEach(img => {
            img.style.display = 'none';
            img.className = '';
         });

         slides[main].style.display = 'block';
         slides[main].classList.add('main');

         slides[left].style.display = 'block';
         slides[left].classList.add('side', 'left');

         slides[right].style.display = 'block';
         slides[right].classList.add('side', 'right');
      }

      function nextSlide() {
         if (isTransitioning) return;
         isTransitioning = true;
         currentIndex = (currentIndex + 1) % images.length;
         updateSlides();
         setTimeout(() => { isTransitioning = false; }, 500); // Duração da transição CSS
      }
      function prevSlide() {
         if (isTransitioning) return;
         isTransitioning = true;
         currentIndex = (currentIndex - 1 + images.length) % images.length;
         updateSlides();
         setTimeout(() => { isTransitioning = false; }, 500); // Duração da transição CSS
      }

      function startAutoPlay() {
         stopAutoPlay(); // Garante que não haja múltiplos intervalos rodando
         autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
      }

      function stopAutoPlay() {
         clearInterval(autoPlayInterval);
      }

      function resetAutoPlay() {
         stopAutoPlay();
         startAutoPlay();
      }

      createSlides();
      updateSlides();
      startAutoPlay();

      document.querySelector('.left-btn').addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
      document.querySelector('.right-btn').addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
      sliderContainer.addEventListener('mouseenter', stopAutoPlay);
      sliderContainer.addEventListener('mouseleave', startAutoPlay);

      // ==================================================================
      // BLOQUEIO DE ZOOM
      // ==================================================================

      // Bloqueia o zoom com Ctrl + Roda do Mouse
      window.addEventListener('wheel', function (event) {
         if (event.ctrlKey) {
            event.preventDefault();
         }
      }, { passive: false });

      // Bloqueia o zoom com Ctrl + '+' ou Ctrl + '-'
      window.addEventListener('keydown', function (event) {
         // Verifica se a tecla Ctrl está pressionada e se a tecla é '+' ou '-'
         if (event.ctrlKey && (event.key === '+' || event.key === '-' || event.key === '=')) {
            event.preventDefault();
         }
      });
   });