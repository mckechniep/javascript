// Get the dropdown element for choosing a voice
const voiceSelect = document.getElementById('voice-select');

// Built-in browser object that handles text-to-speech
const synth = window.speechSynthesis;

let voices;

function addVoicesToSelect() {
    // Get a list of all available voices
    voices = synth.getVoices();

    // Loop through each voice and add it as an option
    for (let i=0; i < voices.length; i++) {
        const option = document.createElement('option');
        option.textContent = `${voices[i].name}`;

        if (voices[i].default) {
            option.textContent += ' - DEFAULT'
        }

        // Store the voice language on the option
        option.setAttribute('data-lang', voices[i].lang);
        // Store the voice name on the option
        option.setAttribute('data-name', voices[i].name);
        // Add this option into the dropdown
        voiceSelect.appendChild(option)
    } 

}

function onSubmit(e) {
    // Stop the form from refreshing the page
    e.preventDefault();

    // Get the text the user typed in
    const textInput = document.getElementById('text-input');

    // Create a speech object with that text
    const utterThis = new SpeechSynthesisUtterance(textInput.value);

    // Get the name of the voice the user picked
    const selectedOption = voiceSelect.selectedOptions[0].getAttribute('data-name');
    // Go through all available voices
    for (let i = 0; i < voices.length; i++) {
        // When the names match, use that voice
        if (voices[i].name === selectedOption) {
            utterThis.voice = voices[i];
        }
    }

    // Tell the browser to speak the text
    synth.speak(utterThis);
}

// Fill the select box when the page loads
addVoicesToSelect();

if (speechSynthesis.onvoiceschanged !== undefined) {
    // Some browsers load voices later; this updates the list
    speechSynthesis.onvoiceschanged = addVoicesToSelect;
}

// Run onSubmit when the user submits the form
document.getElementById('form').addEventListener('submit', onSubmit)
