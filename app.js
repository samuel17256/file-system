const fs=require("fs");
const pathName=require("./users.json")


function addUser(name,email){
    if(!name || !email){
        console.log("name and email require!")
        return;
    }
    const newUser={
        id:pathName.length + 1,
        name,
        email
    }
    const isExistUser=pathName.find(user=>user.name === name && user.email === email);
    if(isExistUser){
        console.log("user already exits")
        return;
    }
    pathName.push(newUser);
    fs.writeFileSync("users.json", JSON.stringify(pathName,null,2));
    console.log(`new user with name ${name} added successfully`)
}
// addUser("mary","mary@gmail.com")
// addUser("peter","peter@gmail.com")
// addUser("muplang","muplang@gmail.com")

function updateUserEmail(name,newEmail){
    let foundUser=false
    for (let user of pathName){
        if(user.name === name){
            user.email = newEmail;
            foundUser=true;
            break;
        }
    }
    if(!foundUser){
        console.log("user not found")
    }else{
    fs.writeFileSync("users.json", JSON.stringify(pathName,null,2))
    console.log(`${name} email updated successfully`)
    }
}
// updateUserEmail("mary","mary2@gmail.com")
// updateUserEmail("pete","peter2@gmail.com")


function deleteUserById(userId){
    for (let i=0; i < pathName.length; i++){
        if(pathName[i].id === userId){
            pathName.splice(i,1);
            fs.writeFileSync("users.json", JSON.stringify(pathName,null,2))
            console.log(`user with id ${userId} deleted successfully`)
            return;
        }   
}
}
// deleteUserById(2)

function readAllUsers(){
   const getUsers= fs.readFileSync("users.json");
   console.log("these are my users", getUsers.toString());
    // return pathName;
    // fs.writeFileSync("users.json", JSON.stringify(pathName,null,2))
}
// readAllUsers();
