const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

//Event Listeners
tabs.forEach((tab) => tab.addEventListener('click', onTabClick));

function onTabClick(e) {
    //Deactivate all tabs
    tabs.forEach((tab) => {
        tab.children[0].classList.remove(
            'border-softRed',
            'border-b-2',
            'md:border-b-2'
        )
        });
    

    //hide all panels
   panels.forEach((panel) => {
       panel.classList.add('hidden');
   })

   //activate new tab and panel
   e.target.classList.add(
        'border-softRed',
        'border-b-2',

   )
   const classString = e.target.getAttribute('data-target');
   document.getElementById('panels')
    .getElementsByClassName(classString)[0]
    .classList.remove('hidden');
   
}


const btn = document.getElementById('menu-btn')
const menu = document.getElementById('menu')

btn.addEventListener('click', navToogle)

function navToogle  () {
    btn.classList.toggle('open')
    menu.classList.toggle('flex')
    menu.classList.toggle('hidden')
    
}
