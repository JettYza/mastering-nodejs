//This is inside the function, so it will be executed when the function is called


//how variables works
function variable() {
    var name = "Jeth";
    var lname = "Ynza";
    var name = "Jethro"; //reassigning the value of name variable
    var fullname = name + " " + lname;

    //console.log(fullname);
    console.log(fullname);
}


//how let works
function letVariable() {
    let fname = "jeth";
    let Lname = "yza";
    let fllname = fname + " " + Lname;
    //console.log(fllname);
    console.log(fname + " " + Lname);
}

//how const works
function constVariable() {
    const first_name = "jeth";
    const last_name = "yza";
    const fullname = first_name + " " + last_name;

    //console.log(fullname);
    console.log(fullname);
}

variable();
letVariable();
constVariable();