import f from'fs'
let[i]=f.readdirSync("/input"),r=(f.readFileSync("/input/"+i)+"").split`\n`,p=x=>x.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
f.writeFileSync(`/output/${i.slice(0,-2)}out`,r.sort((a,b)=>p(a)<p(b)?-1:p(a)>p(b)).join`\n`+"\n")