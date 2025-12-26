async function translateText() {
    const text = document.getElementById("inputText").value.trim();
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (!text) {
        alert("Please enter text to translate");
        return;
    }

    const url = "https://google-translate113.p.rapidapi.com/api/v1/translator/text";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "X-RapidAPI-Key": "733b12db79msh90df8e22af40de1p14626ajsn725d3cdc0ff8",
                "X-RapidAPI-Host": "google-translate113.p.rapidapi.com"
            },
            body: JSON.stringify({
                from: source,
                to: target,
                text: text
            })
        });

        if (!response.ok) {
            throw new Error("Translation failed");
        }

        const data = await response.json();
        document.getElementById("outputText").value = data.trans;
    }
    catch (error) {
        alert(error.message);
        console.error(error);
    }
}
    