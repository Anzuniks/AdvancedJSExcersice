import { apiBase } from './variables.js';
import { fetchData } from './utils.js';
import { restaurantRow, restaurantModal } from './components.js';

const init = async () => {
  const target = document.querySelector('#restaurant-target');
  const modal = document.querySelector('#menu-modal');
  const content = document.querySelector('#modal-content');

  try {
    const restaurants = await fetchData(`${apiBase}/restaurants`);
    restaurants.sort((a, b) => a.name.localeCompare(b.name));

    restaurants.forEach((resta) => {
      // Käytetään komponenttia rivin luomiseen
      const tr = restaurantRow(resta);

      tr.addEventListener('click', async () => {
        content.innerHTML = '<p>Ladataan menu...</p>';
        modal.showModal();

        try {
          const menuData = await fetchData(`${apiBase}/restaurants/daily/${resta._id}/fi`);
          // Käytetään komponenttia modalin sisällön luomiseen
          content.innerHTML = restaurantModal(resta, menuData);
        } catch (error) {
          content.innerHTML = `<p>Virhe ladattaessa menu. Muista VPN</p>`;
        }
      });

      target.appendChild(tr);
    });
  } catch (error) {
    console.error('Latausvirhe:', error);
    alert('Ravintoloiden lataus epäonnistui.');
  }
};

document.querySelector('#close-modal').addEventListener('click', () => {
  document.querySelector('#menu-modal').close();
});

init();