const victimInput = document.getElementById('victim-input');
const logStream = document.getElementById('log-stream');
const charCount = document.getElementById('char-count');
let count = 0;

victimInput.addEventListener('keydown', (e) => {
    count++;
    charCount.innerText = `CHARS: ${count}`;

    // Create a visual representation for the key
    const keySpan = document.createElement('span');
    keySpan.className = 'key';
    
    // Handle special keys
    let keyName = e.key;
    if (keyName === ' ') keyName = 'SPACE';
    if (keyName === 'Enter') keyName = 'ENTER';
    if (keyName === 'Backspace') keyName = 'BKS';
    if (keyName === 'Tab') keyName = 'TAB';

    keySpan.innerText = keyName;
    
    // Add to terminal
    logStream.appendChild(keySpan);

    // Auto-scroll to bottom
    logStream.scrollTop = logStream.scrollHeight;
});