document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById('logoTrack');
    
    if (track) {
        // 1. Handle Infinite Loop by cloning content
        const originalContent = track.innerHTML;
        track.innerHTML = originalContent + originalContent;

        // 2. Dynamic Shadow Logic (Optional JS approach)
        // This ensures the section below the hero always has that "lifted" look
        const schoolsSection = document.querySelector('.schools-section');
        schoolsSection.style.boxShadow = "inset 0 25px 30px -20px rgba(0,0,0,0.15)";
    }
});

const form = document.getElementById('subscriptionForm');
const inputs = form.querySelectorAll('input[required]');

inputs.forEach(input => {
    input.addEventListener('input', () => {
        const errorMsg = document.getElementById(`${input.id}Error`);
        if (input.value.trim() !== "") {
            errorMsg.classList.remove('active');
        }
    });
});

form.addEventListener('submit', (e) => {
    let isValid = true;
    inputs.forEach(input => {
        const errorMsg = document.getElementById(`${input.id}Error`);
        if (input.value.trim() === "") {
            errorMsg.classList.add('active');
            isValid = false;
        }
    });
    if (!isValid) e.preventDefault();
});



