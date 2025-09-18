document.addEventListener('DOMContentLoaded', () => {
    // Referencing
    action();
    
})

function action(){
    const input = document.getElementById('input-form')
    const error =document.getElementById('error')
    const subscribe = document.querySelector('.subscribe')
    const success = document.querySelector('.success');
    const main = document.querySelector('.main')
    const emailing = document.querySelector('.emailing')
    const dismiss = document.querySelector('.dismiss')

    console.log(input)
    console.log(error)
    console.log(success)
    console.log(main)
    console.log(emailing)

//    input.addEventListener('input',validateEmail);

 

  subscribe.addEventListener('click', ()=>{
   
    const email =input.value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    console.log(email)
    if (!emailRegex.test(email)) {
      error.style.display = 'flex';
      input.style.backgroundColor = ' hsla(3, 38%, 91%, 0.69)'
      input.style.color = ' hsla(4, 100%, 67%, 0.69)'
      return;
    } else{
      error.style.display = 'none';
      input.style.backgroundColor = 'white'
      input.style.color = 'black'
    }
    success.style.display = 'flex'
    main.style.display = 'none'
    emailing.innerHTML = email
  })
 
  dismiss.addEventListener('click', ()=>{
     success.style.display = 'none'
    main.style.display = 'flex'
  })
}