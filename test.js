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

    const myJSON = await loadJson();



    const listIcon = [];

    for (let i = 0; i < myJSON.structures.length; i++) {
        const type = myJSON.structures[i].type;
        const icon = myJSON.globalIcon.find(g => g.name === type);

        if (!icon) continue;
        if (listIcon.includes(icon)) continue;

        listIcon.push(icon);
    }

    // SORT FIRST
    listIcon.sort((a, b) => a.name.localeCompare(b.name));

    for (let i = 0; i < listIcon.length; i++) {

        const icon = listIcon[i];
        const type = icon.name;

        let image = document.createElement("img");

        image.src = icon.src;
        image.alt = icon.alt;
        image.classList.add("globalIcon");

        image.id = myJSON.hex + "-" + type;

        globalIcons.appendChild(image);
    }

    let i = 0;
    const icon = myJSON.globalIcon[i];
    const type = listIcon[0].name;

    switch (listIcon.length) {

        case 1:
            i = 0;
            document.getElementById(myJSON.hex + "-" + type).style.top = myJSON.positionGlobalIcon[0][0];
            document.getElementById(myJSON.hex + "-" + type).style.left = myJSON.positionGlobalIcon[0][1];
            break;

        case 2:
            for (let i = 0; i < listIcon.length; i++) {

                const type = listIcon[i].name;
                const img = document.getElementById(myJSON.hex + "-" + type);

                if (!img) continue;

                img.style.top = myJSON.positionGlobalIcon[i + 1][0];
                img.style.left = myJSON.positionGlobalIcon[i + 1][1];
            }
            break;
        case 3:
            for (let i = 0; i < listIcon.length; i++) {

                const type = listIcon[i].name;
                const img = document.getElementById(myJSON.hex + "-" + type);

                if (!img) continue;

                img.style.top = myJSON.positionGlobalIcon[i + 1][0];
                img.style.left = myJSON.positionGlobalIcon[i + 1][1];
            }
            break;
        case 4:
            for (let i = 0; i < listIcon.length; i++) {

                const type = listIcon[i].name;
                const img = document.getElementById(myJSON.hex + "-" + type);

                if (!img) continue;

                img.style.top = myJSON.positionGlobalIcon[i + 1][0];
                img.style.left = myJSON.positionGlobalIcon[i + 1][1];
            }
            break;
        case 5:
            for (let i = 0; i < listIcon.length; i++) {

                const type = listIcon[i].name;
                const img = document.getElementById(myJSON.hex + "-" + type);

                if (!img) continue;

                img.style.top = myJSON.positionGlobalIcon[i + 1][0];
                img.style.left = myJSON.positionGlobalIcon[i + 1][1];
            }
            break;

    }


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

            document.documentElement.style.setProperty('--primary-color', myJSON.color);

            document.documentElement.style.setProperty('--top', myJSON.position[0]);
            document.documentElement.style.setProperty('--left', myJSON.position[1]);

        }

    });

    $(document).on("click", ".close-btn", function () {

        $(this).parent().hide();

    });



});