document.addEventListener("DOMContentLoaded", function (){
const form = document.querySelector('#parameters');

const imgLink = document.querySelector('[id="meme"]');
const topText = document.querySelector('[id="topText"]');
const botText = document.querySelector('[id="botText"]');

const store = document.querySelector('.store');

let memeNum = 0


function createBox(){
    const crtDiv = document.createElement('DIV');
    crtDiv.classList.add('MEME');
    store.prepend(crtDiv);
};

function memeVal(){
    const crtDiv = document.createElement('DIV');
    const crtDiv2 = document.createElement('DIV');
    const crtIMG = document.createElement('IMG');
    const selbox = document.querySelector('.MEME');
    const attr = document.createAttribute("src");
        selbox.append(crtDiv)
        crtDiv.setAttribute("id", "tText")
            crtDiv.innerText +=  topText.value
        selbox.append(crtIMG)
        crtIMG.setAttribute("src", imgLink.value)
        selbox.append(crtDiv2)
            crtDiv2.innerText +=  botText.value;
        crtDiv2.setAttribute("id", "bText")
}


form.addEventListener('submit', function(e){
    e.preventDefault();
    createBox();
    memeVal();
    topText.value = "";
    botText.value = "";
    imgLink.value = "";
})

store.addEventListener('dblclick', function(e){
    const meme = e.target.closest('.MEME')
      if (meme){
        meme.remove()
      }
    })

})
// add local storage