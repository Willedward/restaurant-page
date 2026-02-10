import './style.css';
import asianResto from './images/asianResto.jpg';
import {deleting} from './del.js';



const asianresto_img = document.createElement('img');
asianresto_img.src = asianResto;
const content = document.querySelector('#content');

export const build_home = (function () {
    deleting();
    
    const welcome_text = document.createElement('div');
    const welcome_title = document.createElement('div');
    const welcome_desc = document.createElement('div');

    welcome_text.classList.add('welcome-text');
    welcome_title.classList.add('welcome-title');
    welcome_desc.classList.add('welcome-desc');

    welcome_title.textContent = 'Welcome to the MyOtter Restaurant!';
    welcome_desc.textContent = 'The best restaurant in Jakarta that serves authentic Singapore delicacies';
    welcome_text.appendChild(welcome_title);
    welcome_text.appendChild(welcome_desc);
    content.appendChild(welcome_text);

    const page = document.createElement('div');
    page.classList.add('page');
    content.appendChild(page);

    const page_pic = document.createElement('div')
    page_pic.classList.add('page-pic');
    page_pic.appendChild(asianresto_img);
    page.appendChild(page_pic);


    const page_desc = document.createElement('div');
    page_desc.classList.add('page-desc');
    const operate = document.createElement('div');
    operate.classList.add('operating-hrs');
    operate.textContent = 'Operating Hours';
    const hrs = document.createElement('div');
    page.appendChild(page_desc);
    page_desc.appendChild(operate);
    page_desc.appendChild(hrs);
    hrs.classList.add('hrs');
    const day1 = document.createElement('p');
    const time1 = document.createElement('p');
    const day2 = document.createElement('p');
    const time2 = document.createElement('p');
    day1.classList.add('day');
    day2.classList.add('day');
    time1.classList.add('time');
    time2.classList.add('time');
    day1.textContent = 'Mon-Fri';
    day2.textContent = 'Sat-Sun';
    time1.textContent = '8.00 AM - 10.00 PM';
    time2.textContent = '10.00 AM - 11.00 PM';
    hrs.appendChild(day1);
    hrs.appendChild(time1);
    hrs.appendChild(day2);
    hrs.appendChild(time2);

});