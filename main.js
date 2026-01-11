async function openApp() {
    const video = document.getElementById('camera-preview');
    const ui = document.getElementById('ui-overlay');

    try {
        // This MUST happen inside an 'onclick' function
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: "user" } 
        });
        
        video.srcObject = stream;
        video.style.display = "block";
        ui.style.display = "none";
        
        // This forces the hardware to wake up
        await video.play();
        
    } catch (err) {
        alert("Camera Error: " + err.message);
    }
}
