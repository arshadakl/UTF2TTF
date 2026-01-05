// UTF2TTF - Malayalam Unicode to ASCII Converter
// Author: arshadakl.in

// ==================== CONVERTER ====================
const mapTable = {
    "font": "karthika",
    "map": {
        "ം": "w", "ഃ": "x", "അ": "A", "ആ": "B", "ഇ": "C", "ഈ": "Cu", "ഉ": "D", "ഊ": "Du",
        "ഋ": "E", "ഌ": "p", "എ": "F", "ഏ": "G", "ഐ": "sF", "ഒ": "H", "ഓ": "Hm", "ഔ": "Hu",
        "ക": "I", "ഖ": "J", "ഗ": "K", "ഘ": "L", "ങ": "M", "ച": "N", "ഛ": "O", "ജ": "P",
        "ഝ": "Q", "ഞ": "R", "ട": "S", "ഠ": "T", "ഡ": "U", "ഢ": "V", "ണ": "W", "ത": "X",
        "ഥ": "Y", "ദ": "Z", "ധ": "[", "ന": "\\", "പ": "]", "ഫ": "^", "ബ": "_", "ഭ": "`",
        "മ": "a", "യ": "b", "ര": "c", "റ": "d", "ല": "e", "ള": "f", "ഴ": "g", "വ": "h",
        "ശ": "i", "ഷ": "j", "സ": "k", "ഹ": "l", "ാ": "m", "ി": "n", "ീ": "o", "ു": "p",
        "ൂ": "q", "ൃ": "r", "െ": "s", "േ": "t", "ൈ": "ss", "ൊ": "sm", "ോ": "tm", "ൌ": "su",
        "്‌": "v", "്": "v", "ൗ": "u", "്യേ": "ty", "്യെ": "sy", "ക്ക": "¡", "ക്ല": "¢",
        "ക്ഷ": "£", "ഗ്ഗ": "¤", "ഗ്ല": "¥", "ങ്ക": "¦", "ങ്ങ": "§", "ച്ച": "¨", "ഞ്ച": "©",
        "ഞ്ഞ": "ª", "ട്ട": "«", "ണ്‍": "¬", "ണ്ട": "ï", "ണ്ണ": "®", "ത്ത": "¯", "ത്ഥ": "°",
        "ദ്ദ": "±", "ദ്ധ": "²", "ന്‍": "³", "ൻ": "³", "ന്ത": "´", "ന്ദ": "µ", "ന്ന": "¶",
        "ന്മ": "·", "പ്പ": "¸", "പ്ല": "¹", "ബ്ബ": "º", "ബ്ല": "»", "മ്പ": "¼", "മ്മ": "½",
        "മ്ല": "Ÿ", "യ്യ": "¿", "ർ‌": "À", "ർ‍": "À", "ർ": "À", "ര്‍": "À", "റ്റ": "ä",
        "ല്‍": "Â", "ൽ": "Â", "ല്ല": "Ã", "ള്‍": "Ä", "ൾ": "Ä", "ള്ള": "Å", "വ്വ": "Æ",
        "ശ്ല": "Ç", "ശ്ശ": "È", "സ്ല": "É", "സ്സ": "Ê", "ഹ്ല": "Ë", "സ്റ്റ": "Ì", "ഡ്ഡ": "Í",
        "ക്ട": "Î", "ബ്ധ": "Ï", "ബ്ദ": "Ð", "ച്ഛ": "Ñ", "ഹ്മ": "Ò", "ഹ്ന": "Ó", "ന്ധ": "Ô",
        "ത്സ": "Õ", "ജ്ജ": "Ö", "ണ്മ": "×", "സ്ഥ": "Ø", "ന്ഥ": "Ù", "ജ്ഞ": "Ú", "ത്ഭ": "Û",
        "ഗ്മ": "Ü", "ശ്ച": "Ý", "ണ്ഡ": "Þ", "ത്മ": "ß", "ക്ത": "à", "ഗ്ന": "á", "ന്റ": "â",
        "ഷ്ട": "ã", "്യ": "y", "്വ": "z", "്ര": "{", "-": "þ"
    }
};

