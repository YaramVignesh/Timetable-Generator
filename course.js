function createTable(){
    const subjects = parseInt(document.getElementById("numSubjects").value);
    const labs = parseInt(document.getElementById("numLabs").value);
    const total = subjects + labs;

    const container = document.getElementById("subjectTable");
    container.innerHTML = "";

    const table = document.createElement("table");
    table.className = "table-style";
    table.style.border = "1px solid black";   

    const head = table.insertRow();
    ["S.No","Subject", "Subject Code", "Faculty" ,"Type"].forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        head.appendChild(th);
    });

    for(let i = 0;i<total;i++){
        const row = table.insertRow();
        
        const snoCell = row.insertCell();
        snoCell.textContent = i + 1;

        for(let j =0;j<4;j++){
            const cell = row.insertCell();
            const input = document.createElement("input");
            input.className = "input-style";
            input.type = "text";
            if (j === 3) {
                input.placeholder = i < subjects ? "Subject" : "Lab";
            }
            cell.appendChild(input);
        }
    }
    document.getElementById("subjectTable").appendChild(table);
}