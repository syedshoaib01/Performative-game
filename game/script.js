let Button = document.getElementById('btn')

const moveButton = function(){
  let x = Math.random() * (window.innerWidth - Button.offsetWidth);
  let y = Math.random() * (window.innerHeight - Button.offsetHeight);

  Button.style.position = 'absolute';
  Button.style.left = `${x}px`;
  Button.style.top = `${y}px`;

  Button.stop().animate({"left": x + "px", "top": y + "px"})
}


// Button.addEventListener('click', moveButton);
Button.addEventListener('mouseover', moveButton);


Button.addEventListener('click', () => {
    alert("clicked!")
})

