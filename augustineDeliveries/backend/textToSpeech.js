const fs = require('fs');

const textToSpeech = require('@google-cloud/text-to-speech');

const client = new textToSpeech.TextToSpeechClient();


const textTS = (text) => {
    console.log("Text to speech conversion in progress...");
    console.log(text);  
    return text;
}

const request = (text) => {
    console.log("Requesting text-to-speech conversion...");
    return {
        input: { text: text },
        // Select the language
        voice: { languageCode: "en-US" },
        // Select the type of audio encoding
        audioConfig: { audioEncoding: "MP3" },
        };
}


function convertTextToSpeech(text) {
text = text.split('').join(' '); 
// Performs the Text-to-Speech request
client.synthesizeSpeech( request(text), (err, response) => {
  if (err) {
    console.error("ERROR:", err);
    return;
  }

  text = text.split(' ').join('');
  
  let url = `/Users/ganhk/FIT2095-A3/Assignment-3/augustineDeliveries/dist/augustine-deliveries/browser/output${text}.mp3`;


  // Write the binary audio content to a local file
  fs.writeFile(url, response.audioContent, "binary", err => {
    if (err) {
      console.error("ERROR:", err);
      return;
    }
    console.log(`Audio content written to file: output${text}.mp3`);
  });
});
}

module.exports = {textTS,request,convertTextToSpeech};