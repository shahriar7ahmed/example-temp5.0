// API URL
const API = 'http://localhost:3000/accounts';

// Load accounts when page loads
window.onload = function () {
    loadAccounts();
};

// GET - Load all accounts
async function loadAccounts() {
    try {
        const response = await fetch(API);
        const accounts = await response.json();

        const table = document.getElementById('accounts-table');
        table.innerHTML = '';

        accounts.forEach(account => {
            const row = `
        <tr class="border border-white">
          <td class="border border-white p-3">${account.name}</td>
          <td class="border border-white p-3">${account.accountNumber}</td>
          <td class="border border-white p-3">${account.balance}</td>
          <td class="border border-white p-3">${account.accountType}</td>
          <td class="border border-white p-3">
            <button onclick="editAccount('${account._id}', '${account.name}', '${account.accountNumber}', ${account.balance}, '${account.accountType}')" class="bg-white text-black px-2 py-1 mr-2 hover:bg-gray-300">Edit</button>
            <button onclick="deleteAccount('${account._id}')" class="bg-gray-700 text-white px-2 py-1 border border-white hover:bg-gray-600">Delete</button>
          </td>
        </tr>
      `;
            table.innerHTML += row;
        });
    } catch (err) {
        console.log('Error loading accounts:', err);
    }
}

// POST or PUT - Save account
async function saveAccount() {
    const id = document.getElementById('account-id').value;
    const name = document.getElementById('name').value;
    const accountNumber = document.getElementById('accountNumber').value;
    const balance = document.getElementById('balance').value;
    const accountType = document.getElementById('accountType').value;

    const data = { name, accountNumber, balance, accountType };

    try {
        if (id) {
            // UPDATE
            await fetch(`${API}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        } else {
            // CREATE
            await fetch(API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        }

        clearForm();
        loadAccounts();
    } catch (err) {
        console.log('Error saving account:', err);
    }
}

// DELETE - Remove account
async function deleteAccount(id) {
    try {
        await fetch(`${API}/${id}`, { method: 'DELETE' });
        loadAccounts();
    } catch (err) {
        console.log('Error deleting account:', err);
    }
}

// Fill form for editing
function editAccount(id, name, accountNumber, balance, accountType) {
    document.getElementById('account-id').value = id;
    document.getElementById('name').value = name;
    document.getElementById('accountNumber').value = accountNumber;
    document.getElementById('balance').value = balance;
    document.getElementById('accountType').value = accountType;

    document.getElementById('form-title').textContent = 'Edit Account';
    document.getElementById('cancel-btn').classList.remove('hidden');
}

// Cancel editing
function cancelEdit() {
    clearForm();
}

// Clear form
function clearForm() {
    document.getElementById('account-id').value = '';
    document.getElementById('name').value = '';
    document.getElementById('accountNumber').value = '';
    document.getElementById('balance').value = '';
    document.getElementById('accountType').value = 'Savings';

    document.getElementById('form-title').textContent = 'Add New Account';
    document.getElementById('cancel-btn').classList.add('hidden');
}
