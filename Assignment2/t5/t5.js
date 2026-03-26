import { apiBase } from './variables.js';
import { fetchData } from './utils.js';
import { restaurantRow, restaurantModal } from './components.js';

let allRestaurants = [];

const renderTable = (restaurants) => {
  const target = document.querySelector('#restaurant-target');
  target.innerHTML = '';

  // Assignment 2: Käytetään forEach-metodia
  restaurants.forEach((resta) => {
    // KORJAUS: Muuttujan nimen piti olla 'resta' (oli 'restaurant')
    const tr = restaurantRow(resta);
    
    // KORJAUS: Lisätty 'async', jotta 'await' toimii klikatessa
    tr.addEventListener('click', async () => {
      const modal = document.querySelector('#menu-modal');
      const content = document.querySelector('#modal-content');
      
      content.innerHTML = '<p>Ladataan menu...</p>';
      modal.showModal();
      
      try {
        // KORJAUS: Osoite pitää olla /daily/ ja id:n edessä alaviiva _id
        const menuData = await fetchData(`${apiBase}/restaurants/daily/${resta._id}/fi`);
        content.innerHTML = restaurantModal(resta, menuData);
      } catch (error) {
        // Assignment 2: Robusti virheenkäsittely
        content.innerHTML = `<p>Virhe ladattaessa menu: ${error.message}. Muista VPN!</p>`;
      }
    });
    target.appendChild(tr);
  });
};

const init = async () => {
  try {
    allRestaurants = await fetchData(`${apiBase}/restaurants`);
    allRestaurants.sort((a, b) => a.name.localeCompare(b.name));

    renderTable(allRestaurants);

    // --- Assignment 2: Suodatusnapit .filter() metodilla ---
    
    document.querySelector('#sodexo-btn').addEventListener('click', () => {
      const sodexoRestaurants = allRestaurants.filter(resta => resta.company === 'Sodexo');
      renderTable(sodexoRestaurants);
    });

    document.querySelector('#compass-btn').addEventListener('click', () => {
      const compassRestaurants = allRestaurants.filter(resta => resta.company === 'Compass Group');
      renderTable(compassRestaurants);
    });

    document.querySelector('#all-btn').addEventListener('click', () => {
      renderTable(allRestaurants);
      setActiveButton('all-btn');
    });

  } catch (error) {
    console.error('Latausvirhe:', error);
    alert('Ravintoloiden lataus epäonnistui. Tarkista VPN-yhteys!');
  }
};

document.querySelector('#close-modal').addEventListener('click', () => {
  document.querySelector('#menu-modal').close();
});

const setActiveButton = (buttonId) => {

  const buttons = document.querySelectorAll('.filters button');
buttons.forEach(btn => btn.classList.remove('active'));
  document.querySelector(`#${buttonId}`).classList.add('active');
};

init();