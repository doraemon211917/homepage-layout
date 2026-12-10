// script.js - small interactions only. All layout is done in CSS.

// 1. Clicking a navigation icon makes it the "active" (blue) one.
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(function (item) {
  item.addEventListener('click', function (event) {
    event.preventDefault();                       // stop the "#" link from jumping
    navItems.forEach(function (i) { i.classList.remove('active'); });
    item.classList.add('active');
  });
});

// 2. Like buttons: toggle blue color and add or remove 1 from the count.
document.querySelectorAll('.post').forEach(function (post) {
  const button = post.querySelector('.like-btn');
  const count = post.querySelector('.like-count');
  const base = Number(count.dataset.base);        // original number from the HTML

  button.addEventListener('click', function () {
    const liked = button.classList.toggle('liked');
    const icon = button.querySelector('i');
    icon.className = liked ? 'fa-solid fa-thumbs-up' : 'fa-regular fa-thumbs-up';
    count.textContent = liked ? base + 1 : base;
  });
});

// 3. "See More" shows or hides the extra left sidebar items.
const seeMoreBtn = document.getElementById('seeMoreBtn');
const seeMoreText = document.getElementById('seeMoreText');
const extraItems = document.querySelectorAll('.extra-item');
let expanded = false;

seeMoreBtn.addEventListener('click', function () {
  expanded = !expanded;
  extraItems.forEach(function (li) { li.hidden = !expanded; });
  seeMoreText.textContent = expanded ? 'See Less' : 'See More';
  seeMoreBtn.querySelector('i').className = expanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
});
