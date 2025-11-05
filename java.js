 /* //function
   

    function greet(visitor){
        console.log(`you are welcome ${visitor}`)
    }
    greet("josh")

    function multiply (num,num){
        return num * num
    }console.log(multiply (4,4));

    function myfunction(nunb,nunb2){
        return nunb * nunb2
    }
    console.log(myfunction(7,4))
    
    //funcion expression
    const salute= function (name){
    console.log(`my name is ${name}`)}


// call back
function one( store){
    console.log("step one is competed")
store()
}
one(function two(){
    console.log("step2 is here")
}
)

function greet(name, newfunction){
    console.log("i am callback function")
  
}



greet("divine", function cb(){
    console.log("i am callback function")
    newfunction()});


greet= (name)=> {
    console.log(`hello,${name}`)
}
greet("tosin")

//create an arrow func with one parameterreturn square of the parameter

 const sqaure =num =>num*num;
 console.log(multiply(9));
 */

 /*let newElement=document. createElement('h1')
 newElement.textContent='my name isiiisi'

 console.log(newElement)*/

 /*const form = document.querySelector('form')
 const input = form.querySelector('input')

 form.addEventListener('click',(event)=>{
    event.preventDefault()
    console.log(input.value)
 })

 const one = document.querySelector('.one')
 one.addEventListener('click',()=> {
    one.classList.toggle('.red')
 })
 const two= document.querySelector('.two')
 two.addEventListener('mouseenter',()=>{
    one.classList.toogle('.blue')
 })*/
 /*const input= document.querySelector('input')

 input.addEventListener('keypress',(event)=>{
    console.log(event.code)
 })*/

 /*fetch('https://pokeapi.co/api/v2/pokemon/ditto')
 .then(response=>response.json())
 .then(data=>console.log(data))
 .catch((error)=>{console.error(error)})*/

 /*fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
.then(response=>{
    if (!response.ok){
        throw new error('could not fetch')
    }
    return response.json()
})
.then(data=>{console.log(data)})
.catch(error=>console.error(error))*/

async function fetchdata(){
    try{
        
        const response= await fetch ('https://pokeapi.co/api/v2/pokemon/ditto')
        if(!response.ok){
            throw new error ('response was not ok')
        }
        const data=await response.json()
        console.log(data.name)
    }
    catch(err){
    console.error(err)
    }
}