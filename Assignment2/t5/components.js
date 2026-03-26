export const restaurantRow = (restaurant) => {
    const { name, company, address } = restaurant; // Destructuring

    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${name}</td>
        <td>${company || address}</td>
    `;
    return tr;
};

export const restaurantModal = (restaurant, menu) => {
    const { name, address, postalCode, city, phone, company } = restaurant;
    const { courses } = menu;

    let menuHtml = '<ul>';
    courses?.forEach((course) => {
        const price = course.price ? `${course.price} €` : '? €';
        const diets = course.dietcodes || 'ei dieettiä';
        menuHtml += `<li><strong>${course.name}</strong> (${diets}) - ${price}</li>`;
    });
    menuHtml += '</ul>';

    return `
        <h2>${name}</h2>
        <p><strong>${company}</strong></p>
        <p>${address}, ${postalCode} ${city}</p>
        <p>Puh: ${phone}</p>
        ${menuHtml}
    `;
};