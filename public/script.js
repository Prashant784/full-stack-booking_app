const userForm = document.getElementById('userForm');
const userList = document.getElementById('userList');

const fetchUsers = async () => {
  const res = await axios.get('/api/users');
  userList.innerHTML = '';
  res.data.forEach(user => {
    const li = document.createElement('li');
    li.textContent = `${user.name} - ${user.email}`;
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = async () => {
      await axios.delete(`/api/users/${user.id}`);
      fetchUsers();
    };
    li.appendChild(delBtn);
    userList.appendChild(li);
  });
};


userForm.addEventListener('submit', async e => {
  e.preventDefault();
  const formData = new FormData(userForm);
  const data = Object.fromEntries(formData.entries());
  await axios.post('/api/users', data);
  userForm.reset();
  fetchUsers();
});

fetchUsers();
