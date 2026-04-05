// This array is our data source.
// Each object represents one profile that can be shown on the page.
const people = [
  {
    name: "Jamie Williams",
    age: 26,
    gender: "female",
    location: "Los Angeles, CA",
    imageURL: "https://randomuser.me/api/portraits/women/1.jpg",
    looking: "Female looking for male",
  },
  {
    name: "John Smith",
    age: 35,
    gender: "male",
    location: "New York, NY",
    imageURL: "https://randomuser.me/api/portraits/men/1.jpg",
    looking: "Male looking for female",
  },
  {
    name: "Bob Johnson",
    age: 42,
    gender: "male",
    location: "Chicago, IL",
    imageURL: "https://randomuser.me/api/portraits/men/2.jpg",
    looking: "Male looking for male",
  },
  {
    name: "Shannon Jackson",
    age: 29,
    gender: "female",
    location: "Los Angeles, CA",
    imageURL: "https://randomuser.me/api/portraits/women/2.jpg",
    looking: "Female looking for female",
  },
];

// Grab the elements from the page that JavaScript will update.
// `container` is selected here, but it is not used in the current script.
const container = document.querySelector(".container");
const img = document.querySelector("img");
const profileInfo = document.querySelector(".profile-info");
const nextBtn = document.querySelector("#next");

// A generator function creates a special kind of iterator.
// The `*` after `function` is what makes this a generator.
//
// When we call `createPeopleIterator()`, JavaScript does NOT loop through
// everything right away. Instead, it returns an iterator object that can
// give us one person at a time whenever we ask for the "next" value.
function* createPeopleIterator() {
  let index = 0;

  // `while (true)` makes this generator run forever.
  // It never finishes, so we can keep clicking "Show Next" forever.
  while (true) {
    // `yield` pauses the generator and sends back one value.
    //
    // This expression:
    //   people[index++ % people.length]
    // works in 3 steps:
    //
    // 1. `index++` uses the CURRENT value of `index`, then increases it by 1.
    //    Example: if `index` is 0, `index++` returns 0, then `index` becomes 1.
    //
    // 2. `% people.length` keeps the number inside the array's bounds.
    //    If `people.length` is 4, the result cycles like this:
    //    0, 1, 2, 3, 0, 1, 2, 3 ...
    //
    // 3. `people[...]` uses that number as the array position.
    //
    // So the generator yields:
    // first click  -> people[0]
    // second click -> people[1]
    // third click  -> people[2]
    // fourth click -> people[3]
    // fifth click  -> people[0] again
    yield people[index++ % people.length];
  }
}

// Create one iterator instance from the generator.
// This object has a `.next()` method we can call whenever we want
// the next profile.
const iterator = createPeopleIterator();

// When the button is clicked, ask the iterator for the next person,
// then copy that person's data into the page.
nextBtn.addEventListener("click", () => {
  // `iterator.next()` returns an object like:
  // { value: <person object>, done: false }
  //
  // We only need the `value`, so `.value` gives us the actual person object.
  const person = iterator.next().value;

  // Update the image to the new person's photo.
  img.src = person.imageURL;

  // Update the text inside the profile card.
  // `querySelector("h3")` finds the name heading.
  profileInfo.querySelector("h3").textContent = person.name;

  // `querySelectorAll("p")` returns all <p> elements inside `.profile-info`.
  // Since it returns a list, we use indexes:
  // [0] = age
  // [1] = location
  // [2] = what they are looking for
  profileInfo.querySelectorAll("p")[0].textContent = `${person.age} Years Old`;
  profileInfo.querySelectorAll("p")[1].textContent = `From ${person.location}`;
  profileInfo.querySelectorAll("p")[2].textContent = person.looking;
});

// Trigger one click right away so the first profile is shown automatically
// when the page loads, without waiting for the user to press the button.
nextBtn.click();
