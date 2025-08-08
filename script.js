document.addEventListener('DOMContentLoaded', function () {
  
  // Aktualizacja roku w stopce
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobilna nawigacja
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('is-open');
    });
  }

  // Dodanie cienia do nagłówka podczas przewijania
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('is-sticky');
      } else {
        header.classList.remove('is-sticky');
      }
    });
  }

  // NOWA LOGIKA - SLIDER METAMORFOZ
  const track = document.querySelector('.slider-track');
  if (track) {
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.slider-btn.next');
    const prevButton = document.querySelector('.slider-btn.prev');
    let currentIndex = 0;

    const updateSlidePosition = () => {
        track.style.transform = 'translateX(' + (-currentIndex * 100) + '%)';
    };

    nextButton.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex >= slides.length) {
            currentIndex = 0; // Wróć do początku
        }
        updateSlidePosition();
    });

    prevButton.addEventListener('click', () => {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = slides.length - 1; // Idź na koniec
        }
        updateSlidePosition();
    });

    // Inicjalizacja pozycji
    updateSlidePosition();
  }

});