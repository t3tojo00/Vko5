export interface ItemState{
    id: string;
    name: string;
}
export interface ItemList{
    items:ItemState[];
}
export type ItemConfig=
 | {type:'add';df:{name:string}}
 | {type:'delete';df:{id:string}}

export function ItemReducer(is:ItemList,act:ItemConfig):ItemList{
    switch(act.type){
        case 'add':{
            const nitem:ItemState ={
                id: Math.floor((Math.random()*100)+1).toString(),
                name:act.df.name
            };
            return {...is,items:[...is.items,nitem]}
        }
        case 'delete':{
            return{
                ...is,
                items:is.items.filter((item) => item.id !== act.df.id),
            }
        }
        default:
            return is;
    }

}