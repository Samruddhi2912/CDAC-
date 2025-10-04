import React, { useState , useRef, useCallback, useMemo, useEffect } from 'react'

const PassGen = () => {
    let length = useRef(8)
    let password = useRef("")
    const [isDigit , setIsDigit] = useState(false);
    const [isSC , setIsSC] = useState(false);
    const [character , setCharacter]=useState("QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm");

    useEffect( ()=>{
        setCharacter("QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm")
         if(isDigit){
            setCharacter(character+"1234567890");
         }
         if(isSC){
            setCharacter(character+"!@#$%^&*()_+-=<>?,./;':{}[]");
         }
    } , [isDigit , isSC])


    const generatePassword = useCallback( function (s){
        let pass="";
        for(let i=0 ; i<length.current.value ; i++){
            pass+=s[Math.floor(Math.random()*s.length)];
        }
        return pass;
    } , [] )

    const handelClick = useCallback(()=>{
        const pass =generatePassword(character );
        password.current.value=pass;
    } , [character])
    
   
    

  
  return (
    <div>
        <h1>this is a password generator</h1>
        <input readOnly ref={password}/>
        <br/>
        <label htmlFor='legth'> Enter length :</label>
        <input type='number' name='length' defaultValue={8} ref={length}/>
        <br></br>
        <label htmlFor='digit'> digit</label>
        <input type='checkbox' name="digit" onChange={()=>{ setIsDigit((pre)=>!pre) }}/>
        <br></br>
        <label htmlFor='SpacialChar' > SpacialChar</label>
        <input type='checkbox' name="SpacialChar" onChange={()=>{ setIsSC((pre)=>!pre) }}/>
        <br></br>

        <button onClick={handelClick}>Generate</button>
        
    </div>
  )
}

export default PassGen