document.getElementById("videoInput").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const video = document.getElementById("previewVideo");
        video.src = URL.createObjectURL(file);
    }
});

document.getElementById("analyzeBtn").addEventListener("click", function() {
    const resultBox = document.getElementById("resultBox");
    resultBox.innerHTML = "<p>Analyzing video... Please wait.</p>";

    // Simulate AI analysis delay
    setTimeout(() => {
        // For now, we randomly decide real/fake (replace with real ML model later)
        const isFake = Math.random() > 0.5;
        if (isFake) {
            resultBox.innerHTML = "<p style='color:red; font-weight:bold;'>⚠ This video is likely FAKE.</p>";
        } else {
            resultBox.innerHTML = "<p style='color:green; font-weight:bold;'>✔ This video appears to be REAL.</p>";
        }
    }, 2000);
});