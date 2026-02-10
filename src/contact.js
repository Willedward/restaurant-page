//contact.js
import {deleting} from './del.js';
import contactImg from './images/famous-asian-chefs-collage.png';

const image = document.createElement('img');
image.src = contactImg;

export function build_contact(){
    deleting();
    const welcome_text = document.createElement('div');
    const welcome_title = document.createElement('div');
    const welcome_desc = document.createElement('div');

    welcome_text.classList.add('welcome-text');
    welcome_title.classList.add('welcome-title');
    welcome_desc.classList.add('welcome-desc');

    welcome_title.textContent = 'Contact Us!';
    welcome_desc.textContent = 'We would love to hear from you:)';
    welcome_text.appendChild(welcome_title);
    welcome_text.appendChild(welcome_desc);
    content.appendChild(welcome_text);

    const page = document.createElement('div');
    page.classList.add('page');
    content.appendChild(page);

    const page_pic = document.createElement('div')
    page_pic.classList.add('page-pic');
    page_pic.appendChild(image);
    page.appendChild(page_pic);


    const page_desc = document.createElement('div');
    page_desc.classList.add('page-desc');
    const hrs = document.createElement('div');
    page.appendChild(page_desc);
    page_desc.appendChild(hrs);
    hrs.classList.add('hrs');
    const loc_title = document.createElement('p');
    const loc = document.createElement('p');
    const email_title = document.createElement('p');
    const email = document.createElement('p');
    const phone_title = document.createElement('p');
    const phone = document.createElement('p');
    loc_title.classList.add('contact_title');
    email_title.classList.add('contact_title');
    phone_title.classList.add('contact_title');
    loc.classList.add('contact_desc');
    phone.classList.add('contact_desc');
    email.classList.add('contact_desc')
    loc_title.textContent = 'Location';
    phone_title.textContent = 'Phone Number';
    email_title.textContent = 'Email';
    loc.textContent = '11 Ang Mo Kio Street';
    phone.textContent = '123 456 789'
    email.textContent = 'example.com'
    hrs.appendChild(loc_title);
    hrs.appendChild(loc);
    hrs.appendChild(phone_title);
    hrs.appendChild(phone);
    hrs.appendChild(email_title);
    hrs.appendChild(email);

}