document.addEventListener('DOMContentLoaded', () => {
  fetch('https://ipapi.co/json/')
    .then(response => response.json())
    .then(data => {
      document.getElementById('ip').textContent = data.ip;
      document.getElementById('city').textContent = data.city;
      document.getElementById('region').textContent = data.region;
      document.getElementById('country').textContent = data.country_name;
      document.getElementById('isp').textContent = data.org;
    })
    .catch(err => {
      console.error(err);
      document.getElementById('ip').textContent = "Error fetching IP";
    });
});
