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

 const deleteexampleButton = exampleRow.querySelector(".btn-delete");
 deleteexampleButton.addEventListener("click",()=>{
  exampleRow.remove();
 })
 const likeexampleButton = exampleRow.querySelector(".btn-like");
 likeexampleButton.addEventListener("click",()=>{
  exampleRow.classList.toggle("selected");
 })
tableBody.appendChild(exampleRow);





// ITERATION 1 - Display 3 contacts
// Get the first 3 contacts from the 'contacts' array.
const threeContacts = contacts.splice(0, 3);

// Your code goes here ...
 threeContacts.forEach((contact) => {
  const row = document.createElement("tr");
  row.innerHTML= `
    <td>
      <img src="${contact.pictureUrl}" />
    </td>
    <td> ${contact.name} </td>
    <td> ${contact.popularity.toFixed(2)} </td>
    <td>
      <button class="btn-delete">Delete</button>
    </td>
    <td>
      <button class="btn-like">
        <img src="./images/icon.png" alt="like" />
      </button>
    </td>
  `;



  
  // ITERATION 2 - Delete Buttons
  
  // Your code goes here ...
  const deleteButtons = row.querySelector(".btn-delete");
  deleteButtons.addEventListener("click",()=>{
    row.remove();
  })

  

  // ITERATION 3 - Like Buttons

  // Your code goes here ...
 const likeButtons = row.querySelector(".btn-like");
  likeButtons.addEventListener("click",()=>{
    row.classList.toggle("selected");
  })
  
  tableBody.appendChild(row);
}); 

// Bonus: ITERATION 4 - Add Random Contacts

// Your code goes here ...
const addRandomButton = document.querySelector("#btn-add-random")
addRandomButton.addEventListener("click",()=>{
  if(contacts.length===0){
    return;

  }
  
  const addRandomContact = Math.floor(Math.random() * contacts.length);
  const splicedContact = contacts.splice(addRandomContact, 1)[0];
  const newRow = document.createElement("tr");
  newRow.innerHTML=`
  <td>
  <img src="${splicedContact.pictureUrl}" />
  </td>
  <td> ${splicedContact.name} </td>
  <td> ${splicedContact.popularity.toFixed(2)} </td>
  <td>
  <button class ="btn-delete">Delete</button>
  </td>
  <td>
  <button class ="btn-like">
  <img src ="./images/icon.png" alt="like" /> </button>
  </td>


`;


const deleteButton = newRow.querySelector(".btn-delete");
deleteButton.addEventListener("click",()=>{
  newRow.remove();
})

const likeButton =newRow.querySelector(".btn-like")
likeButton.addEventListener("click",()=>{
 likeButton.classList.toggle("selected")

})

tableBody.appendChild(newRow);  
})