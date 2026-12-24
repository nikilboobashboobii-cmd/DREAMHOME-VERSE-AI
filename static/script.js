
const designForm = document.getElementById("designForm");
const resultBox = document.getElementById("result");

designForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const description = document.getElementById("description").value;
    const houseType = document.getElementById("houseType").value;
    const floors = document.getElementById("floors").value;
    const budget = document.getElementById("budget").value;

    resultBox.innerHTML = "<h3>Processing...</h3><p>Please wait.</p>";

    try {

        const response = await fetch("/generate-design", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                description: description,
                houseType: houseType,
                floors: floors,
                budget: budget
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Something went wrong.");
        }

        resultBox.innerHTML = `
            <h3>Dream Home Details</h3>
            <p><strong>Description:</strong> ${escapeHTML(data.description)}</p>
            <p><strong>House Type:</strong> ${escapeHTML(data.house_type)}</p>
            <p><strong>Floors:</strong> ${escapeHTML(data.floors)}</p>
            <p><strong>Budget:</strong> ${escapeHTML(data.budget)}</p>
            <p style="color:#d6ad60;">${escapeHTML(data.message)}</p>
        `;

    } catch (error) {

        resultBox.innerHTML = `
            <h3>Error</h3>
            <p>${escapeHTML(error.message)}</p>
        `;

    }

});

function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}
