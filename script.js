const form = document.getElementById('modalForm');
const submittedDataDiv = document.getElementById('submittedData');
const modal = new bootstrap.Modal(document.getElementById('exampleModal'));

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('nameInput').value;
  const email = document.getElementById('emailInput').value;

  // Create colorful alert with slide-fade-in animation
  const alertDiv = document.createElement('div');
  alertDiv.className = 'alert alert-info mt-3';
  alertDiv.innerHTML = `
    <strong>Name:</strong> ${name} <br>
    <strong>Email:</strong> ${email}
  `;
  
  submittedDataDiv.appendChild(alertDiv);

  // Close modal
  modal.hide();

  // Reset form
  form.reset();
});
