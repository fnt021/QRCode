document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('qr-text');
    const fileNameInput = document.getElementById('file-name');
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const qrContainer = document.getElementById('qrcode');
    const placeholderText = document.getElementById('qr-placeholder');

    let currentQrCode = null;

    function generateQRCode() {
        const text = textInput.value.trim();
        
        if (!text) {
            alert('Por favor, insira um texto ou link para gerar o QR Code.');
            textInput.focus();
            return;
        }

        // Clear previous QR code
        qrContainer.innerHTML = '';
        qrContainer.classList.remove('show');
        placeholderText.style.opacity = '1';
        downloadBtn.disabled = true;

        // Create new QR Code
        currentQrCode = new QRCode(qrContainer, {
            text: text,
            width: 200,
            height: 200,
            colorDark : "#000000",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.H
        });

        // Add animations and reveal
        setTimeout(() => {
            placeholderText.style.opacity = '0';
            qrContainer.classList.add('show');
            downloadBtn.disabled = false;
        }, 100); // Small delay to allow rendering
    }

    function downloadQRCode() {
        // qrcode.js generates either a canvas or an img depending on browser support
        const canvas = qrContainer.querySelector('canvas');
        const img = qrContainer.querySelector('img');
        
        let dataUrl = '';

        if (canvas) {
            dataUrl = canvas.toDataURL("image/png");
        } else if (img) {
            dataUrl = img.src;
        } else {
            alert("Erro ao tentar baixar o QR Code.");
            return;
        }

        // Determine filename
        let filename = fileNameInput.value.trim();
        if (!filename) {
            filename = 'qrcode';
        }
        if (!filename.endsWith('.png')) {
            filename += '.png';
        }

        // Create dummy link to trigger download
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    generateBtn.addEventListener('click', generateQRCode);
    downloadBtn.addEventListener('click', downloadQRCode);

    // Allow Enter key to trigger generation
    textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateQRCode();
        }
    });
});
