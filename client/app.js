const API = '/api';
let token = localStorage.getItem('token');

async function login(){
  const res = await fetch(API+'/auth/login',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      username:document.getElementById('user').value,
      password:document.getElementById('pass').value
    })
  });

  const data = await res.json();
  if(data.token){
    localStorage.setItem('token',data.token);
    token = data.token;
    load();
  }else alert('خطا');
}

async function addAnimal(){
  await fetch(API+'/animals',{
    method:'POST',
    headers:{
      'Content-Type':'application/json',
      'Authorization':'Bearer '+token
    },
    body:JSON.stringify({name:document.getElementById('name').value})
  });
  load();
}

async function load(){
  const res = await fetch(API+'/animals',{
    headers:{'Authorization':'Bearer '+token}
  });
  const data = await res.json();
  document.getElementById('list').innerHTML =
    data.map(x=>'<li>'+x.name+'</li>').join('');
}

if(token) load();
