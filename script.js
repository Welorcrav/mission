function fullName() {
  const userName = prompt('Enter your name') ?? 'default';
  const userSurName = prompt('Enter your surname') ?? 'default';
  return{userName, userSurName};
}

function infoCase(info) {
  const myMap = new Map();
  myMap.set('name', info.userName);
  myMap.set('surname', info.userSurName);
  return myMap;
}

let info = fullName();
let userInfo = infoCase(info);

function upperCase(userInfo) {
  let upperName = new Set();
  upperName.add(userInfo.get('name').toUpperCase());
  upperName.add(userInfo.get('surname').toUpperCase());
  return upperName;
}

let nameUpper = upperCase(userInfo);
console.log(nameUpper);

