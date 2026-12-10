f=require('fs'),{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,d=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+d.slice(0,-2)+'out',f.readFileSync(i+'/'+d,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
