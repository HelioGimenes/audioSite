const txt = document.getElementById('text');
const playBtn = document.getElementById('play');
const stopBtn = document.getElementById('stop');
const pasteBtn = document.getElementById('paste');
const clearBtn = document.getElementById('clear');

const rate = document.getElementById('rate');
const pitch = document.getElementById('pitch');
const volume = document.getElementById('volume');
const languageSelect = document.getElementById('language');

const rateVal = document.getElementById('rateVal');
const pitchVal = document.getElementById('pitchVal');
const volumeVal = document.getElementById('volumeVal');

rate.addEventListener('input', () => rateVal.textContent = rate.value);
pitch.addEventListener('input', () => pitchVal.textContent = pitch.value);
volume.addEventListener('input', () => volumeVal.textContent = volume.value);

let voices = [];
function updateVoices() {
  voices = speechSynthesis.getVoices();
}
speechSynthesis.onvoiceschanged = updateVoices;
updateVoices();

function pickVoice(lang) {
  if (!voices.length) return null;
  // Filtra por idioma e voz masculina
  const candidates = voices.filter(v =>
    v.lang.toLowerCase().startsWith(lang.toLowerCase()) &&
    /male|masculine|homem/i.test(v.name + v.voiceURI)
  );
  if (candidates.length) return candidates[0];

  // Caso não encontre especificamente masculina, pega a primeira do idioma
  const sameLang = voices.find(v => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
  return sameLang || voices[0];
}

function speak(text) {
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = parseFloat(rate.value);
  utter.pitch = parseFloat(pitch.value);
  utter.volume = parseFloat(volume.value);

  const selectedLang = languageSelect.value || 'pt-BR';
  const voice = pickVoice(selectedLang);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = selectedLang;
  }
  speechSynthesis.speak(utter);
}

playBtn.addEventListener('click', () => {
  const text = txt.value.trim();
  if (!text) {
    txt.focus();
    txt.style.outline = '2px solid #ef4444';
    setTimeout(() => txt.style.outline = 'none', 800);
    return;
  }
  speak(text);
});

stopBtn.addEventListener('click', () => {
  speechSynthesis.cancel();
});

pasteBtn.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    txt.value = (txt.value ? txt.value + '\n' : '') + text;
    txt.focus();
  } catch (err) {
    alert('Não foi possível acessar a área de transferência: ' + err.message);
  }
});

clearBtn.addEventListener('click', () => {
  txt.value = '';
});
