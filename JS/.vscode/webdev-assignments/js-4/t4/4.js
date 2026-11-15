'use strict';

// keep YOUR existing students array; this is only an example
const students = [
  { id: '2345768', name: 'John' },
  { id: '2134657', name: 'Paul' },
  { id: '5423679', name: 'Jones' },
];

const target = document.getElementById('target');

for (let i = 0; i < students.length; i++) {
  const option = document.createElement('option');
  option.value = students[i].id;          // use your property name here
  option.textContent = students[i].name;  // and here
  target.appendChild(option);
}