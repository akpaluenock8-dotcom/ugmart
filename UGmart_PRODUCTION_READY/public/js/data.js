
let conversations = JSON.parse(localStorage.getItem("conversations")) || [
  {
    id:"conv1",
    user:{name:"Kwame Mensah",avatar:"assets/avatars/a1.png"},
    unread:true,
    messages:[
      {sender:"them",text:"Is it still available?"},
      {sender:"me",text:"Yes it is"}
    ]
  }
];
