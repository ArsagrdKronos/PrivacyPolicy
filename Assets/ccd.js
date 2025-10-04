document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    // Nic się nie wyświetla
});

// Blokada klawiszy deweloperskich
document.addEventListener('keydown', function(e) {
    // F12
    if (e.keyCode === 123) {
        e.preventDefault();
        return false;
    }
    // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
    if (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) {
        e.preventDefault();
        return false;
    }
    // Ctrl+U
    if (e.ctrlKey && e.key.toUpperCase() === 'U') {
        e.preventDefault();
        return false;
    }
    // Ctrl+S (blokada zapisu strony)
    if (e.ctrlKey && e.key.toUpperCase() === 'S') {
        e.preventDefault();
        return false;
    }
    // Ctrl+Shift+K (Firefox konsola)
    if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'K') {
        e.preventDefault();
        return false;
    }
});