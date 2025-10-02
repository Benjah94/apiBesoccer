let API_KEY = 'TU_API_KEY'; // Reemplaza con tu API Key real
let url = `https://api.besoccer.com/v2/matches?token=${API_KEY}&date=2025-10-02`;

fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error('Error:', error);
  });