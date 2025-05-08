import React, { useState } from "react";
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';

function Singin() {
    const [username, setUsername] = useState<string>('')
    const [passward, setPassward] = useState<string>('')
    const [checked, setChecked] = useState<boolean>(false);
    const [error, setError] = useState<string>("")

    function btnhander():void {
        if (username === "") return setError("Enter your username");
        else if (passward === "") return setError("Enter your Passward");
        else if (checked === false) return setError("Accept the policies");
        else setError("")
    }



    return (
        <div className="h-screen flex justify-center items-center">
            <div className=" md:w-[30%] h-[50%] border-2   flex flex-col justify-between py-8 items-center ">
                <h1 className="font-medium text-sm md:text-2xl">Welcome,please sign in</h1>
                <TextField className="w-[80%]" id="outlined-basic" label="Username" variant="outlined" value={username} onChange={((e:React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value))} />
                <TextField className="w-[80%]" id="outlined-basic" label="Passward" variant="outlined" value={passward} onChange={((e:React.ChangeEvent<HTMLInputElement>) => setPassward(e.target.value))} />
                <FormControlLabel required control={<Checkbox checked={checked} onChange={((e:React.ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked))} />} label="I accept the policies" />
                {error && <p className="text-red-600">{error}</p>}
                <Button className="w-[80%]" variant="contained" disableElevation onClick={btnhander}>Sign In</Button>
            </div>
        </div>
    )
}

export default Singin;