function unicode2ascii(strText) {
    if (!strText || strText.length === 0) return '';
    let ascii_text = '', bRepham = 0;
    
    for (let index = 0; index < strText.length;) {
        for (let lenChar = 3; lenChar > 0; lenChar--) {
            const chUnicode = strText.substring(index, index + lenChar);
            if (mapTable.map[chUnicode]) {
                const chAscii = mapTable.map[chUnicode];
                if (chUnicode === "ൈ") {
                    if (bRepham === 1) {
                        bRepham = 0;
                        ascii_text = ascii_text.substring(0, ascii_text.length - 2) + chAscii + ascii_text[ascii_text.length - 2] + ascii_text[ascii_text.length - 1];
                    } else {
                        ascii_text = ascii_text.substring(0, ascii_text.length - 1) + chAscii + ascii_text[ascii_text.length - 1];
                    }
                } else if (chUnicode === "ോ" || chUnicode === "ൊ" || chUnicode === "ൌ") {
                    if (bRepham === 1) {
                        bRepham = 0;
                        ascii_text = ascii_text.substring(0, ascii_text.length - 2) + chAscii[0] + ascii_text[ascii_text.length - 2] + ascii_text[ascii_text.length - 1] + chAscii[1];
                    } else {
                        ascii_text = ascii_text.substring(0, ascii_text.length - 1) + chAscii[0] + ascii_text[ascii_text.length - 1] + chAscii[1];
                    }
                } else if (chUnicode === "്യേ" || chUnicode === "്യെ") {
                    bRepham = 0;
                    ascii_text = ascii_text.substring(0, ascii_text.length - 1) + chAscii[0] + ascii_text[ascii_text.length - 1] + chAscii[1];
                } else if (chUnicode === "െ" || chUnicode === "േ" || chUnicode === "്ര") {
                    if (bRepham === 1) {
                        ascii_text = ascii_text.substring(0, ascii_text.length - 2) + chAscii[0] + ascii_text[ascii_text.length - 2] + ascii_text[ascii_text.length - 1];
                        bRepham = 0;
                    } else {
                        ascii_text = ascii_text.substring(0, ascii_text.length - 1) + chAscii[0] + ascii_text[ascii_text.length - 1];
                    }
                    if (chUnicode === "്ര") bRepham = 1;
                } else {
                    bRepham = 0;
                    ascii_text = ascii_text + chAscii;
                }
                index = index + lenChar;
                break;
            } else {
                if (lenChar === 1) {
                    ascii_text = ascii_text + chUnicode;
                    index++;
                    bRepham = 0;
                }
            }
        }
    }
    return ascii_text;
}

// ==================== UTILITIES ====================
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}

