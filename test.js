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

    let currentScreenshots = [];
    let currentSlide = 0;

    $(".hide").hide();
    $(".screenshots").hide();
    $(".bigScreenshot").hide();

    const myJSON = await loadJson();

    function showSlide() {

        const container = document.querySelector(".screenshots-img");

        container.innerHTML = "";

        if (currentScreenshots.length === 0) {

            const p = document.createElement("p");
            p.textContent = "No screenshots available";
            container.appendChild(p);

            $("#prevSlide").hide();
            $("#nextSlide").hide();
            $("#slideDots").hide();
            $("#bigSlideDots").hide();

            return;
        } else {
            $("#prevSlide").show();
            $("#nextSlide").show();
            $("#slideDots").show();
            $("#bigSlideDots").show();

        }

        const img = document.createElement("img");

        img.src = currentScreenshots[currentSlide];
        img.className = "screenshot";

        container.appendChild(img);

        showDots("slideDots");
        showDots("bigSlideDots");

    }

    function showDots(id) {

        const dots = document.getElementById(id);

        dots.innerHTML = "";

        if (currentScreenshots.length <= 1) {
            return;
        }

        for (let i = 0; i < currentScreenshots.length; i++) {

            const dot = document.createElement("span");
            dot.className = "dot";

            if (i === currentSlide) {
                dot.classList.add("active");
            }

            dot.dataset.index = i;

            dots.appendChild(dot);
        }
    }

    function showBigSlide() {

        const img = document.getElementById("bigScreenshotImg");

        img.src = currentScreenshots[currentSlide];

    }

    //Get global icons on the map
    for (const hex of myJSON.hexes) {

        //Array to keep icons 
        const listIcon = [];

        //Loop throught strucures
        for (let i = 0; i < hex.structures.length; i++) {

            //Get the type of structures in hex
            const type = hex.structures[i].type;

            //Compares global icons with strucutres in hex
            const icon = myJSON.globalIcons.find(g => g.name === type);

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
            image.id = hex.hex + "-" + type;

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
                const img = document.getElementById(hex.hex + "-" + type);

                //If doesnt match, continue
                if (!img) continue;

                //Get position from layout
                const posIndex = layout[i];

                //Assign position to img
                img.style.top = hex.positionGlobalIcon[posIndex][0];
                img.style.left = hex.positionGlobalIcon[posIndex][1];
            }
        }
    }

    //Show-hide hex minimap on click
    $(".hex-region").click(async function () {

        const myJSON = await loadJson();
        const id = $(this).attr("id");

        const miniMapHex = document.getElementById("miniMapHex");

        const hex = myJSON.hexes.find(h => h.hex === id);

        if (!hex) return;

        $(".hide").fadeIn(300);

        document.getElementById("title").innerHTML = hex.name;

        const image = document.getElementById("miniMap");

        image.src = hex.img;
        image.alt = hex.alt;

        //Mini map position
        miniMapHex.style.top = hex.position[0][0];
        miniMapHex.style.left = hex.position[0][1];


        //Get container for icons inside mini map
        const container = document.getElementById("miniMapContainer");

        // Remove old icons
        container.querySelectorAll(".miniMapIcon").forEach(icon => icon.remove());

        for (let i = 0; i < hex.structures.length; i++) {

            const structure = hex.structures[i];

            const icon = myJSON.globalIcons.find(g => g.name === structure.type);

            if (!icon) continue;

            const img = document.createElement("img");

            img.src = icon.src;
            img.alt = icon.alt;
            img.className = "miniMapIcon";
            img.dataset.index = i;
            img.dataset.hex = hex.hex;

            img.style.top = structure.location[0];
            img.style.left = structure.location[1];

            container.appendChild(img);

        }

    });


    //Show screenshots div
    $(document).on("click", ".miniMapIcon", function () {

        const hexName = this.dataset.hex;
        const index = Number(this.dataset.index);

        const screenshots = document.getElementById("screenshots");
        const miniMapHex = document.getElementById("miniMapHex");

        const prevSlide = document.getElementById("prevSlide");
        const nextSlide = document.getElementById("nextSlide");


        const hex = myJSON.hexes.find(h => h.hex === hexName);

        const structure = hex.structures[index];

        currentScreenshots = structure.screenshots;
        currentSlide = 0;


        $(".screenshots-img").empty();

        showSlide();


        $(".screenshots").fadeIn(300);

        //Position of mini map and screenshots
        screenshots.style.top = hex.position[2][0];
        screenshots.style.left = hex.position[2][1];

        miniMapHex.style.top = hex.position[1][0];
        miniMapHex.style.left = hex.position[1][1];


    });

    //Previous screenshot
    $("#prevSlide").click(function () {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = currentScreenshots.length - 1;
        }

        showSlide();

    });

    //Next screenshot
    $("#nextSlide").click(function () {

        currentSlide++;

        if (currentSlide >= currentScreenshots.length) {
            currentSlide = 0;
        }

        showSlide();

    });

    //Move screenshots with dots
    $(document).on("click", ".dot", function () {

        currentSlide = Number(this.dataset.index);

        showSlide();
        showBigSlide();

    });

    //Make screenshot big with slider
    $(document).on("click", ".screenshot", function () {

        showBigSlide();

        $("#bigScreenshot").fadeIn(300);

    });

    //Arrows to go prev and next screenshot on big 
    $("#bigNext").click(function () {

        currentSlide++;

        if (currentSlide >= currentScreenshots.length) {
            currentSlide = 0;
        }

        showBigSlide();
        showSlide();

    });

    $("#bigPrev").click(function () {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = currentScreenshots.length - 1;
        }

        showBigSlide();
        showSlide();

    });

    //Buttons to close divs
    $(document).on("click", ".close-btn", function () {

        $(this).parent().hide();
        $(".screenshots").hide();
        $(".bigScreenshot").hide();

    });

    $(document).on("click", ".close-btn-screenshots", function () {

        $(this).parent().hide();

    });

    $(document).on("click", ".close-btn-bigScreenshot", function () {
        $(this).parent().hide();
    });





});