import { getToken, getUserDetails } from "./auth";
const ROOTPATH = "https://localhost:7044/api/"
export const apipaths = {
    userLlogin : "User/login",
    applicantInsertUpdate: "Applicant/applicant",
    applicatCurrentLoad: "Applicant/applicant",
    applicantBusiness: "Applicant/business",
    businessInsertUpdate: "Business/business",
    businessCurrentLoad: "Business/business",
    subscriptionForBusiness: {
        general: "Subscription/business",
        current: "Subscription/business/current",
        cancel: "Subscription/business/cancel/"
    },
    vacanciesGeneral: "Vacancy",
    vacanciesForBusinessUser: "Vacancy/business",
    vacanciesSearch: "Vacancy/search",
    application:{
        assessApplicant: "Application/applicant/assess",
        checkAlreadyExists: "Application/applicant/checkApplied",
        generalForApplicant: "Application/applicant",
        businessApplicationListForVacancy: "Application/business/byvacancy",
        businessApplication: "Application/business",
        checked: "Application/business/checked",
        approved: "Application/business/approved"
    },
    disactivateVacancyBusiness: "Vacancy/business/disactivate",
    registerApplicant: "User/applicant/register",
    registerBusiness: "User/business/register",
    getSkillCategories: "SkillCategory?sort=",
    getSkillSubcategories: "SkillSubcategory/category/",
    getSkillLevels: "SkillLevel",
    addupdateSkillSubcategory: "SkillSubcategory",
    parameters:{
        category:"SkillCategory",
        subcategory: "SkillSubcategory",
        level:"SkillLevel",
        region: "Region",
        subscType : "SubscriptionType"
    }
}

export async function get(pathextension, query){
    let apipath = ROOTPATH + pathextension
    if(query) apipath += query;
    const token = getToken()
    console.log(apipath)
    

    const response = await fetch(apipath,
     {
        method: "GET",
        headers:{
            "Authorization": token? "Bearer " + token : ""
        }
     }   
    );
    const resData = await response.json();
    if(!response.ok){
        throw new Error(resData.errorMessage??"System error")
    } 
    return resData

}

export async function post(pathextension, body){
    const apipath = ROOTPATH + pathextension
    const token = getToken()
   // console.log(token? "Bearer " + token : "notoken")
    const response = await fetch(apipath, 
        {
            method: "POST",
            body: JSON.stringify(body),
            headers: {
                "Content-Type": "application/json",
                "Authorization": token? "Bearer " + token : ""
            }
        }
    )
    const resData = await response.json();
    if(response.status === 400 && resData.errors){
        return {validationErrors : resData.errors}
    }
    if(!response.ok){
        throw new Error(resData.errorMessage??"System error")
    } 
        return resData
}
export async function put(pathextension, body){
    const apipath = ROOTPATH + pathextension
    const token = getToken()
    console.log(token)
    const parameters = {
        method: "PUT",
        headers: {
           "Content-Type": "application/json",
            "Authorization": token? "Bearer " + token : ""
        }
    }
    if(body) parameters.body = JSON.stringify(body)
    
    const response = await fetch(apipath, parameters)
    const resData = await response.json();
    console.log(resData)
    if(response.status === 400 && resData.errors){
        return {validationErrors : resData.errors}
    }
    if(!response.ok){
        
        throw new Error(resData.errorMessage??`System error`)
    } 
        return resData
}

export async function del(pathextension){
    let apipath = ROOTPATH + pathextension
    const token = getToken()

    const response = await fetch(apipath,
     {
        method: "DELETE",
        headers:{
            "Authorization": token? "Bearer " + token : ""
        }
     }   
    );
    const resData = await response.json();
    if(!response.ok){
        console.log(resData)
        throw new Error(resData.errorMessage??"System error")
    } 
    return resData
}

export async function login(credentials){
    let apipath = ROOTPATH + apipaths.userLlogin
    const response = await fetch(apipath, 
        {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: {
                "Content-Type": "application/json",
               
            }
        }
    )
    const resData = await response.json();
    console.log(resData)
    console.log("resdata =" + JSON.stringify(resData))
    if(!response.ok){
        throw new Error(resData.errorMessage)
    } 
        localStorage.setItem("token",resData.token)
    
    return getUserDetails()

}

export async function register(data, business){
    let apipath = ROOTPATH + (business?apipaths.registerBusiness:apipaths.registerApplicant)
    console.log(apipath)
    const response = await fetch(apipath, 
        {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json",
               
            }
        }
    )
    const resData = await response.json();
    console.log(resData)
    console.log("resdata =" + JSON.stringify(resData))
    if(response.status === 400 && resData.errors){
        return {validationErrors : resData.errors}
    }
    if(!response.ok){
        throw new Error(resData.errorMessage??"System error")
    } 
        localStorage.setItem("token",resData.token)
    
    return getUserDetails()

}
