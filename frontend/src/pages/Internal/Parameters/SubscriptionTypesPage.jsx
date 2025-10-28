import { useEffect, useState } from "react";
import { apipaths, del, get, post, put } from "../../../util/http";
import { useActionData, useLoaderData } from "react-router";
import Button from "../../../UI/Button";
import SubscriptionTypeForm from "../../../components/Common/SubscriptionTypeForm";
import ErrorMessage from "../../../UI/ErrorMessage";


export default function SubscriptionTypesPage(){

    const [types, setTypes] = useState([])
    const [error, setError] = useState()
    const [validationErrors, setValidationErrors] = useState()
    const [editMode, setEditMode] = useState({mode: "none", id: undefined})
    const loaderData = useLoaderData()
    const actionData = useActionData()

    function cancelEdit(){
        setEditMode({mode: "none", id: undefined})
        setError(undefined)
        setValidationErrors(undefined)
    }

    function startEdit(mode, id){
        setEditMode({mode, id})
    }

    async function deleteType(id){
        try{
            const result = await del(`${apipaths.parameters.subscType}/${id}`)
            const index = types.findIndex(t => t.id === id)
            setTypes(oldState => {
                let newState = [...oldState]
                newState.splice(index, 1)
                return newState
            })
        }catch(err){
            setError(err.message)
        }
    }

    useEffect(()=>{
        if(loaderData && loaderData.types) setTypes(loaderData.types)
        if(loaderData && loaderData.error) setError(loaderData.error)
    },[loaderData])

    useEffect(()=>{
        if(actionData && actionData.newType){
            cancelEdit()
            setTypes(oldState =>{
                let newState = [...oldState]
                newState.push(actionData.newType)
                return newState
            })
        }else if (actionData && actionData.updatedType){
            cancelEdit()
            const id = actionData.updatedType.id
            setTypes(oldState =>{
                let newState = [...oldState]
                const index = newState.findIndex(t => t.id === id)
                newState.splice(index, 1, actionData.updatedType)
                return newState
            })
        }else if (actionData && actionData.validationErrors){
            setValidationErrors(actionData.validationErrors)
        }else if(actionData && actionData.error){
            setError(actionData.error)
        }
    }, [actionData])

    const euroFormatter = new Intl.NumberFormat('el-GR', {
        style: 'currency',
        currency: "EUR"
    })


    return (
        <div>
            <h3>Manage subscription types</h3>
            <Button buttonType="standard" type= "button" onClick = {()=>startEdit("add", undefined)}>Add new</Button>
            {editMode.mode === "add" &&
                <SubscriptionTypeForm validationErrors={validationErrors}  onCancel = {cancelEdit}/>}
            {error &&<ErrorMessage message={error}/>}
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Duration in Days</th>
                        <th>Allowed posts</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {types.map((type, index) =>(
                        <>
                        <tr key={`t${type.id}`}>
                            <td>{type.name}</td>
                            <td>{euroFormatter.format(type.price)}</td>
                            <td>{type.durationDays}</td>
                            <td>{type.allowance}</td>
                            <td>
                                <Button type="button" buttonType="min" onClick={()=>startEdit('update', type.id)}>Edit</Button> 
                                <Button type= "button" buttonType= "min-cancel" onClick={()=>deleteType(type.id)}>Delete</Button>
                            </td>
                        </tr>
                        {(editMode.mode === 'update' && editMode.id === type.id )&& 
                            <tr>
                                <td colSpan="5">
                                    <SubscriptionTypeForm type={type} onCancel={cancelEdit} validationErrors={validationErrors}/>
                                </td>
                            </tr>}
                        </>
                    ))}
                </tbody>
            </table>
        </div>
    )

}

export async function loaderSubscTypes({request, params}){
    try{
        const data = await get(apipaths.parameters.subscType)
        return {types : data}
    }catch(err){
        return {error : data}
    }
}

export async function submitSubscTypes({request, params}){
    const fd = await request.formData();
    if(!fd) return
    const submitData = Object.fromEntries(fd.entries())
    let submitMethod
    let result = {}
    let resultName
    if(request.method === "POST"){
        submitMethod = post
        resultName = "newType"
    }
    else if(request.method === "PUT"){
            let searchParams = new URL(request.url).searchParams
            submitData.id = searchParams.get("type")
            submitMethod = put
            resultName = "updatedType"
        
    }else{
        return
    }

    try{
        const apiData = await submitMethod(apipaths.parameters.subscType, submitData)
        if(apiData.validationErrors) return {validationErrors: apiData.validationErrors}
        else {
            result[resultName] = apiData
            return result
        }
    }catch(err){
        return {error : err.message}
    }
}