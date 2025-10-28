import { useLoaderData, useSearchParams } from "react-router"
import { apipaths, get, put } from "../../../util/http"
import { useEffect, useState } from "react"
import Button from "../../../UI/Button"
import ErrorMessage from "../../../UI/ErrorMessage"
import SubcategoryEditForm from "../../../components/Parameters/SubcategoryEditForm"
import SubcategoryRemoveForm from "../../../components/Parameters/SubcategoryRemoveForm"

export default function SubcategoryResultPage(){
    const loaderData = useLoaderData()
    const [searchParams, setSearchParams] = useSearchParams()
    const [subcategories, setSubcategories] = useState([])
    const [editParams, setEditParams]= useState({id: undefined, mode : "none"})
    const [error, setError] = useState()
    const categoryId = searchParams.get("category")
    const unchecked = searchParams.get("unchecked")

    useEffect(()=>{
        if(loaderData.subcategories){
            setSubcategories(loaderData.subcategories)
            setError(undefined)
        } 
        if(loaderData.error) setError(loaderData.error)
    }, [loaderData])

    function startEdit(id, mode){
        setEditParams({id, mode})
    }

    function stopEdit(){
        setEditParams({id: undefined, mode: undefined})
    }

    function removeSubcat(id){
        setSubcategories(oldState => {
            let newState = [...oldState]
            const index = newState.findIndex(sc => sc.id == id)
            newState.splice(index,1)
            return newState
        })
        stopEdit()
    }

    function updateSubcat(updatedSubcat){
        setSubcategories(oldState =>{
            let newState = [...oldState]
            const index = newState.findIndex(sc => sc.id == updateSubcat.id)
            if(!unchecked && categoryId && updatedSubcat.skillCategoryId != categoryId ){
                newState.splice(index, 1)
            }else{
                newState.splice(index, 1, updatedSubcat)
            }
            return newState
        })
        stopEdit()

    }
    function addSubcat(newSubcat){
        newSubcat.sort = findSkillSort(newSubcat.sortName)
        if(categoryId && newSubcat.skillCategoryId != categoryId) return;
        setSubcategories(oldState =>{
            let newState = [...oldState]
            newState.push(newSubcat)
            return newState
        })
        stopEdit()
    }

    async function markChecked(id){
        const apipath = `${apipaths.parameters.subcategory}/checked/${id}`
        try{
            let returnData = await put(apipath)
            removeSubcat(id)
        }
        catch(err){
            setError(err.message)
        }
    }

    return(
        <div>
            <div>
                <Button buttonType="standard" type="standard" onClick={()=>startEdit(-1, "add")}>Add New</Button>
                {editParams.mode === "add" && <SubcategoryEditForm notifyAdd={addSubcat} cancelEdit={stopEdit} catId={categoryId}/>}
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {subcategories.map((sc, index)=>(
                        <>
                            <tr key={`details${index}`}>
                                <td>{sc.name}</td>
                                <td>
                                    {unchecked && <Button buttonType="min" type="button" onClick={()=>markChecked(sc.id)}>Check</Button>}
                                    <Button buttonType="min" type="button" onClick={()=>startEdit(sc.id, "update")}>Update</Button>
                                    <Button buttonType="min-cancel" type="button" onClick={()=>startEdit(sc.id, "delete")}>Delete</Button>
                                </td>
                            </tr>
                            <tr key={`forms${index}`}>
                                <td colSpan="2">
                                    {(editParams.id== sc.id && editParams.mode === "update") &&
                                       <SubcategoryEditForm subcategory={sc} sort={sc.sort} notifyUpdate={updateSubcat} 
                                       cancelEdit={stopEdit}/>}
                                       {(editParams.id==sc.id && editParams.mode==="delete")  &&
                                       <SubcategoryRemoveForm id={sc.id} categoryId={sc.skillCategoryId} sort={sc.sort}
                                        notifyRemove={removeSubcat} cancelEdit={stopEdit}/>}
                                </td>
                                
                            </tr> 

                        </>
                    ))}
                </tbody>
            </table>
             {loaderData && loaderData.error && <ErrorMessage message={loaderData.error}/>}
        </div>
    )

}


function findSkillSort(description){
    if(description === "Education") return 0
    if(description === "Professional Experience") return 1
    if(description === "Other Skills") return 2
}

export async function loaderSkillSubcategories({params, request}){
    const searchParams = new URL(request.url).searchParams
    const categoryId = searchParams.get("category")
    const unchecked = searchParams.get("unchecked")
    let returnData 
    try{
        if(unchecked){
            returnData = await get(apipaths.parameters.subcategory + "/unchecked")
        }else if(categoryId){
            returnData = await get(`${apipaths.parameters.subcategory}/category/${categoryId}`)
        }else{
            return undefined
        }
        const transformedData = returnData.map(sc=>( {...sc, sort: findSkillSort(sc.sortName)}))
        return {subcategories: transformedData}
    }catch(err){
        return {error: err.message}
    }

}