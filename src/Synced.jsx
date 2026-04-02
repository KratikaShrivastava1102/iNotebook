import {useState} from 'react';
import Input from './Input';
export default function SyncedInputs(){
    const [text,setText] =useState('');

    return(
        <>
        <Input
        label="First Input"
        text={text}
        setText={setText}
        />

        <Input
        label="Second Input"
        text={text}
        setText={setText}
        />
        </>
    )
}