// Keep strings, template fragments, comments and regex tokens intact.
const fs=require('fs'),acorn=require('internal/deps/acorn/acorn/dist/acorn');
const input=fs.readFileSync(0,'utf8'), tokens=[];
const parse=(text,onToken)=>JSON.stringify(acorn.parse(text,{ecmaVersion:'latest',onToken}),
  (key,value)=>key==='start'||key==='end'?undefined:value);
const before=parse(input,tokens);
let output='',pos=0;
for(const {start,end} of tokens){
 const gap=input.slice(pos,start),part=input.slice(start,end),prev=input[pos-1];
 if(gap){
  if(!/^[ \t\n\r]+$/.test(gap))output+=gap;
  else if(gap.includes('\n')&&!/[;,{]/.test(prev)&&part!=='}')output+='\n';
  else if(/[\w$\u0080-\uffff]/.test(prev)&&/^[\w$\u0080-\uffff]/.test(part)
    ||/[+\-\/.]/.test(prev)&&/^[+\-\/.]/.test(part))output+=' ';
 }
 output+=part;pos=end;
}
if(before!==parse(output))throw Error('AST changed');
process.stdout.write(output);
