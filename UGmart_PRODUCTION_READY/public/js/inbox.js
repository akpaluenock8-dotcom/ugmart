
const inbox=document.getElementById("inbox-list");
conversations.forEach(c=>{
  const d=document.createElement("div");
  d.className="message-card";
  d.innerHTML=`<strong>${c.user.name}</strong>`;
  d.onclick=()=>{localStorage.setItem("activeChat",c.id);location.href="chat.html";}
  inbox.appendChild(d);
});
localStorage.setItem("conversations",JSON.stringify(conversations));
