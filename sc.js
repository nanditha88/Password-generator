document.getElementById('studentform').addEventListener('submit', async function(event) {
  event.preventDefault();
  
  const First_name = document.getElementById('First_name').value;
  const Middle_name = document.getElementById('Middle_name').value;
  const Last_name = document.getElementById('Last_name').value;
  const Date_of_birth = document.getElementById('Date_of_birth').value;
  const Phone_number = document.getElementById('Phone_number').value;
  const Gender = document.getElementById('Gender').value;
  const Cource = document.getElementById('Cource').value;
  const Address = document.getElementById('Address').value;

  const users = document.createElement('li');
  users.textContent = `Firstname: ${First_name}, Middle_name: ${Middle_name}, Last_name: ${Last_name}, Date_of_birth: ${Date_of_birth}, Phone_number: ${Phone_number}, Gender: ${Gender}; Cource: ${Cource}, Address: ${Address}`;

  document.getElementById('users').appendChild(users);

  document.getElementById('First_name').value = '';
  document.getElementById('Middle_name').value = ''; 
  document.getElementById('Last_name').value = ''; 
  document.getElementById('Date_of_birth').value = '';
  document.getElementById('Phone_number').value = '';
  document.getElementById('Gender').value = '';
  document.getElementById('Cource').value = '';
  document.getElementById('Address').value = '';
  alert('Make sure your information is correct');
  

  const user = {
    First_namename: document.getElementById('First_name').value,
    Middle_name: document.getElementById('Midde_name').value,
    Last_name: document.getElementById('Last_name').value,
    Date_of_birth: document.getElementById('Date_of_birth').value = '',
    Phone_number: document.getElementById('Phone_number').value = '',
    Gender: document.getElementById('Gender').value = '',
    Cource: document.getElementById('Cource').value = '',
    Address: document.getElementById('Address').value = ''
  };

  await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });

  loadUsers();
  document.getElementById('studentform').reset();
});

async function loadUsers() {
  const response = await fetch('/api/users');
  const users = await response.json();
  const Details = document.getElementById('users');
  Details.innerHTML = '';

  users.forEach(user => {
    const li = document.createElement('li');
    li.textContent = `First_name: ${user.First_name}, Middle_name: ${user.Middle_name}, Last_name: ${user.Last_name}, Date_of_birth: ${user.Date_of_birth}, Phone_number: ${user.Phone_number}, Gender:${user.Gender}, Cource: ${user.Cource}, Address: ${user.Address}`;
    Details.appendChild(li);
  });
}

loadUsers()