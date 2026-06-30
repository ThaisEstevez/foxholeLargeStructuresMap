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

    $(".hide").hide();

    $(".hex-region").click(async function () {

        const myJSON = await loadJson();
        const id = $(this).attr("id");
        const hex = myJSON.hex;

        if (id == hex) {

            $(".hide").fadeIn(300);

            document.getElementById("title").innerHTML = myJSON.name;

            const image = document.getElementById("miniMap");

            image.src = myJSON.img;

        }

    });

    $(document).on("click", ".close-btn", function () {

        $(this).parent().hide();

    });

});