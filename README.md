# Advanced JavaScript - Modular Restaurant App (Assignments 1 & 2)

Tämä sovellus on Metropolian ravintoladataa hyödyntävä portaali, joka on rakennettu useassa vaiheessa modernin JavaScriptin parhaita käytäntöjä noudattaen.

## Ominaisuudet ja vaatimukset

### Vaihe 1: Modulaarisuus ja uusi syntaksi
* **Moduulit (ES Modules)**: Koodi on jaettu selkeisiin moduuleihin (`variables.js`, `utils.js`, `components.js`), mikä parantaa koodin organisoituna pitämistä ja uudelleenkäytettävyyttä.
* **Nuolifunktiot (Arrow Functions)**: Kaikki perinteiset funktiot on korvattu nuolifunktioilla koodin tiivistämiseksi.
* **Destrukturointi (Destructuring)**: Objektien ja taulukoiden tiedot on uutettu suoraan muuttujiin, mikä tekee datan käsittelystä selkeämpää.
* **Erikoisoperaattorit**: Käytössä ovat muun muassa ternary-operaattori (`? :`), optional chaining (`?.`) ja loogiset operaattorit oletusarvojen hallintaan.

### Vaihe 2: Taulukkomerodit ja suodatus
* **Array-metodit**: Sovelluksessa on hyödynnetty tehokkaasti `.filter()`, `.forEach()` ja `.map()` -metodeja datan käsittelyyn.
* **Ravintoloiden suodatus**: Käyttäjä voi suodattaa näkyviin vain tietyn ketjun (Sodexo tai Compass Group) ravintolat.
* **Korkeamman asteen funktiot (Higher-Order Functions)**: Koodi hyödyntää abstraktiota ja modularisuutta erottamalla näkymän piirtämisen (`renderTable`) ja datan suodattamisen toisistaan.
* **UI-tilan hallinta**: Lisätty visuaalinen palaute suodatusnappeihin (`active`-luokka), jotta käyttäjä näkee valitun tilan.
* **Robust Error Handling**: Käyttäjälle näytetään informatiivisia virheilmoituksia esimerkiksi verkko- tai VPN-ongelmien sattuessa.

## Tiedostorakenne

* `index.html`: Käyttöliittymän runko ja moduulien lataus.
* `style.css`: Tyylit, sisältäen taulukon muotoilun, modal-ikkunan ja suodatusnappien aktiiviset tilat.
* `variables.js`: Globaalit vakiot, kuten `apiBase`.
* `utils.js`: Yleiskäyttöinen `fetchData`-funktio.
* `components.js`: Käyttöliittymäkomponentit (taulukkorivit ja modal-sisältö).
* `t5.js`: Päälogiikka, joka hallitsee tilan, suodatuksen ja tapahtumankäsittelyn.

