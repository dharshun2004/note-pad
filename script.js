// selecting add button,overlay,popup box
var addcontainer = document.getElementById('add-container')
var popupoverlay = document.querySelector('.popup-overlay')
var popupbox = document.querySelector('.popup-box')

addcontainer.addEventListener('click',function(){
    popupoverlay.style.display='block'
    popupbox.style.display='block'
})
// selecting cancel-container-button 
var cancelcontainerbutton = document.getElementById('cancel-container-button')
cancelcontainerbutton.addEventListener('click',function(){
     popupoverlay.style.display='none'
    popupbox.style.display='none'
})
// selecting container,add-container-buttom,team-input,driver-input,discription-input
var container=document.querySelector('.container')
var addcontainerbuttom= document.getElementById('add-container-buttom')
var teaminput= document.getElementById('team-input')
var driverinput= document.getElementById('driver-input')
var discriptioninput= document.getElementById('discription-input')

addcontainerbuttom.addEventListener('click',function(event){
    event.preventDefault()
     popupoverlay.style.display='none'
    popupbox.style.display='none'
    var div =document.createElement('div')
    div.setAttribute('class','driver-container')
    div.innerHTML=`<h2>${teaminput.value}</h2> 
                  <h3>${driverinput.value}</h3>
                  <p>${discriptioninput.value}</p>
                  <button>delete</button>`
    container.append(div)
})

function deletecontainer(event)
{
    event.target.parentElement.remove()
}