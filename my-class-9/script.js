const item = document.getElementById('item');
const addItemButton = document.getElementById('addItem');
const itemList = document.getElementById('itemList');

// Add Item on click
addItemButton.addEventListener('click', function() {
  addItem();
});

function addItem() {
    const itemValue = item.value.trim();
    if(itemValue === '') {
        alert('Please enter an item.');
        return;
    }
    if (itemValue !== '') {
        const listItem = document.createElement('li');
        listItem.textContent = itemValue;
        itemList.appendChild(listItem);
        item.value = '';

        // Add Delete button
        listItem.appendChild(createDeleteButton());

        // ✅ Add Edit button at the end
        listItem.appendChild(createEditButton());
    }
}

// Create Delete Button
function createDeleteButton() {
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.style.marginLeft = '10px';
    deleteButton.style.backgroundColor = '#ff4d4d';
    deleteButton.style.color = '#fff';
    deleteButton.style.border = 'none';
    deleteButton.style.padding = '5px 10px';
    deleteButton.style.cursor = 'pointer';
    deleteButton.addEventListener('click', function() {
        deleteItem(this.parentElement);
    });
    return deleteButton;
}

// Delete function
function deleteItem(listItem) {
    itemList.removeChild(listItem);
}

// ✅ Create Edit Button
function createEditButton() {
    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.style.marginLeft = '10px';
    editButton.style.backgroundColor = '#007bff';
    editButton.style.color = '#fff';
    editButton.style.border = 'none';
    editButton.style.padding = '5px 10px';
    editButton.style.cursor = 'pointer';

    editButton.addEventListener('click', function() {
        editItem(this.parentElement);
    });
    return editButton;
}

// Edit function
function editItem(listItem) {
    const currentText = listItem.firstChild.textContent;
    const newValue = prompt('Edit your item:', currentText);
    if (newValue !== null && newValue.trim() !== '') {
        listItem.firstChild.textContent = newValue.trim();
    }
}
