import { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [number, setNumber] = useState(false);
  const [length, setLength] = useState(13);
  const [character, setCharacter] = useState(false);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(()=>{
    let pass=""
    let str=""
    if (number) {
      str+="1234567890"
    }
    if (uppercase) {
      str+= "QWERTYUIOPASDFGHJKLZXCVBNM"
    }
    if (lowercase) {
      str+="qwertyuiopasdfghjklzxcvbnmm"
    }
    if(character){
      str+= "!@#$%^&*-_=+?<>"
    }

    for(let i =1 ; i<= length ; i++){
      let char = Math.floor(Math.random()*str.length + 1);
      pass += str.charAt(char);
    };
        
    
    setPassword(pass)
  },[number,character,length,uppercase,lowercase,setPassword])

  useEffect(()=>{
    generatePassword()
  },[number,length,uppercase,lowercase,character,setPassword])

  const passwordRef =useRef(null);

  const copy = useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  return (
    <div className="flex h-screen justify-center items-center bg-[#C599B6]">
      <div className="w-full max-w-fit flex flex-col gap-3 rounded-md  bg-gray-500 px-5 py-3 capitalize text-[#FAD0C4]  ">
        <h1 className="text-xl w-full text-center">password generator </h1>
        <div className="flex overflow-hidden rounded-lg">
          <input
            type="text"
            id="password"
            placeholder="Password"
            value={password}
            ref={passwordRef}
            readOnly
            className="px-5 py-3 bg-[#FFF7F3] font-bold outline-none w-full text-[#205781]"
          />
          <button 
            onClick={()=>{copy()}}
            className="px-5 py-0.5 hover:scale-120  text-[#205781] bg-[#E9A5F1]">
            Copy
          </button>
        </div>
        <div className="flex gap-3 w-fit">
          <div>
            <input
              type="range"
              id="length"
              min={8}
              max={100}
              value={length}
              onChange={(e)=> setLength(e.target.value)}
              className="cursor-pointer accent-[#E9A5F1] border-2 border-blue-400 "
            />
            <label htmlFor="length" className="">
              length:{length}
            </label>
          </div>
          <div>
            <input
              type="checkbox"
              defaultValue={number}
              id="number"
              className=""
              onChange={()=>{setNumber((prev) => !prev)}}
            />
            <label htmlFor="number"> Number</label>
          </div>
          <div>
            <input
              type="checkbox"
              defaultChecked={uppercase}
              id="uppercase"
              className=""
              onChange={()=>{
                setUppercase((prev)=>!prev)
              }}
            />
            <label htmlFor="uppercase"> uppercase</label>
          </div>
          <div>
            <input
              type="checkbox"
              defaultChecked={lowercase}
              id="lowercase"
              className=""
              onChange={()=>{setLowercase((prev) => !prev)}}
            />
            <label htmlFor="lowercase"> lowercase</label>
          </div>
          <div>
            <input
              type="checkbox"
              defaultChecked={character}
              id="character"
              className=""
              onChange={()=>{setCharacter((prev) => !prev)}}
            />
            <label htmlFor="character"> character</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
