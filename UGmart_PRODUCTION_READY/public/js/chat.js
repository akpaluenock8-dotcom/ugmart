
const chatId=localStorage.getItem("activeChat");
const convo=conversations.find(c=>c.id===chatId);
document.querySelector(".chat-name").innerText=convo.user.name;
const body=document.getElementById("chatBody");
convo.messages.forEach(m=>{
  const d=document.createElement("div");
  d.className="message "+(m.sender==="me"?"sent":"");
  d.innerText=m.text;
  body.appendChild(d);
});
function sendMessage(){
  const input=document.querySelector("input");
  if(!input.value)return;
  convo.messages.push({sender:"me",text:input.value});
  localStorage.setItem("conversations",JSON.stringify(conversations));
  location.reload();
}
