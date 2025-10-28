import { useLoaderData, useActionData, Form, Link } from "react-router";
import { apipaths, del, get, post, put } from "../../../util/http";
import { useState } from "react";
import { useEffect } from "react";
import { act } from "react";
import Button from "../../../UI/Button";
import FormInput from "../../../UI/FormInput";
import ErrorMessage from "../../../UI/ErrorMessage";


export default function RegionsPage(){

    const loaderData = useLoaderData()
    const actionData = useActionData()
    const [regions, setRegions] = useState([])
    const [error, setError] = useState()
    const [validationErrors, setValidationErrors] = useState()
    const [editParams, setEditParams] = useState({mode: "none", id: undefined})

    function changeEditParams(mode, id){
        setEditParams({mode, id})
    }
    
    function cancelEdit(){
        setError()
        setValidationErrors()
        setEditParams({mode: "none", id: undefined})
    }

    useEffect(()=>{
        if(loaderData && loaderData.regions){
            setRegions(loaderData.regions)
        }else if(loaderData && loaderData.error){
            setError(loaderData.error)
        }
    }, [loaderData])

    useEffect(()=>{
        if(actionData && actionData.newRegion){
            setRegions(oldState =>{
                const newState = [...oldState]
                newState.push(actionData.newRegion)
                return newState
            })
            cancelEdit()
        }
        if(actionData && actionData.updatedRegion){
            setRegions(oldState => {
                const newState = [...oldState]
                const index = newState.findIndex(r => r.id === actionData.updatedRegion.id)
                newState[index] = actionData.updatedRegion
                return newState
            })
            cancelEdit()
        }
        if(actionData && actionData.validationErrors){
            setValidationErrors(actionData.validationErrors)
        }
        if(actionData && actionData.error){
            setError(actionData.error)
        }
    }, [actionData])

    async function deleteRegion(id){
        if(!window.confirm("Do you want to delete this region?")) return
        try{
            const result = await del(`${apipaths.parameters.region}/${id}`)
            setRegions(oldState =>{
                const newState = [...oldState]
                const index = newState.findIndex( r => r.id === id)
                newState.splice(index, 1)
                return newState
            })
            changeEditParams("none", undefined)
        }
        catch(err){
            setError(err.message)
        }
    }


    return (
        <div>
            <h2>Regions</h2>
            {error && <ErrorMessage message={error}/>}
            {validationErrors && <ErrorMessage validationErrors={validationErrors}/>}
            <Button buttonType="standard" type= "button" onClick={()=>changeEditParams("add", undefined)}>Add new</Button>
            {editParams.mode === "add" && (
                <Form method="post" className="bg-stone-200">
                    <FormInput label= "Region Name" name= "name" inline = {true} expanded = {true}/>
                    <Button buttonType = "min">Submit</Button>
                    <Button buttonType = "min-cancel" type= "button" onClick = {cancelEdit}>Cancel</Button>
                </Form>
            )}
            
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {regions.map((region, index) =>
                        <>
                        <tr key={'r' + index}>
                            <td>{region.name}</td>
                            <td>
                                <Button buttonType= "min" type = 'button' onClick = {()=> changeEditParams("update", region.id)}>Change</Button>
                                <Button buttonType = "min-cancel" type = 'button' onClick = {()=> deleteRegion(region.id)}>Delete</Button>
                            </td>
                        </tr>
                        {(editParams.mode === "update" && editParams.id === region.id) &&(<tr key = {`a` + index}>
                            <td colSpan="2"><Form method="put" action={`?region=${region.id}`} className="bg-stone-200">
                                <FormInput label= "Region Name" name= "name" inline = {true} expanded = {true} defaultValue = {region.name}/>
                                <Button buttonType = "min">Submit</Button>
                                <Button buttonType = "min-cancel" type= "button" onClick = {cancelEdit}>Cancel</Button>
                                
                            </Form>
                            </td>
                        </tr>)}
                        
                        </>
                        )}
                    </tbody>
                </table>
            
        </div>
    )
}



export async function loaderRegions({request, params}){

    try{
        const returnData = await get(apipaths.parameters.region)
        return {regions: returnData}
    }catch(err){
        return {error: err.message}
    }
}

export async function submitRegions({request, params}){
    const fd = await request.formData();
    if(!fd) return
    let submitData =  {name: fd.get("name")}
    let returnData
    try{
        if(request.method === "POST"){
            returnData = await post(apipaths.parameters.region, submitData)
            if(returnData.validationErrors) return {validationErrors: returnData.validationErrors}
            return {newRegion : returnData}
        } else if(request.method === "PUT"){
            const searchParams = new URL(request.url).searchParams
            submitData.id = searchParams.get("region")
            returnData = await put(apipaths.parameters.region, submitData)
            if(returnData.validationErrors) return {validationErrors: returnData.validationErrors}
            return {updatedRegion: returnData}
        }
    }catch(err){
        return {error: err.message}
    }
}