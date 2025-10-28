import { useEffect, useRef } from "react";
import {createPortal} from "react-dom"

export default function Modal({openDialog, children}){
    const dialog = useRef();

    useEffect(()=>{
        if(openDialog){
            dialog.current.showModal();
        }else{
            dialog.current.close();
        }
    }, [openDialog])


    return(
        createPortal(
            (
                <dialog ref={dialog} className="bg-violet-900 text-stone-200 p-3 m-auto w-2/5">
                    {children}
                </dialog>
            ),document.getElementById("modal")
        )
    )
}