
document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector("nav");
    if (!nav) return;

    const links = Array.from(nav.querySelectorAll("a"));
    if (links.length === 0) return;

    const menuContainer = document.createElement("div");
    menuContainer.className = "js-burger-menu";
    links.forEach((link) => menuContainer.appendChild(link));

    const burgerBtn = document.createElement("button");
    burgerBtn.type = "button";
    burgerBtn.className = "js-burger-btn";
    burgerBtn.setAttribute("aria-label", "Menü öffnen");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.innerHTML = "<span></span><span></span><span></span>";

    nav.appendChild(burgerBtn);
    nav.appendChild(menuContainer);

    const style = document.createElement("style");
    style.textContent = `
    nav {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .js-burger-menu {
      display: flex;
      gap: 1.5rem;
    }

    .js-burger-btn {
      display: none;
      flex-direction: column;
      justify-content: space-between;
      width: 28px;
      height: 20px;
      margin-left: auto;
      padding: 0;
      background: transparent;
      border: none;
      cursor: pointer;
    }

    .js-burger-btn span {
      display: block;
      width: 100%;
      height: 3px;
      background-color: currentColor;
      border-radius: 2px;
      transition: transform 0.25s ease, opacity 0.25s ease;
    }

    @media (max-width: 768px) {
      .js-burger-btn {
        display: flex;
      }

      .js-burger-menu {
        display: none;
        flex-direction: column;
        gap: 1rem;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        padding: 1.25rem 1.5rem;
        background-color: #111827;
        z-index: 100;
      }

      .js-burger-menu.open {
        display: flex;
      }

      .js-burger-btn.open span:nth-child(1) {
        transform: translateY(8.5px) rotate(45deg);
      }

      .js-burger-btn.open span:nth-child(2) {
        opacity: 0;
      }

      .js-burger-btn.open span:nth-child(3) {
        transform: translateY(-8.5px) rotate(-45deg);
      }
    }
  `;
    document.head.appendChild(style);

    burgerBtn.addEventListener("click", () => {
        const isOpen = menuContainer.classList.toggle("open");
        burgerBtn.classList.toggle("open", isOpen);
        burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
        link.addEventListener("click", () => {
            menuContainer.classList.remove("open");
            burgerBtn.classList.remove("open");
            burgerBtn.setAttribute("aria-expanded", "false");
        });
    });
});


//const nav = document.getElementById('nav-links');

//document.body.addEventListener('click',() => {
// if (nav.style.opacity === '0') {
//     nav.style.opacity = '1';
//     nav.style.pointerEvents ='auto';

// } else {
//    nav.style.opacity = '0';
//    nav.style.pointerEvents ='none';
//  }
// });