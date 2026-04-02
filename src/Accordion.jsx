import {useState} from 'react';


export default function Accordion(){
    const [active,setIndex]=useState(null);

    return(
        <>
        <h2>India,Pakistan</h2>

        <Panel 
         title="About"
         isActive={activeIndex===0}
         onShow={()=> setActiveIndex(0)}
        >
        With a population of..
        </Panel>
        <Panel
         title="Etymology"
         isActive={activeIndex==1}
         onShow={()=>setActiveIndex(1)}
        >
        With a population of..

        </Panel>
        </>
    );
}