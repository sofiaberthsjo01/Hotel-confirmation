const sidebar = document.querySelector('.sidebar');
const body = document.querySelector('body');

const overflow = document.querySelector('.overflow')

const hamburgerMenu = document.querySelector('.hamburger');
const closeMenu = document.querySelector('.close');


hamburgerMenu.addEventListener('click', (e)=>{
sidebar.classList.add('mob-menu');  
body.classList.add('overflow');  

hamburgerMenu.classList.remove('view');
hamburgerMenu.classList.add('hidden');

closeMenu.classList.remove('hidden');    
closeMenu.classList.add('view');

})

closeMenu.addEventListener('click', (e)=>{
sidebar.classList.remove('mob-menu');
body.classList.remove('overflow');

closeMenu.classList.remove('view');
closeMenu.classList.add('hidden');

hamburgerMenu.classList.add('view');
hamburgerMenu.classList.remove('hidden');
})