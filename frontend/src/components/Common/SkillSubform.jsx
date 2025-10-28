import { useRef, useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { apipaths, get, post } from "../../util/http";
import FormDropdown from "../../UI/FormDropdown";
import Button from "../../UI/Button";
import FormInput from "../../UI/FormInput"
import FormTextarea from "../../UI/FormTextArea";
import ErrorMessage from '../../UI/ErrorMessage'
import CategorySelect from './CategorySelect'
import SubcategorySelect from "./SubcategorySelect";
import LevelSelect from "./LevelSelect";
import SkillSortSelect from "./SkillSortSelect";


export default function SkillSubform({sort, index, remove, mode}){
    const {resetField, setValue, getValues, watch}= useFormContext();

    const sorts = ["education", "experience", "otherSkills"]

    const [insertSubcStatus, setInsertSubcStatus] = useState("none")
    const [error, setError] = useState(undefined)
  
    let path;
    if(mode === "applicant-edit"){
        path = `${sorts[sort]}.${index}`
    }else if(mode === "vacancy-edit" || "vacancy-search"){
        path = `skills.${index}`
    }
    const selectedCategory = watch(`${path}.skillCategoryId`)
    const selectedSubcategory = watch(`${path}.skillSubcategoryId`)
    
    const selectedSort = (mode==="vacancy-edit|"||"vacancy-search")? watch(`skills.${index}.skillSort`):undefined
           

    function triggerSubcategoryUpdate(){
        setNeedsSubcategoryUpdate(true)
        if(mode !=="applicant-edit") triggerLevelUpdate()
    }
    function triggerLevelUpdate(){
        setNeedsLevelUpdate(true)
    }
    function startAddSubcategory(){
        setInsertSubcStatus("started")
    }
    function triggerAddSubcategory(){

        setInsertSubcStatus("set")
    }
    function cancelAddSubcategory(){
        setInsertSubcStatus("none")
    }

    function addSubcategoryFromApi(newSubcategory){
        setSubCategories(oldSubcategories =>{
            return [...oldSubcategories, newSubcategory]
        })
    }

    

    useEffect(()=>{
         async function postSubcat(){
        if(insertSubcStatus === "set"){
      
            const  skillCategoryId = getValues(`${path}.skillCategoryId`)
            const name = getValues(`${path}.newSubc`)
            
            try{
                const data = await post(apipaths.addupdateSkillSubcategory, {skillCategoryId, name})
              //  addSubcategoryFromApi(data)
                setValue(`${sorts[sort]}.${index}.skillSubcategoryId`, data.id)
                setInsertSubcStatus("none")
                setError(undefined)
            }catch(err){
                setError(err.message)
                setInsertSubcStatus("started")
            }
        }
    }
    postSubcat()
    }   , [insertSubcStatus])

    let output=""

    if(mode === "applicant-edit"){
        output = (
            <div>
                <CategorySelect
                small={true} sort={sort} setError={setError} label="Skill Category" 
                name={`${sorts[sort]}.${index}.skillCategoryId`}                
                />              
                {(insertSubcStatus === "none")?(
                    <>
                    <SubcategorySelect
                    small={true} label="Skill Specification" name={`${path}.skillSubcategoryId`}
                      selectedCategory={selectedCategory} setError={setError}
                      />       
                    <Button type="button" buttonType="min" onClick={startAddSubcategory}>Add new</Button>
                </>):
                (<>
                    <FormInput inline={true} small={true} name={`${path}.newSubc`} label="New specification"
                     withUseForm={true}/>
                    <Button type="button" buttonType="min" onClick={triggerAddSubcategory}>Add</Button>
                    <Button type="button" buttonType="min-cancel" onClick={cancelAddSubcategory}>Cancel</Button>
                </>)}
                <LevelSelect name={`${path}.skillLevelId`}
                small={true} label="Level" sort = {sort} selectedCategory={selectedCategory} 
                selectedSubcategory= {selectedSubcategory} setError={setError}
                />                    
                {sort!==2 &&(<FormInput inline={true} small={true} name={`${sorts[sort]}.${index}.institution`} label={sort==0?'School/University':'Company'}
                     withUseForm={true}/>)}
                <FormTextarea inline={true} small={true} name={`${path}.description`}label='Description'
                     withUseForm={true}
                    cols="30" rows="3"/>
                {sort!==2 &&(<>
                    <FormInput inline={true} small={true} name={`${path}.dateFrom`} label='Start date'
                    withUseForm={true}
                    type='date'/>
                     <FormInput inline={true} small={true} name={`${path}.dateTo`} label='End date'
                     withUseForm={true}
                    type='date'/>                
                </>)}
                <Button buttonType="min" onClick={()=>{remove(index)}}>Delete</Button>
            </div>
        )
    }else if(mode === "vacancy-edit"){
        output = (
            <div>
                <SkillSortSelect name={`${path}.skillSort`} label="Type of skill" small={true}/>
                <CategorySelect name={`${path}.skillCategoryId`} label="Category" small={true} 
                setError={setError} sort={selectedSort}/>
                {(insertSubcStatus === "none")?(
                    <>
                    <SubcategorySelect
                    small={true} label="Skill Specification" name={`${path}.skillSubcategoryId`}
                      selectedCategory={selectedCategory} setError={setError}
                      />       
                    <Button type="button" buttonType="min" onClick={startAddSubcategory}>Add new</Button>
                </>):
                (<>
                    <FormInput inline={true} small={true} name={`${path}.newSubc`} label="New specification"
                     withUseForm={true}/>
                    <Button type="button" buttonType="min" onClick={triggerAddSubcategory}>Add</Button>
                    <Button type="button" buttonType="min-cancel" onClick={cancelAddSubcategory}>Cancel</Button>
                </>)}
                <LevelSelect name={`${path}.skillLevelId`}
                small={true} label="Level" sort = {selectedSort} selectedCategory={selectedCategory} 
                selectedSubcategory= {selectedSubcategory} setError={setError}
                /> 
                <FormInput name={`${path}.duration`} label="Minimum Duration (Months)" inline={true} withUseForm={true} small={true} type="number"/>
                <FormInput name={`${path}.required`} label="Required" type="checkbox" inline={true} withUseForm={true} small={true}/>
                <Button buttonType="min" onClick={()=>{remove(index)}}>Delete</Button>
            </div>

        )
    }else if(mode==="vacancy-search"){
        output = (
            <div>
                <SkillSortSelect name={`${path}.skillSort`} label="Type of skill" small={true}/>
                <CategorySelect name={`${path}.skillCategoryId`} label="Category" small={true} 
                setError={setError} sort={selectedSort}/>
                <SubcategorySelect
                small={true} label="Skill Specification" name={`${path}.skillSubcategoryId`}
                    selectedCategory={selectedCategory} setError={setError}
                    />       
                 
                <LevelSelect name={`${path}.skillLevelGrade`} gradeValue={true}
                small={true} label="Level" sort = {selectedSort} selectedCategory={selectedCategory} 
                selectedSubcategory= {selectedSubcategory} setError={setError}
                /> 
                {selectedSort==1 && <FormInput name={`${path}.skillDuration`} label="Maximum Duration (Months)" inline={true} withUseForm={true} small={true} type="number"/>}
                <Button buttonType="min" onClick={()=>{remove(index)}}>Delete</Button>
            </div>)
    }

    


    return(
        <div>
            {output}
            {error && <ErrorMessage message={error}/>}
        </div>
    )
    
}