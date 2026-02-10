//index.js

import "./style.css";
import {build_home} from './home.js';
import {build_contact} from './contact.js';
import asianResto from './images/asian-resto.jpg';
import contactImg from './images/famous-asian-chefs-collage.png';

import {build_menu} from './menu.js';

const home = document.querySelector('#home-btn');
const contact = document.querySelector('#contact-btn');
const menu = document.querySelector('#menu-btn');

home.addEventListener('click', (e)=>{
    build_home();
});

contact.addEventListener('click', (e) =>{
    build_contact();
});

menu.addEventListener('click', (e)=>{
    build_menu();
});

console.log("helloworld");