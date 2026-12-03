const bookArray = [
    {'Field' :"id_book", 'Type' : "int(11)", 'Null' : "NO", 'Key' : "PRI", 'Default' : null, 'Extra' : "auto_increment"},
    {'Field' :"name", 'Type' : "varchar(255)", 'Null' : "YES", 'Key' : "", 'Default' : null, 'Extra' : ""},
    {'Field' :"author", 'Type' : "varchar(255)", 'Null' : "YES", 'Key' : "", 'Default' : null, 'Extra' : ""},
    {'Field' :"isbn", 'Type' : "varchar(20)", 'Null' : "YES", 'Key' : "", 'Default' : null, 'Extra' : ""}
];
for (let i = 0; i < bookArray.length; i++) {
    console.log(bookArray[i].Field + " " + bookArray[i].Type + " " + bookArray[i].Null + " " + bookArray[i].Key + " " + bookArray[i].Default + " " + bookArray[i].Extra);
}