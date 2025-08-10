var phonebook = [];

function getPhoneBook() {
	return phonebook;
}

function addContact(contact) {
	phonebook.push(contact);
}

function removeContact(name) {
	phonebook = phonebook.filter((el) => el.name != name);
	
}
module.exports = {
	getPhoneBook,
	addContact,
	removeContact
};