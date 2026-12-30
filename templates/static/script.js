
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const placeholder = document.getElementById("placeholder");
const analyzeBtn = document.getElementById("analyzeBtn");
const message = document.getElementById("message");
const results = document.getElementById("results");

let selectedFile = null;

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        message.textContent = "Please select a valid image.";
        return;
    }

    selectedFile = file;

    const imageURL = URL.createObjectURL(file);

    preview.src = imageURL;
    preview.style.display = "block";
    placeholder.style.display = "none";

    analyzeBtn.disabled = false;

    message.textContent = "✓ Image selected successfully!";
    results.innerHTML = `
        <div class="result-empty">🔍</div>
        <h3>Ready for AI Analysis</h3>
        <p>Click Analyze Products to continue.</p>
    `;
});

analyzeBtn.addEventListener("click", async function () {

    if (!selectedFile) {
        message.textContent = "Please select an image first.";
        return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    message.textContent = "Sending image to the server...";

    try {

        const response = await fetch("/analyze", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }

        if (data.status === "pending") {
            message.textContent = data.message;
            results.innerHTML = `
                <div class="result-empty">📤</div>
                <h3>Image uploaded successfully</h3>
                <p>${data.message}</p>
            `;
        } else {
            message.textContent = data.message;
        }

    } catch (error) {

        message.textContent = error.message;

        results.innerHTML = `
            <div class="result-empty">⚠️</div>
            <h3>Unable to analyze image</h3>
            <p>${error.message}</p>
        `;

    } finally {

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "✦ Analyze Products";

    }
});
