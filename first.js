const { log } = require("node:console");
const fs=require("node:fs");
const sync=()=>{
const time=new Date();
const content1=fs.readFileSync('file1.txt','utf8');
console.log(content1.length);
const content2=fs.readFileSync('file2.txt','utf8');
console.log(content2.length);
const content3=fs.readFileSync('file3.txt','utf8');
console.log(content3.length);
console.log(`${new Date()-time}ms`);
}
sync();