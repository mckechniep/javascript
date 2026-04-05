/* Fetch API - Random User Mini-Project */

/* User JSON:
{
  "results": [
    {
      "gender": "female",
      "name": {
        "title": "Miss",
        "first": "Jennie",
        "last": "Nichols"
      },
      "location": {
        "street": {
          "number": 8929,
          "name": "Valwood Pkwy",
        },
        "city": "Billings",
        "state": "Michigan",
        "country": "United States",
        "postcode": "63104",
        "coordinates": {
          "latitude": "-69.8246",
          "longitude": "134.8719"
        },
        "timezone": {
          "offset": "+9:30",
          "description": "Adelaide, Darwin"
        }
      },
      "email": "jennie.nichols@example.com",
      "login": {
        "uuid": "7a0eed16-9430-4d68-901f-c0d4c1c3bf00",
        "username": "yellowpeacock117",
        "password": "addison",
        "salt": "sld1yGtd",
        "md5": "ab54ac4c0be9480ae8fa5e9e2a5196a3",
        "sha1": "edcf2ce613cbdea349133c52dc2f3b83168dc51b",
        "sha256": "48df5229235ada28389b91e60a935e4f9b73eb4bdb855ef9258a1751f10bdc5d"
      },
      "dob": {
        "date": "1992-03-08T15:13:16.688Z",
        "age": 30
      },
      "registered": {
        "date": "2007-07-09T05:51:59.390Z",
        "age": 14
      },
      "phone": "(272) 790-0888",
      "cell": "(489) 330-2385",
      "id": {
        "name": "SSN",
        "value": "405-88-3636"
      },
      "picture": {
        "large": "https://randomuser.me/api/portraits/men/75.jpg",
        "medium": "https://randomuser.me/api/portraits/med/men/75.jpg",
        "thumbnail": "https://randomuser.me/api/portraits/thumb/men/75.jpg"
      },
      "nat": "US"
    }
  ],
  "info": {
    "seed": "56d27f4a53bd5441",
    "results": 1,
    "page": 1, 
    "version": "1.4"
  }
}
*/

const generateBtn = document.querySelector('#generate-btn');
const spinner = document.getElementById('spinner');
const btnText = document.getElementById('btn-text');

const userName = document.querySelector('#user-name h3');

const userEmail = document.getElementById('email');
const userPhone = document.getElementById('phone');
const userLocation = document.getElementById('location');
const userAge = document.getElementById('age');

const userPhoto = document.getElementById('user-photo');
const userCard = document.getElementById('user-card');


function getRandomUser() {
    generateBtn.classList.add('loading'); // Adds CSS class .loading to <button>
    generateBtn.disabled = true; // Temporarily disables the button (while the fetch runs)

    fetch("https://randomuser.me/api/")
        .then((res) => {
            return res.json(); // Returns a promise that reolves to whatever the JSON literal represents (Object, Array, String, Boolean, Number)
        })
        .then((userData) => {
            let photo = userData.results[0].picture.large;
            let firstName = userData.results[0].name.first;
            let secondName = userData.results[0].name.last;
            let email = userData.results[0].email;
            let phone = userData.results[0].phone;
            let location = userData.results[0].location.city + ', ' + userData.results[0].location.state + ', ' + userData.results[0].location.country;
            let age = userData.results[0].dob.age;
            userName.textContent = firstName + ' ' + secondName; 
            userEmail.innerHTML = `<strong>Email</strong> ${email}`;
            userPhone.innerHTML = `<strong>Phone:</strong> ${phone}`;
            userLocation.innerHTML = `<strong>Location:</strong> ${location}`;
            userAge.innerHTML = `<strong>Age:</strong> ${age}`;
            userPhoto.src = photo;
            return userData;
        })
        .then((userData) => {
          if (userData.results[0].gender === 'female') {
            userCard.style.backgroundColor = 'lightpink';
            userPhoto.style.borderColor = 'lightpink';
            generateBtn.style.backgroundColor = 'lightpink';
          } else {
            userCard.style.backgroundColor = '#d6ecff';
            userPhoto.style.borderColor = '#3399ff';
            generateBtn.style.backgroundColor = '#007bff';
          }
        })
        .finally(() => {
          generateBtn.classList.remove('loading'); // Removes loading class from Button
          generateBtn.disabled = false; // Enables Button again
    });
}

generateBtn.addEventListener('click', getRandomUser);