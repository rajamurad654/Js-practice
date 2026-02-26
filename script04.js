// Dom MANUPULATION 


// html ha sir <div> bnaya tha but ma ny javascript k through os div ka andr <h1> add kr dia 
// let name='<h1>ali</h1>';
// document.getElementById('name').innerText=name;



let name='hassan';
document.getElementById('name').innerText=name;
// document.querySelector("#name").innerText=name;

// for styling in javascript
document.getElementById("name").style.color="red";
document.getElementById("submit-btn").addEventListener("click",function(){
    document.getElementById("name").style.color="blue";
    console.log("button clicked")
})