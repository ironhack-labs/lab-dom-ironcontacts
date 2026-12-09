// HTML ELEMENTS
const buttonAddRandom = document.querySelector("#btn-add-random");
const tableBody = document.querySelector("tbody#contacts");

const threeContacts = contacts.splice(0, 3);

function createContactRow(contact) {
  const row = document.createElement("tr");
  row.innerHTML = `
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
  `


  // ITERATION 0 | Example Row
  // Splice 1 element from the contacts array at the random index
  const randomIndex = Math.floor(Math.random() * contacts.length)
  const spliceArray = contacts.splice(randomIndex, 1)
  // Get the element from the spliced array
  const randomContact = spliceArray[0]
  // console.log(spliceArray)
  tableBody.appendChild(createContactRow(randomContact))

  // ITERATION 1 - Display 3 contacts
  for (const contact of threeContacts) {
    let row = createContactRow(contact)
    tableBody.appendChild(row)
  }




  // ITERATION 2 - Delete Buttons
  const deleteButton = row.querySelector(`.btn-delete`)
  deleteButton.addEventListener(`click`, function (){
    row.remove()
  })

  return row
}

// ITERATION 3 - Like Buttons

// Your code goes here ...

  let likeButton = row.querySelector(".btn-like")
  likeButton.addEventListener("click", function() {
    likeButton.classList.toggle("selected")
  })

  return row

// Bonus: ITERATION 4 - Add Random Contacts

// Your code goes here ...
