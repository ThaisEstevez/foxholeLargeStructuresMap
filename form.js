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

        //Store the coordinates
        structurePosition = [
            `${y.toFixed(2)}%`,
            `${x.toFixed(2)}%`
        ];

        console.log(structurePosition);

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

    $(document).ready(function () {

        // Stores all the screenshots
        let uploadedFiles = [];


        function updateScreenshotsText() {
            const text = document.getElementById("screenshotsText");

            text.hidden = uploadedFiles.length > 0;
        }


        // Open file explorer when clicking the box
        $("#dropZone").on("click", function (e) {
            if ($(e.target).closest("#fileList").length) {
                return;
            }
            $("#screenshots").trigger("click");

            //Hides text when there's an image
            const text = document.getElementById("screenshotsText");

            
        });


        // Selected files from explorer
        $("#screenshots").on("change", function () {
            addFiles(this.files);

            // Allows selecting the same file
            this.value = "";
        });


        // Dragging over the drop zone
        $("#dropZone").on("dragover", function (e) {

            //Allows drop files
            e.preventDefault();

            $(this).addClass("dragover");

        });


        // Leaving the drop zone
        $("#dropZone").on("dragleave", function () {

            $(this).removeClass("dragover");

        });


        // Dropping files
        $("#dropZone").on("drop", function (e) {

            e.preventDefault();

            $(this).removeClass("dragover");

            addFiles(e.originalEvent.dataTransfer.files);

            const text = document.getElementById("screenshotsText");

            

        });


        // Pasting screenshots (Ctrl + V)
        $(document).on("paste", function (e) {

            const items = e.originalEvent.clipboardData.items;

            //Go through items in clipboard
            for (const item of items) {

                //Make sure is an image
                if (item.type.startsWith("image")) {

                    //Convert to file
                    const file = item.getAsFile();

                    addFiles([file]);

                    const text = document.getElementById("screenshotsText");

                    

                }

            }

        });


        // Add files to array
        function addFiles(files) {

            //Go through all the files
            for (const file of files) {

                // Only images
                if (!file.type.startsWith("image/"))
                    continue;

                //Fill the array
                uploadedFiles.push(file);

            }

            renderFiles();
            updateScreenshotsText();
        }


        // Preview images
        function renderFiles() {

            $("#fileList").empty();

            //Loop through the images
            uploadedFiles.forEach((file, index) => {

                //temporary url 
                const preview = URL.createObjectURL(file);

                //adds at the end: creates a container, display the preview  and the name of the file and remove option
                $("#fileList").append(`

                <div class="file">

                    <img src="${preview}" class="preview">

                    <span>${file.name}</span>

                    <button class="removeFile" data-index="${index}">
                        Remove
                    </button>

                </div>
            `);

            });

        }


        // Remove a file
        $(document).on("click", ".removeFile", function () {

            const index = $(this).data("index");

            uploadedFiles.splice(index, 1);

            updateScreenshotsText();
            renderFiles();

        });

    });
});