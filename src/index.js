// HTML ELEMENTS
const buttonAddRandom = document.querySelector("#btn-add-random");
const tableBody = document.querySelector("tbody#contacts");


// ITERATION 0 | Example Row
// Splice 1 element from the contacts array at the random index
const randomIndex = Math.floor(Math.random() * contacts.length);
const splicedArr = contacts.splice(randomIndex, 1);

// Get the element from the spliced array
const randomContact = splicedArr[0];

const exampleRow = document.createElement("tr");
exampleRow.innerHTML = `
  <td>
    <img src="${randomContact.pictureUrl}" />
  </td>
  <td> ${randomContact.name} </td>
  <td> ${randomContact.popularity.toFixed(2)} </td>
  <td>
    <button class="btn-delete">Delete</button>
  </td>
  <td>
    <button class="btn-like">
      <img src="./images/icon.png" alt="like" />
    </button>
  </td>
`;

tableBody.appendChild(exampleRow);





// ITERATION 1 - Display 3 contacts
// Get the first 3 contacts from the 'contacts' array.
    // Splice 1 element from the contacts array at the random index
const threeRandomIndex = Math.floor(Math.random() * contacts.length);
const threeContacts = contacts.splice(threeRandomIndex, 3);
// Get the element from the spliced array //const threeContacts = contacts.splice(0, 3);

threeContacts.forEach((contact) => {
  console.log(contact)
  const newRow = document.createElement("tr")
  newRow.innerHTML = `
  <td> <img src="${contact.pictureUrl}" /> </td>
  <td> ${contact.name} </td>
  <td> ${contact.popularity.toFixed(2)} </td>
  <td> <button class="btn-delete">Delete</button></td>
 <td> <button class="btn-like">
    <img src="./images/icon.png" alt="like" />
</button> </td>`
tableBody.appendChild(newRow)
});

  
  // ITERATION 2 - Delete Buttons
  const deleteButtons = document.querySelectorAll(".btn-delete");

  deleteButtons.forEach((button) => {
      button.addEventListener("click", () => {
          console.log("Delete button clicked")
          button.parentElement.parentElement.remove();
      })
  })

  
  

  // ITERATION 3 - Like Buttons... super interesting to change here the CSS class
  const likeButtons = document.querySelectorAll(".btn-like")

  likeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        console.log("I like Ginki")
        button.classList.toggle("selected")
    })
})

  

  
  



// Bonus: ITERATION 4 - Add Random Contacts

// Your code goes here 
