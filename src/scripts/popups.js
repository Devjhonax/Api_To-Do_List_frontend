const popAdd = document.getElementById("btnAdd");
const popDel = document.getElementById("btnDelete");
const popups = document.getElementById("popups");
const btnClose = document.querySelectorAll(".btnClose");
const inpAdd = document.getElementById("popupAdd");
const inpDel = document.getElementById("popupDel");
const inpUp = document.getElementById("popupUpdate");
const updatePop = document.querySelectorAll(".btnUp");
const list = document.getElementById("listTasks");
const btnUpdateTask = document.getElementById("upTask");

function getAddPopup() {
    popups.classList.toggle("offPopup");
    inpAdd.classList.remove("popupAdd");
}

function getDelPopup() {
    popups.classList.toggle("offPopup");
    inpDel.classList.remove("popupDel")
}

function getUpPopup() {
    popups.classList.toggle("offPopup");
    inpUp.classList.remove("popupUpdate")
}


function closePopups() {
    popups.classList.toggle("offPopup");

    if (!inpAdd.classList.contains("popupAdd")) {
        inpAdd.classList.add("popupAdd");
    }

    if (!inpDel.classList.contains("popupDel")) {
        inpDel.classList.add("popupDel");
    }

    if (!inpUp.classList.contains("popupUpdate")) {
        inpUp.classList.add("popupUpdate");
    }
}

popAdd.addEventListener("click", () => getAddPopup())

popDel.addEventListener('click', () => getDelPopup())

list.addEventListener("click", (event) => {
    if (event.target.classList.contains("btnUp")) {
        taskIdToUpdate = event.target.dataset.id;

        popups.classList.remove("offPopup");
        inpUp.classList.remove("popupUpdate");
    }
});


btnUpdateTask.addEventListener("click", () => {
    updateTaskStatus();
});

btnClose.forEach(btn => {
    btn.addEventListener("click", () => closePopups())
})

