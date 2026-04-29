document.addEventListener("DOMContentLoaded", () => {
    // Initialize AOS Animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Typing Effect Script
    const typingElement = document.getElementById("typing-text");
    if (typingElement) {
        const textsToType = [
            "رعايتكم هي أولويتنا", 
            "أفضل رعاية طبية لعائلتك", 
            "نحن هنا من أجل صحتك"
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeWriter() {
            const currentText = textsToType[textIndex];
            
            if (isDeleting) {
                // Delete characters
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                // Type characters
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            // Set typing speed
            let typeSpeed = isDeleting ? 40 : 80;

            // If word is completely typed
            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000; // Wait 2 seconds before deleting
                isDeleting = true;
            } 
            // If word is completely deleted
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textsToType.length; // Move to next word
                typeSpeed = 500; // Wait half a second before typing next
            }

            setTimeout(typeWriter, typeSpeed);
        }

        setTimeout(typeWriter, 1000); // Start after 1s delay
    }
});