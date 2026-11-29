(() => {
  const status = document.getElementById('audio-status');
  const speech = window.speechSynthesis;
  let statusTimer;
  let activeUtterance = null;

  function showStatus(message) {
    if (!status) return;
    status.textContent = message;
    status.classList.add('show');
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => status.classList.remove('show'), 4500);
  }

  function chooseEnglishVoice() {
    const voices = speech.getVoices();
    return voices.find(voice => /^en-(in|gb|us)(-|$)/i.test(voice.lang))
      || voices.find(voice => /^en/i.test(voice.lang))
      || null;
  }

  document.querySelectorAll('[data-say]').forEach(button => {
    button.type = 'button';
    button.addEventListener('click', () => {
      const sample = (button.dataset.say || '').trim();
      if (!sample) {
        showStatus('This sound has no audio example yet.');
        return;
      }
      if (!speech || typeof window.SpeechSynthesisUtterance !== 'function') {
        showStatus('Speech audio is not supported in this browser. Try Chrome or Edge.');
        return;
      }

      speech.cancel();
      const utterance = new SpeechSynthesisUtterance(sample);
      const voice = chooseEnglishVoice();
      utterance.lang = voice ? voice.lang : 'en-IN';
      if (voice) utterance.voice = voice;
      utterance.rate = 0.82;
      activeUtterance = utterance;

      utterance.onstart = () => showStatus(`Playing: ${sample}`);
      utterance.onend = () => {
        if (activeUtterance === utterance) {
          activeUtterance = null;
          showStatus(`Finished: ${sample}`);
        }
      };
      utterance.onerror = event => {
        if (activeUtterance === utterance) activeUtterance = null;
        showStatus(`Audio could not play${event.error ? ` (${event.error})` : ''}. Check device volume and speech settings.`);
      };

      speech.speak(utterance);
      window.setTimeout(() => {
        if (activeUtterance === utterance && !speech.speaking && !speech.pending) {
          activeUtterance = null;
          showStatus('Your device did not start speech audio. Check its speech voice settings or try another browser.');
        }
      }, 3000);
    });
  });
})();

