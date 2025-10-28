import { Outlet, useActionData, useLoaderData, useNavigate } from "react-router";
import { apipaths, get, post, put } from "../../util/http";
import { useState, useEffect } from "react";
import Button from "../../UI/Button";
import SubscriptionForm from "../../components/Businesses/SubscriptionForm";
import ErrorMessage from "../../UI/ErrorMessage";

export default function SubscriptionStartPage(){

    const loaderData = useLoaderData();
    const actionData = useActionData()
    const [editMode, setEditMode] = useState(false)
    const navigate = useNavigate()
    const [error, setError] = useState()
    let subscription = undefined
    if(loaderData && loaderData.subscription) subscription = loaderData.subscription

    useEffect(()=>{
        if(actionData && actionData.newSubscription) setEditMode(false)
    },[actionData])

    async function cancelSubscription(){
        if(!subscription) return

        try{
            const returnData = await put(apipaths.subscriptionForBusiness.cancel + subscription.id)
            navigate(0)
        }catch(err){
            setError(err.message)
        }
    }

    return(
        <>
        <h3>My subscriptions</h3>
        {subscription?
        (<div>
            <h4>Current Subscription:</h4>
            <p>Active from 
                <span className="font-bold">{new Date(subscription.startDate).toLocaleDateString()} </span>
                to 
                <span className="font-bold">{new Date(subscription.endDate).toLocaleDateString()} </span>
            </p>
            <p>Total posts allowed: 
                <span className="font-bold">{subscription.allowance}</span>
            </p>
            <p> Posts submitted: 
                <span className = "font-bold">{subscription.vacancyPostsCount}</span>
            </p>
        </div>
        ):
        (<h4>No active subscription found</h4>)}
        <Button buttonType="standard" type="button" onClick= {()=>setEditMode(true)}>{subscription?"Renew":"Make"} Subscription</Button>
        <Button buttonType = 'cancel' type = "button" onClick = {cancelSubscription}>Stop Subscription</Button>
        {editMode && 
            <SubscriptionForm onCancel={()=>setEditMode(false)} actionData={actionData}/>}
        <Button buttonType= "standard" type="button" onClick={()=>navigate('history')}>Subscription History</Button>
        {error && <ErrorMessage message={error}/>}
        <Outlet/>
        </>
    )

}


export async function loaderSubscriptionBusiness({request, params}){
    try{
        const subscription = await get(apipaths.subscriptionForBusiness.current)
        return {subscription}
    }catch(err){
        return {error : err.message}
    }

}

export async function submitRenewBusinessSubscription({request, params}){

    const fd = await request.formData();
    if(!fd) return;
    const submitData = Object.fromEntries(fd.entries());
    if(submitData.replaceExisting === 'on') submitData.replaceExisting = true
    console.log(submitData)
    try{
        const returnData = await post(apipaths.subscriptionForBusiness.general, submitData);
        if(returnData.validationErrors) return {validationErrors : returnData.validationErrors}
        return {newSubscription : returnData}
    }catch(err){
        return {error: err.message}
    }
}