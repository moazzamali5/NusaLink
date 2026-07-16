const msg = document.getElementById('msg');
const authState = document.getElementById('authState');
let currentUser = null;

const stubDB = {
  users: [],
  organizations: [
    {id:'org1', name:'Brunei Solar', country:'Brunei', sector:'Energy', status:'approved'},
    {id:'org2', name:'ASEAN Startup Hub', country:'Singapore', sector:'Tech', status:'approved'},
    {id:'org3', name:'China Trade Connect', country:'China', sector:'Trade', status:'approved'}
  ],
  requests: []
};

function updateAuthUI(){
  authState.textContent = currentUser ? `Signed in as ${currentUser.email}` : 'Not signed in';
  document.getElementById('authBtn').textContent = currentUser ? 'Sign Out' : 'Sign In';
}

async function register(){
  const email=document.getElementById('email').value.trim();
  const password=document.getElementById('password').value.trim();
  if(!email||!password){msg.textContent='Email and password required.'; return;}
  const existing=stubDB.users.find(u=>u.email===email);
  if(existing){msg.textContent='User already exists.'; return;}
  currentUser={email,password,uid:`u${Date.now()}`};
  stubDB.users.push(currentUser);
  updateAuthUI(); msg.textContent='Registered & signed in (stub)';
}

async function login(){
  const email=document.getElementById('email').value.trim();
  const password=document.getElementById('password').value.trim();
  const user=stubDB.users.find(u=>u.email===email && u.password===password);
  if(!user){msg.textContent='Invalid credentials.'; return;}
  currentUser=user; updateAuthUI(); msg.textContent='Logged in (stub)';
}

function filterOrgs(){
  const country=document.getElementById('filterCountry').value.trim().toLowerCase();
  const sector=document.getElementById('filterSector').value.trim().toLowerCase();
  const list=stubDB.organizations.filter(o=>
    o.status==='approved' &&
    (!country || o.country.toLowerCase().includes(country)) &&
    (!sector || o.sector.toLowerCase().includes(sector))
  );
  const result = document.getElementById('results');
  result.innerHTML = list.map(o=>`<div class='card'><strong>${o.name}</strong><p>${o.sector}, ${o.country}</p></div>`).join('') || '<p>No results found.</p>';
}

function sendRequest(){
  if(!currentUser){document.getElementById('requestStatus').textContent='Login to send requests.'; return;}
  const req={id:`r${Date.now()}`, sender:currentUser.email, receiver:'org1', status:'pending', note:'Hi, let’s connect via NusaLink.'};
  stubDB.requests.push(req);
  document.getElementById('requestStatus').textContent='Connection request submitted (stub).';
}

registerBtn.addEventListener('click', register);
loginBtn.addEventListener('click', login);
signupBtn.addEventListener('click', ()=>window.scrollTo({ top: document.getElementById('auth').offsetTop - 60, behavior:'smooth'}));
filterBtn.addEventListener('click', filterOrgs);
sendRequest.addEventListener('click', sendRequest);
document.getElementById('authBtn').addEventListener('click', () => { if(currentUser){currentUser=null; updateAuthUI(); msg.textContent='Signed out.'; } else {window.location.hash='#auth';}});
updateAuthUI();
filterOrgs();
