let getPassDiv = document.querySelector(".result");

document.querySelector(".password").addEventListener("click",() =>{
    let password =  Math.floor(Math.random() * 999999999990);
    return getPassDiv.innerHTML = password
})


document.querySelector(".strong-password").addEventListener("click",() =>{
    let strongPassword =  self.crypto
      .randomUUID()
      .split("")
      .filter((word) => !(word == "-"))
      .splice(0, 12)
      .join("");

    return getPassDiv.innerHTML = strongPassword
})