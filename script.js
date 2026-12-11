
// Function to initialize each comparison slider

function initComparison(box) {

    let handle = box.querySelector(".handle");

    let isDragging = false;


    // Function to update slider position

    function updatePosition(x) {

        let rect = box.getBoundingClientRect();

        let position =
            ((x - rect.left) / rect.width) * 100;


        // Keep slider between 0 and 100

        position = Math.max(0, Math.min(100, position));


        // Change CSS variable

        box.style.setProperty(
            "--position", position + "%"
        );


        // Update accessibility value

        handle.setAttribute(
            "aria-valuenow", Math.round(position)
        );

    }


    // Start dragging

    box.addEventListener("pointerdown", function(event) {

        isDragging = true;

        box.setPointerCapture(event.pointerId);

        updatePosition(event.clientX);

    });


    // Move slider

    box.addEventListener("pointermove", function(event) {

        if (isDragging) {

            updatePosition(event.clientX);

        }

    });


    // Stop dragging

    box.addEventListener("pointerup", function() {

        isDragging = false;

    });


    // Handle pointer cancellation

    box.addEventListener("pointercancel", function() {

        isDragging = false;

    });


    // Keyboard controls

    handle.addEventListener("keydown", function(event) {

        let value = Number(
            handle.getAttribute("aria-valuenow")
        );


        if (event.key === "ArrowRight") {

            value = Math.min(100, value + 2);

        }

        else if (event.key === "ArrowLeft") {

            value = Math.max(0, value - 2);

        }

        else if (event.key === "Home") {

            value = 0;

        }

        else if (event.key === "End") {

            value = 100;

        }

        else {

            return;

        }


        event.preventDefault();

        let rect = box.getBoundingClientRect();

        updatePosition(
            rect.left + (rect.width * value / 100)
        );

    });

}


// Select all comparison boxes

let comparisons = document.querySelectorAll(".comparison");


// Initialize each slider independently

comparisons.forEach(function(box) {

    initComparison(box);

});
