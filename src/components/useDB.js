import { useEffect, useState } from "react";

export const useDB = database=>{
    const [data, setData]=useState(null);

    useEffect(()=>{

        const dbRef=database.ref('todos');
        dbRef.on('value',snapshot=>{
            setData(snapshot.val());
        })

    },[])

    return data;
}