async function loadJson() {
    try {
        const response = await fetch("/structures.json");
        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}

$(document).ready(async function () {

    $("#hexForm").change(async function () {

        const myJSON = await loadJson();

        const name = $(this).val();
        const hex = myJSON.hexes.find(h => h.hex === name);

        console.log(name);

        if (name == hex.hex) {

            $(".miniMapHex").fadeIn(300);

            const image = document.getElementById("miniMapHex");

            image.src = hex.img;
            image.alt = hex.alt;
        }

    });

});