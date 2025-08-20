function createFacultyTable() {
    const count = parseInt(document.getElementById("facultyCount").value);
    const container = document.getElementById("facultyTable");
    container.innerHTML = "";

    const table = document.createElement("table");
    table.className = "table-style";


    const head = table.insertRow();
    ["S.No", "Name", "ID", "Phone No", "Department", "Subject"].forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        head.appendChild(th);
    });

    for (let i = 0; i < count; i++) {
        const row = table.insertRow();

        const snoCell = row.insertCell();
        snoCell.textContent = i + 1;

        for (let j = 0; j < 5; j++) {
            const cell = row.insertCell();
            const input = document.createElement("input");
            input.className = "input-style";
            input.type = (j === 2) ? "tel" : "text";
            cell.appendChild(input);
        }
    }

    container.appendChild(table);
}
