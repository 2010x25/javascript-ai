import {pipeline} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.6.1';


const pipe = await pipeline('sentiment-analysis');

const inputBox  = document.getElementById('long-text-input');
const generateButton = document.getElementById('generate-button');
const output = document.getElementById('output-div');

generateButton.addEventListener('click', async () => {

     const input = inputBox.value.trim()   ;
     const result  = await pipe(input);
     console.log(input, result);
     output.innerHTML = `<p>${input}</p><p>Sentiment: ${result[0].label} (Score: ${result[0].score.toFixed(2)})</p>`;

});