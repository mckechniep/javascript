// Web Speech API
// Two components to this API
// 1. Speech Recognition -> speech to text
// 2. Speech Synthesis -> text to speech

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition || window.SpeechRecognitionAlternative;

const rec = new SpeechRecognition();

rec.lang = "en-US";
rec.continuous = true; // to keep logging (allowing the user to speak) or to stop after one time 

rec.onresult = function (e) {
    const acceptColors = ['blue', 'red', 'yellow', 'pink', 'orange', 'grey', 'black', 'white', 'green', 'purple', 'brown'];
    
    for (let i = e.resultIndex; i < e.results.length; i++) {
        const script = e.results[i][0].transcript.toLowerCase().trim();

        if (acceptColors.includes(script)) {
            document.body.style.backgroundColor = script;
        } else {
            alert('say a fuckin color numnuts');
        }
    }
};

document.querySelector("#start-btn").addEventListener("click", () => {
  rec.start();
});
