async function loadJson() {
    try {
        const response = await fetch("/structures.json");
        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}

//Get global icons on the map
$(document).ready(async function () {

    $(".hide").hide();

    const myJSON = await loadJson();

    //Array to keep icons 
    const listIcon = [];

    //Loop throught strucures
    for (let i = 0; i < myJSON.structures.length; i++) {

        //Get the type of structures in hex
        const type = myJSON.structures[i].type;

        //Compares global icons with strucutres in hex
        const icon = myJSON.globalIcon.find(g => g.name === type);

        //If it doesnt match, continue
        if (!icon) continue;

        //If it already exists, continue (no same icons)
        if (listIcon.includes(icon)) continue;

        //Add icon to array
        listIcon.push(icon);
    }

    //Sort array (same order always)
    listIcon.sort((a, b) => a.name.localeCompare(b.name));

    //Loop throught strucutres in hex
    for (let i = 0; i < listIcon.length; i++) {

        //Get the icon from array
        const icon = listIcon[i];

        //Get the name
        const type = icon.name;

        //Create img element
        let image = document.createElement("img");

        //Assign src and alt
        image.src = icon.src;
        image.alt = icon.alt;

        //Add class for style CSS
        image.classList.add("globalIcon");

        //Get id for position later
        image.id = myJSON.hex + "-" + type;

        //Add imgs to globalIcons div
        globalIcons.appendChild(image);
    }

    //Asign positions depending on how many icons
    const layouts = {
        1: [0],
        2: [1, 2],
        3: [3, 0, 4],
        4: [3, 0, 4, 5],
        5: [3, 0, 4, 6, 7]
    };

    //Layout depends on array length
    const layout = layouts[listIcon.length];

    //No more than 5 in array
    if (layout) {

        //Loop throught icons array
        for (let i = 0; i < listIcon.length; i++) {

            //Get type of icon
            const type = listIcon[i].name;

            //Find correct img with id
            const img = document.getElementById(myJSON.hex + "-" + type);

            //If doesnt match, continue
            if (!img) continue;

            //Get position from layout
            const posIndex = layout[i];

            //Assign position to img
            img.style.top = myJSON.positionGlobalIcon[posIndex][0];
            img.style.left = myJSON.positionGlobalIcon[posIndex][1];
        }
    }

    //Show-hide hex minimap on click
    $(".hex-region").click(async function () {

        const myJSON = await loadJson();
        const id = $(this).attr("id");
        const hex = myJSON.hex;

        if (id == hex) {

            $(".hide").fadeIn(300);

            document.getElementById("title").innerHTML = myJSON.name;

            const image = document.getElementById("miniMap");

            image.src = myJSON.img;
            image.alt = myJSON.alt;

            document.documentElement.style.setProperty('--top', myJSON.position[0]);
            document.documentElement.style.setProperty('--left', myJSON.position[1]);
        }
    });

    $("#hexForm").change(async function () {

        $(".miniMapContainer").hide();

        const myJSON = await loadJson();
        const id = $(this).val();

        const hex = myJSON.hex.find(h => h.hex === id);

        if (!hex) return;

        $(".miniMapContainer").fadeIn(300);

        const image = document.getElementById("miniMapHex");

        image.src = hex.img;
        image.alt = hex.alt;

    });

    //Button to close hex minimap
    $(document).on("click", ".close-btn", function () {

        $(this).parent().hide();

    });



});