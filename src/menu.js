import './style.css';
import {deleting} from './del.js';
import foodpic from './images/chinese dish.jpg';

const food = document.createElement('img');
food.src = foodpic;

export function build_menu(){
    deleting();

    const welcome_text = document.createElement('div');
    const welcome_title = document.createElement('div');
    const welcome_desc = document.createElement('div');

    welcome_text.classList.add('welcome-text');
    welcome_title.classList.add('welcome-title');
    welcome_desc.classList.add('welcome-desc');

    welcome_title.textContent = 'MENU';
    welcome_desc.textContent = 'A wonderful assortment of Singaporean Dishes';
    welcome_text.appendChild(welcome_title);
    welcome_text.appendChild(welcome_desc);
    content.appendChild(welcome_text);

    const page = document.createElement('div');
    page.classList.add('page');
    content.appendChild(page);

    const page_pic = document.createElement('div')
    page_pic.classList.add('page-pic');
    page_pic.appendChild(food);
    page.appendChild(page_pic);


    const page_desc = document.createElement('div');
    page_desc.classList.add('page-desc');
    const hrs = document.createElement('div');
    page.appendChild(page_desc);
    page_desc.appendChild(hrs);
    hrs.classList.add('hrs');
    const starters_title = document.createElement('p');
    const starters = document.createElement('p');
    const main_title = document.createElement('p');
    const main = document.createElement('p');
    const desert_title = document.createElement('p');
    const desert = document.createElement('p');
    starters_title.classList.add('menu_title');
    main_title.classList.add('menu_title');
    desert_title.classList.add('menu_title');
    starters.classList.add('menu_desc');
    main.classList.add('menu_desc');
    desert.classList.add('menu_desc')
    starters_title.textContent = 'Starters';
    main_title.textContent = 'Mains';
    desert_title.textContent = 'Desert';
    starters.textContent = 'Roti Prata';
    main.textContent = 'Hainanese Chicken Rice'
    desert.textContent = 'Mango Sago'
    hrs.appendChild(starters_title);
    hrs.appendChild(starters);
    hrs.appendChild(main_title);
    hrs.appendChild(main);
    hrs.appendChild(desert_title);
    hrs.appendChild(desert);

}