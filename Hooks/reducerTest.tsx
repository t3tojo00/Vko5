
import { useCallback, useEffect,useReducer} from "react";
import {ItemState,ItemReducer} from "../reducers/itemReducer";


export function reducerT(inititem:ItemState[] = []){
    const [state,dispatch] = useReducer(ItemReducer,{items:inititem})

    const addItem = useCallback((name:string) =>{
        if(!name.trim()) return;
        dispatch({type:'add',df:{name}},)
    },[])
    const delItem = useCallback((id:string) => {
        dispatch({type:'delete',df:{id}});
    },[])
    return{
        items: state.items,
        addItem,
        delItem,
    };
}