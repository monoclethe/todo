const itemDateNew = document.getElementById("item-date-new");
const itemNameNew = document.getElementById("item-name-new");
const itemTimeNew = document.getElementById("item-time-new");
const newItemSubmit = document.getElementById("new-item-submit");

const tableEditable = document.getElementById("table-editable");

const colors = {
    "red": "lightcoral",
    "orange": "orange",
    "yellow": "yellow",
    "green": "greenyellow",
    "blue": "lightblue",
    "purple": "violet",
    "white": "white"
}
const colorOptions = ["red", "orange", "yellow", "green", "blue", "purple", "white"];
var activeColor = "white";

function addItem (name, time, color, index) {
    tableEditable.innerHTML += `<tr><td style=\"color: ${colors[color]};\">${name}</td><td>${time}</td><td><input type=\"checkbox\" id=\"check-${index}\" onclick=\"checkOff(event)\"></td><td><button id=\"up-${index}\" onclick=\"moveUp(event)\">↑</button></td><td><button id=\"down-${index}\" onclick=\"moveDown(event)\">↓</button></td></tr>`;
}

var items = [];

//list button functionality
function checkOff(event) {
    itemRemove(items, event.target.id.slice(6));
    makeList();
}
function moveUp(event) {
    itemUp(items, event.target.id.slice(3));
    makeList();
}
function moveDown(event) {
    itemDown(items, event.target.id.slice(5));
    makeList();
}

//color selection functionality
function colorClick(event) {
    let color = event.target.id.slice(5);
    document.getElementById(`item-${activeColor}`).style.borderColor = "white";
    activeColor = color;
    document.getElementById(`item-${color}`).style.borderColor = "black";
}
for (let color of colorOptions) {
    document.getElementById(`item-${color}`).onclick = colorClick;
}

//form handling
newItemSubmit.onclick = () => {
    let dueTime = new Date(`${itemDateNew.value}T${itemTimeNew.value}`);
    items.push([itemNameNew.value, activeColor, dueTime.getTime()]);
    itemNameNew.value = "";
    itemDateNew.value = "";
    itemTimeNew.value = "";
    document.getElementById(`item-${activeColor}`).style.borderColor = "white";
    activeColor = "white";
    document.getElementById(`item-${activeColor}`).style.borderColor = "black";
    makeList();
    save();
}

//List setup
function makeList() {
    tableEditable.innerHTML = "";
    let i = 0;
    for (let item of items) {
        let addedTime = new Date(item[2]);
        let dayHalf = "AM";
        if (addedTime.getHours() > 12) {
            dayHalf = "PM";
        }
        addItem(item[0], `${("00" + addedTime.getMonth()).slice(-2)}/${("00" + addedTime.getDay()).slice(-2)}/${addedTime.getFullYear()} ${("00" + addedTime.getHours() % 12).slice(-2)}:${("00" + addedTime.getMinutes()).slice(-2)} ${dayHalf}`, item[1], i);
        i++;
    }
}

//Item manipulation
function itemUp(arr, index) {
    if (index > 0) {
        [arr[index], arr[index - 1]] = [arr[index - 1], arr[index]];
    }
    save();
}
function itemDown(arr, index) {
    if (index < arr.length - 1) {
        [arr[index], arr[parseInt(index) + 1]] = [arr[parseInt(index) + 1], arr[index]];
    }
    save();
}
function itemRemove(arr, index) {
    arr.splice(index, 1);
    save();
}

//cookie handling
function save() {
    let date = new Date();
    date.setTime(date.getTime() + (365 * 24 * 60 * 60 * 1000));
    document.cookie = `savedList=${items.toString()}; expires=${date.toUTCString}`;
}
function load() {
    if (document.cookie != "savedList=" && document.cookie != "") {
        let cookie = document.cookie.toString().slice(10).split(",");
        console.log(cookie);
        let finalList = [];
        for (let i = 0; i < cookie.length; i += 3) {
            finalList.push([cookie[i], cookie[i + 1], parseInt(cookie[i + 2])]);
        }
        items = finalList;
    }
}
load();
makeList();