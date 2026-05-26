const fs = require('node:fs');
fs.readFile('file1.txt', 'utf8', (err, content) => {
    if (err)
        console.log(err.message);
    else
        console.log(content.length);
})
fs.readFile('file2.txt','utf8',(err,content)=>{
    if (err)
        console.log(err.message);
    else
        console.log(content.length);
})
fs.readFile('file3.txt','utf8',(err,content)=>{
    if (err)
        console.log(err.message);
    else
        console.log(content.length);
})
fs.readFile('text1','utf8',(err,content)=>{
    if (err)
        console.log(err.message);
    else
        console.log(content.length);
})