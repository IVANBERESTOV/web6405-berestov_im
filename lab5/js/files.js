const FILES_URL = "http://localhost:8888/files";
const UPDATE_INTERVAL_MS = 300000;

const filesTableBody = document.getElementById("filesTableBody");

function renderFiles(files) {
    filesTableBody.innerHTML = "";

    files.forEach((file) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="table__col table__col_name">${file.name}</td>
            <td class="table__col table__col_size">${file.size}</td>
            <td class="table__col table__col_date">${file.date}</td>
            <td class="table__col table__col_action"><a href="#" class="table__link">Скачать</a></td>
        `;
        filesTableBody.appendChild(row);
    });
}

function renderError(message) {
    filesTableBody.innerHTML = `
        <tr>
            <td class="table__col" colspan="4">${message}</td>
        </tr>
    `;
}

async function loadFiles() {
    try {
        const response = await fetch(FILES_URL);

        if (!response.ok) {
            throw new Error(`Ошибка загрузки данных: ${response.status}`);
        }

        const result = await response.json();
        renderFiles(result.data);
    } catch (error) {
        renderError(`Не удалось загрузить список файлов (${error.message})`);
    }
}

loadFiles();
setInterval(loadFiles, UPDATE_INTERVAL_MS);
