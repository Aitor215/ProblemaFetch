'use strict'
import { fetchUsers } from "./services/userService.js"

let usuarios = []
let userContainer = document.getElementById("usuarios")

async function loadUsers(){
    try{
        usuarios = await fetchUsers()
        console.log(usuarios,'usuarios')
        userContainer.innerHTML="" //limpiamos por si recargamos

    usuarios.forEach((user) =>{
        console.log(user,'user')
        const newUser = document.createElement("p")
        newUser.textContent = `${user.nombre}-${user.edad}-${user.dni}`
        userContainer.append(newUser)
    });

    } catch(error){
        console.log(error,'error')
    }

}

await loadUsers()