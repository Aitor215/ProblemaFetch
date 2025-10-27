export async function fetchUsers(){
    const res = await fetch ('/public/data/user.json',{cache: 'no-store'})
    console.log(res,'res')
    if(!res.ok) throw new Error ('No se pudo cargar el listado de usuarios')
    return res.json()
}