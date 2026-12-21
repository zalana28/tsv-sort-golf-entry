import f from'fs'
let p='/input/',[n]=f.readdirSync(p)
f.writeFileSync(`/output/${n.slice(0,-2)}out`,(''+f.readFileSync(p+n)).split`\n`.map(x=>[(x.split`\t`[1]??'ÿ').replace(/\d+/g,m=>m.padStart(99,0)),x]).sort(([a],[b])=>(a>b)-(a<b)).map(x=>x[1]).join`\n`)
