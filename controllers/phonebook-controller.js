const phonebook = require('../phonebook');
const Contact = require('../models/Contact');

module.exports = {
  index: (req, res) => {
    res.render('index', {
      contacts: phonebook.getPhoneBook()
    });
  },
  addPhonebookPost:(req, res) => {
    let name = req.body.name;
    let number = req.body.number;

    const nameRegex = /^[A-Za-z\s]+$/g;
    const numberRegex = /^[0-9]+$/g;

    const validName = nameRegex.test(name.trim());
    const validNumber = numberRegex.test(number.trim());

    if(!validName || !validNumber){
      return res.status(400).render('index',{
        contacts: phonebook.getPhoneBook(),
        error: 'Invalid name or invalid number',
        name: name,
        number: number
      })
    }

    let cont = new Contact(name, number);
    phonebook.addContact(cont);
    res.redirect('/');
  },

  removePhoneBook:(req, res) => {
    let name = req.body.name;
    phonebook.removeContact(name);
    res.redirect('/');
  }
}