import { useContext, useState, useEffect } from "react";
import { apipaths, get, post, put } from "../../util/http";
import { authContext } from "../../store/auth_context";
import FormTextarea from "../../UI/FormTextArea";
import Button from "../../UI/Button";
import ErrorMessage from "../../UI/ErrorMessage"

export default function ApplicationForm({applicationId, vacancyId, closeDialog}){

    const [application, setApplication]= useState({})
    const [error, setError] = useState(undefined)
    const [validationErrors, setValidationErrors] = useState()
    const {userDetails} = useContext(authContext)
    let applicantId
    if(userDetails && userDetails.role === "applicant"){
        applicantId = userDetails.entityid
    }

    useEffect(()=>{
        async function getApplication(){
            try{
                const apiData = await get(`${apipaths.application.generalForApplicant}/${applicationId}`)
                setApplication(apiData)
            }catch(err){
                setError(err.message)
            }
        }
        if(applicationId){
            getApplication();
        }
    }, [applicationId])

   async function handleSubmit(event){
        event.preventDefault()
        const fd = new FormData(event.target)
        const applicationText = fd.get("applicationText")
        const submitData = {applicantId, applicationText, vacancyId}
        let apiData
        try{
            if(applicationId){
                submitData.Id = applicationId
                apiData = await put(apipaths.application.generalForApplicant, submitData)
                
            }else{
                apiData = await post(apipaths.application.generalForApplicant, submitData)
            }
            if(apiData.validationErrors) setValidationErrors(apiData.validationErrors)
            else closeDialog()
        }catch(err){
            setError(err.message)
        }
    }

    return (
      <>
        <form onSubmit={handleSubmit} >
            <h3 className="mb-3">{application?"Post ":"Edit "}application</h3>
            <FormTextarea name="applicationText" label="Write us about your application"
            expanded={true} defaultValue={(application && application.applicationText)?application.applicationText:""}
             rows="10" cols="50"/>
            <Button buttonType="standard-grey">Submit</Button>
            <Button buttonType="cancel" type="button" onClick={closeDialog}>Cancel</Button>
        </form>
        {error && <ErrorMessage message={error}/>}
        {validationErrors && <ErrorMessage validationErrors={validationErrors}/>}
      </>
    )





}

