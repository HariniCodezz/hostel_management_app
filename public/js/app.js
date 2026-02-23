// Login functionality
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch('/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        window.location.href = '/dashboard';
      } else {
        document.getElementById('message').textContent = data.message;
      }
    });
  });

  document.getElementById('registerBtn').addEventListener('click', function() {
    document.getElementById('login').style.display = 'none';
    document.getElementById('register').style.display = 'block';
  });

  document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;

    fetch('/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        document.getElementById('regMessage').textContent = 'Registration successful! Please login.';
        document.getElementById('register').style.display = 'none';
        document.getElementById('login').style.display = 'block';
      } else {
        document.getElementById('regMessage').textContent = data.error;
      }
    });
  });
}

// Staff management
if (document.getElementById('staffForm')) {
  document.getElementById('staffForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const role = document.getElementById('role').value;
    const contact = document.getElementById('contact').value;

    fetch('/api/staff', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, role, contact })
    })
    .then(response => response.json())
    .then(data => {
      loadStaff();
      document.getElementById('staffForm').reset();
    });
  });

  function loadStaff() {
    fetch('/api/staff')
    .then(response => response.json())
    .then(data => {
      const list = document.getElementById('staffList');
      list.innerHTML = '';
      data.forEach(staff => {
        const li = document.createElement('li');
        li.innerHTML = `
          <span><strong>${staff.name}</strong> - ${staff.role} - ${staff.contact}</span>
          <button onclick="deleteStaff(${staff.id})" style="background: var(--danger-color); color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer;">🗑️ Delete</button>
        `;
        list.appendChild(li);
      });
    });
  }

  function deleteStaff(id) {
    if (confirm('Are you sure you want to delete this staff member?')) {
      fetch(`/api/staff/${id}`, { method: 'DELETE' })
        .then(response => response.json())
        .then(data => {
          if (data.deleted > 0) {
            loadStaff();
          }
        });
    }
  }

  loadStaff();
}

// Student management
if (document.getElementById('studentForm')) {
  document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const room_id = document.getElementById('room_id').value;
    const contact = document.getElementById('contact').value;

    fetch('/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, room_id, contact })
    })
    .then(response => response.json())
    .then(data => {
      loadStudents();
      document.getElementById('studentForm').reset();
    });
  });

  function loadStudents() {
    fetch('/api/students')
    .then(response => response.json())
    .then(data => {
      const list = document.getElementById('studentList');
      list.innerHTML = '';
      data.forEach(student => {
        const li = document.createElement('li');
        li.innerHTML = `
          <span><strong>${student.name}</strong> - Room ${student.room_id} - ${student.contact}</span>
          <button onclick="deleteStudent(${student.id})" style="background: var(--danger-color); color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer;">🗑️ Delete</button>
        `;
        list.appendChild(li);
      });
    });
  }

  function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
      fetch(`/api/students/${id}`, { method: 'DELETE' })
        .then(response => response.json())
        .then(data => {
          if (data.deleted > 0) {
            loadStudents();
          }
        });
    }
  }

  loadStudents();
}

// Payment management
if (document.getElementById('paymentForm')) {
  document.getElementById('paymentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const student_id = document.getElementById('student_id').value;
    const amount = document.getElementById('amount').value;
    const date = document.getElementById('date').value;

    fetch('/api/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ student_id, amount, date })
    })
    .then(response => response.json())
    .then(data => {
      loadPayments();
      document.getElementById('paymentForm').reset();
    });
  });

  function loadPayments() {
    fetch('/api/payments')
    .then(response => response.json())
    .then(data => {
      const list = document.getElementById('paymentList');
      list.innerHTML = '';
      data.forEach(payment => {
        const li = document.createElement('li');
        li.textContent = `Student ${payment.student_id} - $${payment.amount} - ${payment.date}`;
        list.appendChild(li);
      });
    });
  }

  loadPayments();
}

// Room management
if (document.getElementById('roomForm')) {
  document.getElementById('roomForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const room_number = document.getElementById('room_number').value;
    const capacity = document.getElementById('capacity').value;

    fetch('/api/rooms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ room_number, capacity })
    })
    .then(response => response.json())
    .then(data => {
      loadRooms();
      document.getElementById('roomForm').reset();
    });
  });

  function loadRooms() {
    fetch('/api/rooms')
    .then(response => response.json())
    .then(data => {
      const list = document.getElementById('roomList');
      list.innerHTML = '';
      data.forEach(room => {
        const li = document.createElement('li');
        li.innerHTML = `
          <span><strong>Room ${room.room_number}</strong> - Capacity: ${room.capacity}</span>
          <button onclick="deleteRoom(${room.id})" style="background: var(--danger-color); color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer;">🗑️ Delete</button>
        `;
        list.appendChild(li);
      });
    });
  }

  function deleteRoom(id) {
    if (confirm('Are you sure you want to delete this room?')) {
      fetch(`/api/rooms/${id}`, { method: 'DELETE' })
        .then(response => response.json())
        .then(data => {
          if (data.deleted > 0) {
            loadRooms();
          }
        });
    }
  }

  loadRooms();
}
