import {jwtDecode} from "jwt-decode"

export function getToken(){
    const token = localStorage.getItem("token")
    if(!token) return null;
    const decode = jwtDecode(token)
    if(+decode.exp * 1000 < Date.now()) {
        removeToken()
        return null;
    }
    return token;
}

export function getUserDetails(){
    const token = getToken()
    if(!token) return null;
    const decode = jwtDecode(token)
    return {
        username: decode["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"],
        role: decode["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"],
        userid: decode['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
        entityid: decode.EntityId
    }
}

export function removeToken(){
    localStorage.removeItem("token")
}

