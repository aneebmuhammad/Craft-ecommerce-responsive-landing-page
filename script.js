/**
 * @copyright 2025 codewithsadee
 * @license Apache-2.0
 */

'use strict';

// add event on multiple elements
const addEventOnElem = function (elements, eventType, callback) {
  for (let i = 0; i < elements.length; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

const $header = document.querySelector('[data-header]');
const $navbar = document.querySelector('[data-navbar]');
const $navToggler = document.querySelectorAll('[data-nav-toggler]');
const $overlay = document.querySelector('[data-overlay]');
const $dropdownToggler = document.querySelector('[data-dropdown-toggler]');
const $dropdown = document.querySelector('[data-dropdown]');
const $cartToggler = document.querySelector('[data-cart-toggler]');
const $cartModal = document.querySelector('[data-cart-modal]');

const toggleNavbar = function () {
  $navbar.classList.toggle('active');
  $overlay.classList.toggle('active');
  document.body.classList.toggle('active');
}

addEventOnElem($navToggler, 'click', toggleNavbar);

// element toggle function
const toggleElem = function (elem) {
  elem.classList.toggle('active');
}

// toggle dropdown
if ($dropdownToggler && $dropdown) {
  $dropdownToggler.addEventListener('click', function () {
    toggleElem($dropdown);
  });
}

// toggle cart - FIXED
if ($cartToggler && $cartModal) {
  $cartToggler.addEventListener('click', function (event) {
    event.stopPropagation();
    toggleElem($cartModal);
  });
  
  // Close cart when clicking outside
  document.addEventListener('click', function (event) {
    if ($cartModal.classList.contains('active') && 
        !$cartModal.contains(event.target) && 
        !$cartToggler.contains(event.target)) {
      $cartModal.classList.remove('active');
    }
  });
}

// header active when windows scrollY 50px
const activeHeader = function () {
  if (window.scrollY > 50) {
    $header.classList.add('active');
  } else {
    $header.classList.remove('active');
  }
}

window.addEventListener('scroll', activeHeader);

// Custom slider
const $sliderContainers = document.querySelectorAll('[data-slider-container]');

function sliderInitial($sliderContainer) {
  const $slider = $sliderContainer.querySelector('[data-slider]');
  const $prevBtn = $sliderContainer.querySelector('[data-prev-btn]');
  const $nextBtn = $sliderContainer.querySelector('[data-next-btn]');
  
  if (!$slider || !$prevBtn || !$nextBtn) return;

  function nextSlide() {
    $slider.appendChild($slider.firstElementChild);
  }
  $nextBtn.addEventListener('click', nextSlide);

  function prevSlide() {
    $slider.prepend($slider.lastElementChild);
  }
  $prevBtn.addEventListener('click', prevSlide);

  let autoSlideIntervalId;

  function autoSlide() {
    autoSlideIntervalId = setInterval(function () {
      nextSlide();
    }, 2000);
  }

  autoSlide();

  function deleteAutoSliding() {
    clearInterval(autoSlideIntervalId);
  }

  $slider.addEventListener('mouseover', deleteAutoSliding);
  $prevBtn.addEventListener('mouseover', deleteAutoSliding);
  $nextBtn.addEventListener('mouseover', deleteAutoSliding);

  $slider.addEventListener('mouseout', autoSlide);
  $prevBtn.addEventListener('mouseout', autoSlide);
  $nextBtn.addEventListener('mouseout', autoSlide);
}

for (let i = 0; i < $sliderContainers.length; i++) {
  sliderInitial($sliderContainers[i]);
}

// Remove cart items (optional feature)
const removeCartButtons = document.querySelectorAll('.remove-cart-item');
removeCartButtons.forEach(btn => {
  btn.addEventListener('click', function(e) {
    const cartItem = this.closest('li');
    if (cartItem) {
      cartItem.remove();
      // Update the cart count badge
      const remainingItems = document.querySelectorAll('#cartModal li').length;
      const cartBadge = document.querySelector('.cart-toggler');
      if (cartBadge && remainingItems === 0) {
        cartBadge.style.setProperty('--tw-content', "'0'");
      }
    }
  });
});