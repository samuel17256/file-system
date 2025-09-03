const fs=require("fs");

//1: creating and writing to a file with a list of 5 student names
const studentList=["promise","barnabas","unique","nanbam","peter"]
fs.writeFileSync("students.txt", studentList.join("\n"));
// console.log("file created and students list added successfully")
// fs.writeFileSync("students.txt", "studentList:\npromise\nbarnabas\nunique\nnanbam\npeter")

//2:appending data to the file
fs.appendFileSync("students.txt", "\njoshua\nchinemerem");
// console.log("students appended successfully");

//3:reading and printing each student name on the console
const studentsContent=fs.readFileSync("students.txt");
// console.log(studentsContent.toString());

//4:file renaming
fs.renameSync("students.txt","web2.txt")
// console.log("file renamed successfully")

//5:copying a file and make another copy with different file name
fs.copyFileSync("web2.txt","web2-advance.txt")
// console.log("file copied successfully")

//6:deleting a file
fs.unlinkSync("web2-advance.txt")
// console.log("file deleted successfully")
fs.unlinkSync("web3.txt")

//7:creating a folder and moving file in a folder
fs.mkdirSync("backup", {recursive:true});
// console.log("folder created successfully")
fs.renameSync("web2.txt","backup/web2.txt")
// console.log("file moved successfully")
