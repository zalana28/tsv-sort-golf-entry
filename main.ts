import*as f from"fs"
let[i]=f.readdirSync("/input"),r=(f.readFileSync("/input/"+i)+"").split`\n`,k=x=>x.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b))
f.writeFileSync(`/output/${i.slice(0,-2)}out`,r.join`\n`+"\n")