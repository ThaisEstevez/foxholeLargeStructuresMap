async function loadJson() {
    try {
        const response = await fetch("/structures.json");
        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}

//Variable to store the user's click on the mini map
let structurePosition = null;

$(document).ready(async function () {


    //Open mini map on form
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


    //Gets the hex options from the json
    $(document).ready(async function () {

        const myJSON = await loadJson();

        const select = $("#hexForm");

        for (const hex of myJSON.hexes) {

            select.append(
                $("<option>", {
                    value: hex.hex,
                    text: hex.name
                })
            );

        }

    });

    //Gets the click from the user on the minimap
    $("#miniMapHex").click(function (e) {

        //Gets size of the mini map
        const rect = this.getBoundingClientRect();

        //Calculates the percentage of the click on the mini map
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        //Two decimals
        structurePosition = [
            `${y.toFixed(2)}%`,
            `${x.toFixed(2)}%`
        ];

        

    });

    //Send structure type and position inside the hex
    document.getElementById("formContent").addEventListener("submit", async function (event) {
        event.preventDefault();

        const myJSON = await loadJson();

        const name = document.getElementById("hexForm").value;
        const type = document.getElementById("structureForm").value;
        const hex = myJSON.hexes.find(h => h.hex === name);

        if (name == hex.hex) {

            hex.structures.push({
                type: type,
                location: structurePosition
            });

        }

        console.log(hex);

    });
});