import {useState} from 'react'

export default function Panel({title,isActive,onShow}){
    return(
        <div>
          <h2>{title}</h2>
          {isActive ? (
            <p>Content is visible</p>
          ): (
            <button onClick={onShow}>Show</button>
          )}

        </div>
    );
}
