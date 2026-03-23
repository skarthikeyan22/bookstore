// selecting popup-box and popup-overlay

var popupobox= document.querySelector(".popup-box")
var popupoverlay= document.querySelector(".popup-overlay")
var addpopupbutton= document.getElementById("add-popup-button")

 addpopupbutton.addEventListener("click",function(){
    popupobox.style.display="block"
    popupoverlay.style.display="block"
 })

 // canceling popup

 var popupcancel=document.getElementById("popup-cancel")

 popupcancel.addEventListener("click",function(event){

    event.preventDefault()

     popupobox.style.display="none"
     popupoverlay.style.display="none"

 })

 // selcting add-book ,container,book-container,book-title-input,book-author-input,book-description-input


 var container= document.querySelector(".container")
 var bookcontainer=document.querySelector(".book-container")
 var addbook=document.getElementById("add-book")
 var booktitleinput=document.getElementById("book-title-input")
 var bookauthorinput=document.getElementById("book-author-input")
 var bookdescriptioninput=document.getElementById("book-description-input")

 addbook.addEventListener("click",function(event){

    event.preventDefault()

    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitleinput.value}</h2> <h5>author${bookauthorinput.value}</h5>
            <p>${bookdescriptioninput.value}</p>
            <button  onclick="deletebook(event)">Delete</button>`
           container.append(div)

          popupobox.style.display="none"
          popupoverlay.style.display="none"

 })

 function deletebook(event){

    event.target.parentElement.remove()
 }