function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
        <span class="toast-message">${message}</span>
    `;
    document.body.appendChild(toast);
    
    requestAnimationFrame(() => toast.classList.add('toast-visible'));
    setTimeout(() => {
        toast.classList.remove('toast-visible');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function formatCharCount(text) {
    const count = text ? text.length : 0;
    return `${count} character${count !== 1 ? 's' : ''}`;
}

// ==================== APPLICATION ====================
document.addEventListener('DOMContentLoaded', function () {
    const inputTextarea = document.getElementById('unicode-input');
    const outputTextarea = document.getElementById('ascii-output');
    const copyBtn = document.getElementById('copy-btn');
    const clearBtn = document.getElementById('clear-btn');
    const pasteBtn = document.getElementById('paste-btn');
    const copyJsonBtn = document.getElementById('copy-json-btn');
    const tryApiBtn = document.getElementById('try-api-btn');
    const inputCharCount = document.getElementById('input-char-count');
    const outputCharCount = document.getElementById('output-char-count');
    const convertingIndicator = document.getElementById('converting-indicator');

    // Conversion handler
    function handleConversion() {
        const inputText = inputTextarea.value;
        inputCharCount.textContent = formatCharCount(inputText);
        
        if (!inputText.trim()) {
            outputTextarea.value = '';
            outputCharCount.textContent = formatCharCount('');
            convertingIndicator.classList.remove('visible');
            return;
        }
        
        convertingIndicator.classList.add('visible');
        const convertedText = unicode2ascii(inputText);
        outputTextarea.value = convertedText;
        outputCharCount.textContent = formatCharCount(convertedText);
        setTimeout(() => convertingIndicator.classList.remove('visible'), 100);
    }

    const debouncedConversion = debounce(handleConversion, 150);

    // Copy handler
    async function handleCopy() {
        const outputText = outputTextarea.value;
        if (!outputText.trim()) {
            showToast('Nothing to copy', 'info');
            return;
        }
        if (await copyToClipboard(outputText)) {
            showToast('Copied to clipboard!', 'success');
            copyBtn.classList.add('btn-success-flash');
            setTimeout(() => copyBtn.classList.remove('btn-success-flash'), 300);
        } else {
            showToast('Failed to copy', 'error');
        }
    }

    // Copy JSON handler
    async function handleCopyJson() {
        const inputText = inputTextarea.value;
        const outputText = outputTextarea.value;
        if (!outputText.trim()) {
            showToast('Nothing to copy', 'info');
            return;
        }
        const jsonData = {
            success: true,
            input: inputText,
            output: outputText,
            font: mapTable.font,
            timestamp: new Date().toISOString()
        };
        if (await copyToClipboard(JSON.stringify(jsonData, null, 2))) {
            showToast('JSON copied!', 'success');
        } else {
            showToast('Failed to copy', 'error');
        }
    }

    // Clear handler
    function handleClear() {
        inputTextarea.value = '';
        outputTextarea.value = '';
        inputCharCount.textContent = formatCharCount('');
        outputCharCount.textContent = formatCharCount('');
        inputTextarea.focus();
        clearBtn.classList.add('btn-clear-flash');
        setTimeout(() => clearBtn.classList.remove('btn-clear-flash'), 300);
    }

    // Paste handler
    async function handlePaste() {
        try {
            const text = await navigator.clipboard.readText();
            inputTextarea.value = text;
            handleConversion();
            showToast('Pasted from clipboard', 'success');
        } catch {
            showToast('Unable to paste. Use Ctrl+V', 'info');
        }
    }

    // Try API handler
    function handleTryApi() {
        const baseUrl = window.location.origin + window.location.pathname.replace('index.html', '');
        const apiUrl = baseUrl + 'convert.html?text=' + encodeURIComponent('മലയാളം');
        window.open(apiUrl, '_blank');
    }

    // URL query parameter support
    const urlParams = new URLSearchParams(window.location.search);
    const textParam = urlParams.get('text');
    if (textParam) {
        inputTextarea.value = textParam;
        handleConversion();
        showToast('Text loaded from URL', 'info');
    }

    // Event listeners
    inputTextarea.addEventListener('input', debouncedConversion);
    inputTextarea.addEventListener('paste', () => setTimeout(handleConversion, 0));
    copyBtn.addEventListener('click', handleCopy);
    clearBtn.addEventListener('click', handleClear);
    pasteBtn.addEventListener('click', handlePaste);
    copyJsonBtn.addEventListener('click', handleCopyJson);
    tryApiBtn.addEventListener('click', handleTryApi);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
            e.preventDefault();
            handleCopy();
        }
        if (e.key === 'Escape' && document.activeElement === inputTextarea) {
            handleClear();
        }
    });

    // Initialize
    inputCharCount.textContent = formatCharCount('');
    outputCharCount.textContent = formatCharCount('');
    if (!textParam) inputTextarea.focus();
});
