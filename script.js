const fs=require("fs");

const watchFolder ="../file-system";

if (!fs.existsSync(watchFolder)) {
    console.log(`Folder "${watchFolder}" does not exist.`);
}
console.log(`Watching folder: "${watchFolder}" for changes...`);

fs.watch(watchFolder, (eventType, filename) => {
    const timeStamp=new Date().toLocaleString();
if(filename){
    console.log(`File changed: ${filename} event type : ${eventType} at ${timeStamp}`);
}
});