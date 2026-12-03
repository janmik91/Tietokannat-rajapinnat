const bookArray = [
    {'Field' :"id_book", 'Type' : "int(11)", 'Null' : "NO", 'Key' : "PRI", 'Default' : null, 'Extra' : "auto_increment"},
    {'Field' :"name", 'Type' : "varchar(255)", 'Null' : "YES", 'Key' : "", 'Default' : null, 'Extra' : ""},
    {'Field' :"author", 'Type' : "varchar(255)", 'Null' : "YES", 'Key' : "", 'Default' : null, 'Extra' : ""},
    {'Field' :"isbn", 'Type' : "varchar(20)", 'Null' : "YES", 'Key' : "", 'Default' : null, 'Extra' : ""}
];
    console.log(bookArray[0].Field + " " + bookArray[0].Type + " " + bookArray[0].Null + " " + bookArray[0].Key + " " + bookArray[0].Default + " " + bookArray[0].Extra);