var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("Address");
var contactGroupInput = document.getElementById("Group");
var contactNotesInput = document.getElementById("Notes");
var contactImageInput = document.getElementById("change-photo");
let imageSrc = "";
var contactFavInput = document.getElementById("fav");
var contactEmargInput = document.getElementById("emarg");

var contacts  = []

if(localStorage.getItem("all") != null) {
    contacts = JSON.parse(localStorage.getItem('all'));
    display()
    displayFavorite();
    displayEmergency();
    updateCounters();
}

contactImageInput.addEventListener("change", function () {

    let file = this.files[0];

    if (file) {

        let reader = new FileReader();

        reader.onload = function () {

            imageSrc = reader.result;

        }

        reader.readAsDataURL(file);

    }

});


contactNameInput.oninput = function () {
    validateInput(contactNameInput, validation.fullName, "nameError");
}

contactNumberInput.oninput = function () {
    validateInput(contactNumberInput, validation.phone, "phoneError");
}

contactEmailInput.oninput = function () {
    validateInput(contactEmailInput, validation.email, "emailError");
}

contactAddressInput.oninput = function () {
    validateInput(contactAddressInput, validation.address, "addressError");
}

contactNotesInput.oninput = function () {
    validateInput(contactNotesInput, validation.notes, "notesError");
}


function add() {

    if (
        validateInput(contactNameInput, validation.fullName, "nameError") &&
        validateInput(contactNumberInput, validation.phone, "phoneError") &&
        validateInput(contactEmailInput, validation.email, "emailError") &&
        validateInput(contactAddressInput, validation.address, "addressError") &&
        validateInput(contactNotesInput, validation.notes, "notesError")
    ) {

        var person = {
            fullname: contactNameInput.value,
            phone: contactNumberInput.value,
            email: contactEmailInput.value,
            address: contactAddressInput.value,
            group: contactGroupInput.value,
            notes: contactNotesInput.value,
            img: imageSrc,
            favorite: contactFavInput.checked,
            emergency: contactEmargInput.checked
        };

        contacts.push(person);

        localStorage.setItem("all", JSON.stringify(contacts));

        display();
        displayFavorite();
        displayEmergency();
        updateCounters();
        clear();

        Swal.fire({
            title: "Added!",
            icon: "success",
            draggable: true
        });

    }

}

function clear() {
contactNameInput.value = ""
contactNumberInput.value = ""
contactEmailInput.value = ""
contactAddressInput.value = ""
contactGroupInput.value = ""
contactNotesInput.value = ""
imageSrc = ""
contactFavInput.checked = false
contactEmargInput.checked = false;
}

function display() {
    var card ="";
for (var i = 0; i < contacts.length; i++){
card += ` <div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        ${getAvatar(contacts[i],55)}
                                        <div>
                                            <h3 class="fs-5">${contacts[i].fullname}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contacts[i].phone}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${contacts[i].email}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${contacts[i].address}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${contacts[i].group}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <a href="tel:${contacts[i].phone}"
   class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content text-decoration-none">
    <i class="fa-solid fa-phone text-success small"></i>
</a>
                                            <a href="mailto:${contacts[i].email}"
   class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content text-decoration-none">
    <i class="fa-solid fa-envelope text-purple small"></i>
</a>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                           <button class="border-0 bg-transparent" onclick="toggleFavorite(${i})">
                                            ${contacts[i].favorite? '<i class="fa-solid fa-star text-warning"></i>': '<i class="fa-regular fa-star text-secondary"></i>'}
                                            </button>
                                            <button class="border-0 bg-transparent" onclick="toggleEmergency(${i})">
                                            ${contacts[i].emergency? '<i class="fa-solid fa-heart text-danger"></i>': '<i class="fa-regular fa-heart text-secondary"></i>'}</button>
                                            <button onclick="editContact(${i})"
    data-bs-toggle="modal"
    data-bs-target="#staticBackdrop" data-bs-toggle="modal"  class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick="deletecontact(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>` 
}
    document.getElementById("contacts").innerHTML = card;
}
function updateCounters() {

    document.getElementById("total").innerHTML = contacts.length;

    var favoriteCount = 0;
    var emergencyCount = 0;

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].favorite) {
            favoriteCount++;
        }

        if (contacts[i].emergency) {
            emergencyCount++;
        }

    }

    document.getElementById("favorite-count").innerHTML = favoriteCount;

    document.getElementById("Emar-count").innerHTML = emergencyCount;
}
function toggleFavorite(index){

    contacts[index].favorite = !contacts[index].favorite;

    localStorage.setItem("all", JSON.stringify(contacts));

display();
displayFavorite();
updateCounters();

}
function toggleEmergency(index){

    contacts[index].emergency = !contacts[index].emergency;

    localStorage.setItem("all", JSON.stringify(contacts));

    display();
displayEmergency();
updateCounters();

}
function displayFavorite() {

    let cartona = "";

    for (let i = 0; i < contacts.length; i++) {

        if (contacts[i].favorite) {

            cartona += `
            
           <div
                                        class="contact fav p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                                        ${getAvatar(contacts[i],38)}
                                        <div class=" contact-info me-auto">
                                            <h6 class="small fw-medium m-0">${contacts[i].fullname}</h6>
                                            <p class="text-secondary m-0">${contacts[i].phone}</p>
                                        </div>
                                        <a href="tel:${contacts[i].phone}"
   class=" call-fev-btn bg-opacity-10 py-1 px-2 rounded-2 fit-content text-decoration-none">
    <i class="fa-solid fa-phone  small"></i>
</a>
                                    </div> 
            `;
        }

    }

    document.getElementById("favorite").innerHTML = cartona;


}

