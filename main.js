// // navber 

// window.addEventListener('scroll',function(){
//     let navber=document.querySelector('.navber')
//     if(this.window.scrollY>20){
//         navber.classList.add('scrolled')
//     }else{
//         navber.classList.remove('scrolled')

//     }

// });

// // scroll  up 

// document.querySelector("#to-top").addEventListener("click",()=>{
//     let TopInterval = setInterval(()=>{
//        let ArrowTop=document.body.scrollTop>0 ? document.body:document.documentElement;

//        if(ArrowTop.scrollTop>0){
//         ArrowTop.scrollTop=ArrowTop.scrollTop-50
//        }
//        if(ArrowTop.scrollTop<1){
//         clearInterval(TopInterval)
//        }

//     },10)
// },false)

// function showscroll(){
//     let TopButton=document.getElementById('to-top')
//     if(document.body.scrollTop>100|| document.documentElement.scrollTop>100){
//         TopButton.classList.add('show')
//     }else{
//         TopButton.classList.remove('show')
//     }
// }

// window.onscroll=()=>{
//     showscroll();
// }


// // navber toggle

// const menuBtn=document.getElementById("main_btn")
// const navlinks=document.getElementById("nav_links")
// const menuIcon = document.querySelector('i')


// menuBtn.addEventListener('click',(e)=>{
//     navlinks.classList.toggle('open')

//     const isOpen =navlinks.classList.contains('open')
//     menuIcon.setAttribute('class',isOpen? 'ri-close-line':'ri-menu-line')
// })


// navbar
window.addEventListener('scroll', function(){
    let navbar = document.querySelector('.navbar');
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// scroll up
document.querySelector("#to-top").addEventListener("click", ()=>{
    let TopInterval = setInterval(()=>{
       let ArrowTop = document.body.scrollTop > 0 ? document.body : document.documentElement;

       if (ArrowTop.scrollTop > 0) {
            ArrowTop.scrollTop = ArrowTop.scrollTop - 50;
       }
       if (ArrowTop.scrollTop < 1) {
            clearInterval(TopInterval);
       }
    },10);
}, false);

function showscroll(){
    let TopButton = document.getElementById('to-top');
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        TopButton.classList.add('show');
    } else {
        TopButton.classList.remove('show');
    }
}

window.addEventListener('scroll', showscroll);

// navbar toggle
const menuBtn = document.getElementById("main_btn");
const navlinks = document.getElementById("nav_links");
const menuIcon = menuBtn.querySelector('i');

menuBtn.addEventListener('click', (e)=>{
    navlinks.classList.toggle('open');
    const isOpen = navlinks.classList.contains('open');
    menuIcon.setAttribute('class', isOpen ? 'ri-close-line' : 'ri-menu-line');
});
