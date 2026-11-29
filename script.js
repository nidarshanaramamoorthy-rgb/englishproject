(()=>{
      const status=document.getElementById('audio-status');
      let timer;
      document.querySelectorAll('[data-say]').forEach(button=>button.addEventListener('click',()=>{
        if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){status.textContent='Audio is not supported by this browser.';status.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>status.classList.remove('show'),2600);return;}
        window.speechSynthesis.cancel();
        const phrase=new SpeechSynthesisUtterance(button.dataset.say);phrase.lang='en-GB';phrase.rate=.82;window.speechSynthesis.speak(phrase);
      }));
    })();

