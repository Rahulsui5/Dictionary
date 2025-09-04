let inputword = document.getElementById("inputword")
let head3 = document.getElementById("head3")
let box2s1 = document.getElementById("box2s1")
let box2s2 = document.getElementById("box2s2")
let btnhindi = document.getElementById("btnhindi")
let head4 = document.querySelector(".head4")

head3.onclick = () => {
    head4.style.display = 'block'
    head3.style.transform = 'rotate(0deg)'
}
head3.ondblclick = () => {
    head4.style.display = 'none'
    head3.style.transform = 'rotate(90deg)'
}

    const SpeechRecognition=window.SpeechRecognition||window.WebKitSpeechRecognition;
        const recognition=new SpeechRecognition();
        recognition.lang = "en-US";
        // recognition.interimResults = false; 
        document.getElementById("Speak").onclick = function() {
            recognition.start();
        };

        recognition.onresult = function(event) {
            let userSpeech = event.results[0][0].transcript;
            inputword.value = userSpeech;     
            url = `https://api.dictionaryapi.dev/api/v2/entries/en/${inputword.value}`
            dictionary()    
        };

        recognition.onerror = function(event) {
            console.error("Error:", event.error);
        };
function search() {
    if(inputword.value){
        url = `https://api.dictionaryapi.dev/api/v2/entries/en/${inputword.value}`
        dictionary() 
    }else{
        alert("Please search any thing")
    }
}
inputword.addEventListener('keydown', (e) => {
    url = `https://api.dictionaryapi.dev/api/v2/entries/en/${inputword.value}`
      if (e.key === 'Enter') dictionary(); 
    });
function getMeanings(hindiw) {
        fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(hindiw)}&langpair=en|hi`)
        .then(res => res.json())
        .then(data => {
            const hin = data.responseData.translatedText;
            box2s1.innerHTML=hin 
            btnhindi.onclick=()=>{
            speackhtext(hin)
        }
    })
    .catch(() => {
        box2s1.innerHTML = "<p>Failed to load product</p>"
    });
}
function speacktext(text,lang="en-US") {
    if(!text){return}
     let utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = lang;
                speechSynthesis.speak(utterance);
}
function speackhtext(text,lang="hi-IN") {
    if(!text){return}
     let utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = lang;
                speechSynthesis.speak(utterance);
}
async function dictionary() {
    try {
        let response = await fetch(url)
        let wordm = await response.json()
        getMeanings(wordm[0]?.meanings[0]?.definitions[0]?.definition || "Meaning not found")
        // wordm is array with one object and then four key and pair but one is usefull (meanings).Meaning have 4 futher parts.
        let outputenglish = ""
        wordm.forEach((words) => {
            words.meanings.forEach((word) => {
                outputenglish+=`<div class='headings'><h4><b>${word.partOfSpeech}</b></h4></div>`
                for (let index = 0; index < word.definitions.length; index++) {
                    outputenglish+=`<div>${index+1}. ${word.definitions[index].definition}</div>`
                    if (word.definitions[index].example) {
                        outputenglish+=`<div class='examples'><b>Example:</b>${word.definitions[index].example}</div>`
                    }
                }
                outputenglish+=`<div class='headings'><h4><b>Synonym</b></h4></div>`
                if (word.synonyms.length > 0) {
                    for (let index = 0; index < word.synonyms.length; index++) {
                        outputenglish+=`<div>${index+1}. ${word.synonyms[index]}</div>`
                    }
                } else {
                    outputenglish += "-----"
                }
                outputenglish+= `<div class='headings'><h4><b>Antonym</b></h4></div>`
                if (word.antonyms.length > 0) {
                    for (let index = 0; index < word.antonyms.length; index++) {
                        outputenglish+=`<div>${index+1}. ${word.antonyms[index]},</div>`
                    }
                } else {
                    outputenglish += "-----"
                }
            })
            box2s2.innerHTML=outputenglish
        })
    } catch(err) {
        box2s2.innerHTML = "<p>Failed to load product</p>"
        }
}