const days = [
    { name: 'Lunes', date: '2 de Marzo', shifts: 1 },
    { name: 'Martes', date: '3 de Marzo', shifts: 1 },
    { name: 'Miércoles', date: '4 de Marzo', shifts: 2 },
    { name: 'Jueves', date: '5 de Marzo', shifts: 1 },
    { name: 'Viernes', date: '6 de Marzo', shifts: 2 },
    { name: 'Domingo', date: '8 de Marzo', shifts: 1 }
];

let selectedTerritory = null;
let activeDayIndex = null;
let activeShiftIndex = null;

const grid = document.getElementById('grid-schedule');
const modal = document.getElementById('modal-select');

// Generar Cards
function init() {
    const gridHtml = days.map((day, dIdx) => {
        let buttons = '';
        for(let s = 0; s < day.shifts; s++) {
            buttons += `
                <div class="shift-slot" id="slot-${dIdx}-${s}">
                    <button class="btn-add" onclick="openModal(${dIdx}, ${s})">+</button>
                    <p style="font-size: 10px; color: #888">Añadir Territorio</p>
                </div>`;
        }
        return `
            <div class="day-card">
                <div>
                    <h3>${day.name}</h3>
                    <span class="date">${day.date}</span>
                </div>
                ${buttons}
            </div>`;
    }).join('');
    document.getElementById('capture-area').innerHTML = gridHtml;

    // Generar 36 territorios en el modal
    const territoryGrid = document.getElementById('territory-options');
    for(let i = 1; i <= 36; i++) {
        const div = document.createElement('div');
        div.className = 't-option';
        div.innerText = i;
        div.onclick = () => selectTerritory(i, div);
        territoryGrid.appendChild(div);
    }
}

function openModal(dayIdx, shiftIdx) {
    activeDayIndex = dayIdx;
    activeShiftIndex = shiftIdx;
    document.getElementById('modal-day-name').innerText = days[dayIdx].name;
    modal.style.display = 'flex';
}

function selectTerritory(num, el) {
    document.querySelectorAll('.t-option').forEach(opt => opt.classList.remove('selected'));
    el.classList.add('selected');
    selectedTerritory = num;
    document.getElementById('assign-confirm').disabled = false;
}

document.getElementById('assign-confirm').onclick = () => {
    const slot = document.getElementById(`slot-${activeDayIndex}-${activeShiftIndex}`);
    slot.innerHTML = `<div class="territory-badge">${selectedTerritory}</div><p style="font-size: 10px; color: #4caf50">Asignado</p>`;
    closeModal();
};

function closeModal() {
    modal.style.display = 'none';
    selectedTerritory = null;
    document.getElementById('assign-confirm').disabled = true;
}

// Lógica para exportar imagen
document.getElementById('share-btn').onclick = () => {
    const area = document.getElementById('capture-area');
    html2canvas(area, { backgroundColor: '#f0f4f8', scale: 2 }).then(canvas => {
        const link = document.createElement('a');
        link.download = `Programacion_Semanal.png`;
        link.href = canvas.toDataURL();
        link.click();
    });
};

document.querySelector('.close-btn').onclick = closeModal;

init();