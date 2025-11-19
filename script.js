const token = document.getElementById("token");
const inputTxt = document.getElementById("input")
const image = document.getElementById("image")
const button = document.getElementById("btn")


async function query() {
    image.src = "/loading.gif"
    const response = await fetch(
        "https://api-inference.huggingface.co/models/ZB-Tech/Text-to-Image",
        {
            headers: { Authorization: `Bearer ${token}` },
            method: "POST",
            body: JSON.stringify({ "inputs": inputTxt.value }),
        }
    );
    const result = await response.blob();
    return result;
}

button.addEventListener('click', async function () {
    const response = await query();
    if (response) {
        const objectURL = URL.createObjectURL(response);
        image.src = objectURL
    }

});
























































































