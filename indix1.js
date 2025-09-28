const text_input = document.querySelector('#inputText')
const Mode = document.querySelector('.mode')
const Range_container = document.querySelector('.range-container')
const NbrChar = document.querySelector('.charactere')
const NbrWord = document.querySelector('.word')
const NbrSentence = document.querySelector('.sentence')
const rangeBox = document.querySelector('.letter-density')
const divCont = document.querySelector('.divCont')
const btnShow = document.querySelector('.btn_Show_Heden')
const arr = []
Mode.addEventListener('click',() => {
document.body.classList.toggle('dark_mode')
divCont.classList.toggle('mode_divCont')
text_input.classList.toggle('darkArea')

if (document.body.classList.contains('dark_mode')) {
Mode.textContent = 'Light';
} else {
Mode.textContent = 'Dark';
}
   
})
window.addEventListener('load',()=>{
    btnShow.style.display = "none";
})

text_input.addEventListener('input', () => {
    if (text_input.value.trim() !== "" && arr.length>6) {
            btnShow.style.display = "block";
    } else {
        btnShow.style.display = "none";
        }
    if(text_input.value.trim() == ""){
        arr.splice(0,arr.length-1)
    }
   

    let charTotal = text_input.value.length;
    let wordTotal = text_input.value.trim().split(/\s+/).length;
    let sentenceTotal = text_input.value.trim().split(/[.?!]+/).filter(s => s.length > 0).length;
    
    NbrChar.textContent = charTotal;
    NbrWord.textContent = wordTotal;
    NbrSentence.textContent = sentenceTotal;

    const letters = [];
    const texts = text_input.value;
    Range_container.innerHTML = "";
    

    if (texts) {
        for (let i = 0; i < texts.length; i++) {
            const charLetter = texts[i];
            if (!letters.includes(charLetter)) {
                letters.push(charLetter);

                const rangeCont = document.createElement('div');
                rangeCont.className = "divCon";

                const char = document.createElement('span');
                

                const charDensity = document.createElement('span');

                const count = texts.split(charLetter).length - 1;
                char.textContent = `${charLetter}(${count})`;
                // conteneur
                const CinputRange = document.createElement('div');
                arr.push(CinputRange)
                CinputRange.style.width = '90%';
                CinputRange.style.backgroundColor = '#888888'
                CinputRange.style.height = "10px";
                
                CinputRange.style.borderRadius = "10px";

                // barre dynamique
                const inputRange = document.createElement('div');
                inputRange.style.width = `${(count / charTotal) * 100}%`;
                inputRange.style.height = "10px";
                
                inputRange.style.background = "#bd9725ff";
                inputRange.style.borderRadius = "10px";

                CinputRange.append(inputRange);
                rangeCont.style.display = 'flex';
                rangeCont.style.alignItems = 'center';
                rangeCont.style.justifyContent = 'space-between';
                rangeCont.style.gap = '8px';


                charDensity.textContent = `${((count / charTotal) * 100).toFixed(2)}%`;

                rangeCont.append(char, CinputRange, charDensity);
                Range_container.append(rangeCont);
                Range_container.style.height='90px'


            }
        }
    }
})

 btnShow.addEventListener('click',() => {
        if(Range_container.style.overflow === "hidden" || Range_container.style.overflow === "" ){
            Range_container.style.overflow = "auto"
            btnShow.textContent="less"
        }
        else{
            Range_container.style.overflow = "hidden"
            btnShow.textContent="more"
        }
        
    })