function displayEmergency() {

    let cartona = "";

    for (let i = 0; i < contacts.length; i++) {

        if (contacts[i].emergency) {

            cartona += `
            
            <div class="imerg contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3 mb-2">

                ${getAvatar(contacts[i],38)}

                <div class="me-auto">

                    <h6 class="m-0">${contacts[i].fullname}</h6>

                    <small class="text-secondary">
                        ${contacts[i].phone}
                    </small>

                </div>

                <a href="tel:${contacts[i].phone}"
                   class="btn call-btn btn-sm">

                    <i class="fa-solid fa-phone"></i>

                </a>

            </div>
            `;
        }

    }

    document.getElementById("emarj").innerHTML = cartona;

}

function deletecontact(index) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            contacts.splice(index, 1);

            localStorage.setItem("all", JSON.stringify(contacts));

            display();
            displayFavorite();
            displayEmergency();
            updateCounters();

            Swal.fire({
                title: "Deleted!",
                text: "Your contact has been deleted.",
                icon: "success"
            });

        }

    });

}

function search(term){
var card ="";
for (var i = 0 ; i < contacts.length; i++) {
    if ( contacts[i].fullname.toLowerCase().includes(term.toLowerCase()) ||
    contacts[i].phone.includes(term) ||
    contacts[i].email.toLowerCase().includes(term.toLowerCase())) {
        card += ` <div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        <img src="${contacts[i].img}" alt="contact image"
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${contacts[i].fullname}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contacts[i].phone}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${contacts[i].email}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${contacts[i].address}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${contacts[i].group}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                           <button class="border-0 bg-transparent" onclick="toggleFavorite(${i})">
                                            ${contacts[i].favorite? '<i class="fa-solid fa-star text-warning"></i>': '<i class="fa-regular fa-star text-secondary"></i>'}
                                            </button>
                                            <button class="border-0 bg-transparent" onclick="toggleEmergency(${i})">
                                            ${contacts[i].emergency? '<i class="fa-solid fa-heart text-danger"></i>': '<i class="fa-regular fa-heart text-secondary"></i>'}</button>
                                            <button class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick="deletecontact(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`
    }
}
document.getElementById("contacts").innerHTML = card;
}

var currentIndex = 0;

function editContact(index){

    currentIndex = index;

    contactNameInput.value = contacts[index].fullname;
    contactNumberInput.value = contacts[index].phone;
    contactEmailInput.value = contacts[index].email;
    contactAddressInput.value = contacts[index].address;
    contactGroupInput.value = contacts[index].group;
    contactNotesInput.value = contacts[index].notes;

    contactFavInput.checked = contacts[index].favorite;
    contactEmargInput.checked = contacts[index].emergency;

    imageSrc = contacts[index].img;

    document.getElementById("addBtn").classList.add("d-none");
    document.getElementById("updateBtn").classList.remove("d-none");
}

function updateContact(){

    contacts[currentIndex].fullname = contactNameInput.value;
    contacts[currentIndex].phone = contactNumberInput.value;
    contacts[currentIndex].email = contactEmailInput.value;
    contacts[currentIndex].address = contactAddressInput.value;
    contacts[currentIndex].group = contactGroupInput.value;
    contacts[currentIndex].notes = contactNotesInput.value;
    contacts[currentIndex].favorite = contactFavInput.checked;
    contacts[currentIndex].emergency = contactEmargInput.checked;
    contacts[currentIndex].img = imageSrc;

    localStorage.setItem("all", JSON.stringify(contacts));

    display();
    displayFavorite();
    displayEmergency();
    updateCounters();

    clear();

    document.getElementById("updateBtn").classList.add("d-none");
    document.getElementById("addBtn").classList.remove("d-none");
    Swal.fire({
  title: "Updated!",
  icon: "success",
  draggable: true
});
}

function getAvatar(contact, size = 80) {

    const colors = [
        "#6366F1",
        "#EC4899",
        "#10B981",
        "#F59E0B",
        "#EF4444",
        "#8B5CF6",
        "#06B6D4",
        "#84CC16"
    ];

    var color = colors[contact.fullname.charCodeAt(0) % colors.length];

    if (contact.img) {

        return `
        <img src="${contact.img}"
             style="
                width:${size}px;
                height:${size}px;
                border-radius:20%;
                object-fit:cover;
             ">
        `;

    }

    return `
    <div
        style="
            width:${size}px;
            height:${size}px;
            border-radius:20%;
            background:${color};
            color:white;
            display:flex;
            justify-content:center;
            align-items:center;
            font-weight:bold;
            font-size:${size/2.5}px;
            flex-shrink:0;
        ">
        ${contact.fullname.charAt(0).toUpperCase()}
    </div>
    `;
}

var validation = {
    fullName: /^[A-Za-z ]{3,20}$/,
    phone: /^01[0125][0-9]{8}$/,
    email: /^[A-Za-z0-9._%+-]+@gmail\.com$/,
    address: /^[A-Za-z0-9 ]{5,100}$/,
    notes: /^.{0,200}$/
};

function validateInput(input, regex, errorId) {

    if (regex.test(input.value)) {

        input.classList.remove("is-invalid");


        document.getElementById(errorId).classList.add("d-none");

        return true;
    }


    input.classList.add("is-invalid");

    document.getElementById(errorId).classList.remove("d-none");

    return false;
}