   
//  function toggleMenu(event) {
//     event.stopPropagation(); // stop click from bubbling
//     const menu = document.getElementById('menu');
//     menu.hidden = !menu.hidden;
//   }

//   // Optional: click outside closes the menu
//   document.addEventListener('click', () => {
//     const menu = document.getElementById('menu');
//     if (!menu.hidden) menu.hidden = true;
//   });

//   // Prevent menu from closing when clicking inside
//   document.getElementById('menu').addEventListener('click', e => e.stopPropagation());

function toggleMenu(event) {
  event.stopPropagation(); // stop click from bubbling
  const submenu = event.currentTarget.nextElementSibling; // submenu is next <ul>
  submenu.hidden = !submenu.hidden;
}

// Optional: click outside closes all submenus
document.addEventListener('click', () => {
  document.querySelectorAll('nav ul li ul, aside ul li ul').forEach(menu => menu.hidden = true);
});

// Prevent menu from closing when clicking inside
document.querySelectorAll('nav ul li ul, aside ul li ul').forEach(menu => {
  menu.addEventListener('click', e => e.stopPropagation());
});

      AOS.init({
    duration: 700,
    easing: 'ease-in-out',
    once: true,
});
