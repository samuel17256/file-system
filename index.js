const fs=require("fs");

const studentList=["promise","barnabas","unique","nanbam","peter"]
try{
fs.writeFileSync("students.txt", studentList.join("\n"));
// console.log("file created and students list added successfully")
}catch(err){
    console.error("Error creating file:", err);
}

try{
   fs.appendFileSync("students.txt", "\njoshua\nchinemerem");
   // console.log("students appended successfully");
}catch(err){
    console.error("Error appending to file:", err);
}


try{
    const studentsContent=fs.readFileSync("students.txt");
// console.log(studentsContent.toString());
}catch(err){
    console.error("Error reading file:", err);
}

try{
    fs.renameSync("students.txt","web2.txt")
   // console.log("file renamed successfully")
}catch(err){
    console.error("Error renaming file:", err);
}

try{
    fs.copyFileSync("web2.txt","web2-advance.txt")
   // console.log("file copied successfully")
}catch(err){
    console.error("Error copying file:", err);
}

try{
    fs.unlinkSync("web2-advance.txt")
// console.log("file deleted successfully")
}catch(err){
    console.error("Error deleting file:", err);
}

try{
    fs.mkdirSync("backup");
   // console.log("folder created successfully");
}catch(err){
    console.error("Error creating folder:", err);
}

try{
    fs.renameSync("web2.txt","backup/web2.txt");
   // console.log("file moved successfully");
}catch(err){
    console.error("Error moving file:", err);
}
