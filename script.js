
const MODEL_URL = "./";
let model;

async function loadModel() {
    try {
        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        console.log("AI Model Loaded!");
        document.getElementById("result").innerText =
            "AI Model Ready! Upload an image.";
    } catch (error) {
        console.error("Model loading failed:", error);
    }
}

async function predictImage(event) {
    const file = event.target.files[0];

    if (!file || !model) return;

    const image = document.createElement("img");
    image.src = window.URL.createObjectURL(file);

    image.onload = async function () {
        const preview = document.getElementById("preview");
        preview.innerHTML = "";
        preview.appendChild(image);

        const predictions = await model.predict(image);

        predictions.sort(
            (a, b) => b.probability - a.probability
        );

        document.getElementById("result").innerText =
            "AI Prediction: " +
            predictions[0].className +
            " (" +
            (predictions[0].probability * 100).toFixed(1) +
            "%)";
    };
}

document.getElementById("imageUpload").addEventListener(
    "change",
    predictImage
);

loadModel();
