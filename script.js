
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const itemList = document.getElementById('itemList');
const clearBtn = document.getElementById('clearBtn');
const itemCount = document.getElementById('itemCount');


const updateCounter = () => {
    const total = itemList.children.length;
    itemCount.textContent = `Total Items: ${total}`;
};


addBtn.addEventListener('click', () => {
    const text = itemInput.value.trim();

    if (text === "") {
        alert("Item cannot be empty");
        return;
    }

    const li = document.createElement('li');
    li.textContent = text;
    itemList.appendChild(li);

    itemInput.value = ""; 
    updateCounter();
});


itemList.addEventListener('click', (event) => {

    if (event.target.tagName === 'LI') {
        event.target.remove();
        updateCounter();
    }
});


itemList.addEventListener('dblclick', (event) => {
    if (event.target.tagName === 'LI') {
        event.target.classList.toggle('completed');
    }
});


clearBtn.addEventListener('click', () => {
    itemList.innerHTML = "";
    updateCounter();
});