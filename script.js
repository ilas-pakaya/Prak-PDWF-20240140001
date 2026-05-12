document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.querySelector('.generate-btn');
    const registrationForm = document.getElementById('registrationForm');

    const classButtons = document.querySelectorAll('.class-buttons button');
    classButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            classButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    generateBtn.addEventListener('click', function(e) {
        e.preventDefault(); 

        if (typeof html2canvas === 'undefined') {
            alert("Error: Library html2canvas belum siap. Pastikan ada koneksi internet.");
            return;
        }

        const nameInput = document.querySelector('input[placeholder="Enter full name"]').value || "KAKONOOMOIDE";
        const dobInput = document.querySelector('input[type="date"]').value || "2000-01-01";
        const genderInput = document.querySelector('select').value || "UNKNOWN";
        const heightInput = document.querySelector('input[placeholder="Enter height (cm)"]').value || "0";
        const classActive = document.querySelector('.class-buttons button.active').textContent;

        document.getElementById('out-name').textContent = nameInput.toUpperCase();
        document.getElementById('out-dob').textContent = dobInput;
        document.getElementById('out-gender').textContent = genderInput.toUpperCase();
        document.getElementById('out-height').textContent = heightInput + " CM";
        document.getElementById('out-class').textContent = classActive;

        const originalText = generateBtn.textContent;
        generateBtn.textContent = "⌛ PROCESSING...";
        generateBtn.style.opacity = "0.7";

        const target = document.querySelector("#capture-area .physical-card");
        
        html2canvas(target, {
            scale: 2, 
            useCORS: true,
            backgroundColor: "#ffffff"
        }).then(canvas => {
            try {
                const imgData = canvas.toDataURL("image/png");
                const link = document.createElement('a');
                link.href = imgData;
                link.download = `ID_CARD_${nameInput.replace(/\s+/g, '_')}.png`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } catch (err) {
                console.error("Download error:", err);
                alert("Gagal mengunduh. Pastikan menggunakan Chrome/Edge dan Live Server.");
            }
        }).finally(() => {
            generateBtn.textContent = originalText;
            generateBtn.style.opacity = "1";
        });
    });
});