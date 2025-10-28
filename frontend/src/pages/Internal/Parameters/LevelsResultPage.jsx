import { useLoaderData, useSearchParams } from "react-router";
import { apipaths, del, get } from "../../../util/http";
import { useState, useEffect } from "react";
import Button from "../../../UI/Button";
import LevelEditForm from "../../../components/Parameters/LevelEditForm";
import ErrorMessage from "../../../UI/ErrorMessage";

export default function LevelsResultPage(){

    const loaderData = useLoaderData()
    const [levels, setLevels] = useState([])
    const [error, setError] = useState([])
    const [criteria, setCriteria] = useState({field:undefined, value: undefined})
    const [editParams, setEditParams] = useState({id: undefined, mode:undefined})
    const [searchParams, setSearchParams] = useSearchParams()

    useEffect(()=>{
        let newCriteria
      
        if(searchParams.get("subcategory")) {
            newCriteria = {field: "skillSubcategoryId", value: searchParams.get("subcategory")}
        }
        else if(searchParams.get("category")){
            newCriteria ={field: "skillCategoryId", value: searchParams.get("category")}
        }
        else if(searchParams.get("sort")){
            newCriteria ={field: "skillSort", value: searchParams.get("sort")}
        }
        setCriteria(newCriteria)
        if(loaderData.levels) setLevels(loaderData.levels.filter(l =>l[newCriteria.field] == newCriteria.value))
        if(loaderData.error) setError(loaderData.error)
    }, [loaderData, searchParams])

    function startEdit(id, mode){
        setEditParams({id, mode})
    }

    function stopEdit(){
        setEditParams({id:undefined, mode: undefined})
    }

    function addLevel(level){
        setLevels(oldState =>{
            let newState = [...oldState, level]
            return newState
        })
        stopEdit()
    }

    function updateLevel(level){
        setLevels(oldState=>{
            let newState = [...oldState]
            const index = newState.findIndex(l => l.id == level.id)
            newState.splice(index, 1, level)
            return newState
        })
        stopEdit()
    }

    function removeLevel(id){
        setLevels(oldState =>{
            let newState = [...oldState]
            const index = newState.findIndex(l => l.id == id)
            newState.splice(index,1)
            return newState
        })
        stopEdit()
    }

    async function deleteLevel(id){
        setError(undefined)
        startEdit(id, "delete")
        const apipath= `${apipaths.parameters.level}/${id}`
       
        try{
            const returnData = await del(apipath)
            removeLevel(id)
        }catch(err){
            setError(err.message)
        }
    }

    return (
        <div>
            <div>
                <Button buttonType="standard" type="button" onClick={()=>startEdit(-1, "add")}>Add New </Button>
                {editParams.mode==="add" && <LevelEditForm criteria={criteria} notifyAdd={addLevel}
                cancelEdit={stopEdit}/>}
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {levels.map((level, index)=>(
                        <><tr key={`l${index}`}>
                            <td>{level.name}</td>
                            <td>{level.grade}</td>
                            <td>
                                <Button buttonType="min" type="button" onClick={()=>startEdit(level.id, "update")}>Edit</Button>
                                <Button buttonType="min-cancel" type="button" onClick={()=>deleteLevel(level.id)}>Delete</Button>
                            </td>
                        </tr>
                        {(editParams.id== level.id && editParams.mode==="delete" && error) && 
                        <ErrorMessage message={error}/>}
                        {(editParams.id == level.id && editParams.mode==="update") &&
                            <tr key = {`f${index}`}>
                                <td colSpan="3">
                                    <LevelEditForm criteria={criteria} level={level} notifyUpdate={updateLevel} cancelEdit={stopEdit}/>
                                </td>
                            </tr>
                        }
                        </>))}
                </tbody>
            </table>
            {(loaderData && loaderData.error) && <ErrorMessage message={loaderData.error}/>}
        </div>
    )
    

}

export async function loaderLevels({request, params}){
    const searchParams = new URL(request.url).searchParams
    let apipath = apipaths.parameters.level + "?";
    if(searchParams.get("subcategory")) apipath += `subcategory=${searchParams.get("subcategory")}`
    else if(searchParams.get("category")) apipath += `category=${searchParams.get("category")}`
    else if(searchParams.get("sort")) apipath += `sort=${searchParams.get("sort")}`
    else return
    try{
        const data = await get(apipath)
        return {levels: data}
    }
    catch(err){
        return {error: err.message}
    }

}