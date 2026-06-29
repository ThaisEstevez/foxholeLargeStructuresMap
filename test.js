async function loadJson() {
        try {
            const response = await fetch("/data/items.json");
            const data = await response.json();

            return data;
        } catch (error) {
            console.error("Error:", error);
        }
    }

$(document).ready(async function () {

    $(".hex-region").click(function () {

        const myJSON = await loadJson();
        const id = $(this).attr("id");
        const hex = myJSON.name;

        if (id == hex) {
            document.getElementById("title").innerHTML = myJSON.name;
        }

        const img = document.getElementById("miniMap");

        img.src = myJSON.src;
        img.alt = myJSON.alt;
    });

});