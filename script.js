const $=id=>document.getElementById(id);
function button(text,fn){const b=document.createElement("button");b.textContent=text;b.onclick=fn;return b}
assignments.forEach((a,i)=>$("list").appendChild(button((i+1)+". "+a.title,()=>show(i,0))));
function show(i,k){
  const items=assignments[i].items,item=items[k];
  [...$("list").children].forEach((b,n)=>b.classList.toggle("on",n===i));
  $("tabs").innerHTML="";
  items.forEach((it,n)=>{const b=button(it.n||"Q1",()=>show(i,n));if(n===k)b.className="on";$("tabs").appendChild(b)});
  $("q").textContent=item.q;
  $("label").textContent=item.label;
  $("cmd").textContent=item.cmd;
  $("out").textContent=item.out;
}
show(0,0);
