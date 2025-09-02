import { TextField, Button } from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import theme from './Themes'
import { useState } from 'react'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main>
        <div className="container">
            <div className="flex h-screen justify-center items-center">
              <div className="flex flex-col w-[35vw] h-[65vh] justify-between pr-5 pl-5 pb-15 pt-15 md:pl-15 md:pr-15 rounded-4xl bg-zinc-50">
                <ThemeProvider theme={theme}> 
                  <div className="flex justify-center items-center text-3xl">
                    User Login
                  </div>
                  <div className="flex flex-col w-full h-[40%] justify-around mb-10">
                    <TextField required id="user" label="User" variant="standard" />
                    <TextField required type={showPassword ? 'text' : 'password'} id="password" label="Password" variant="standard" />
                  </div>
                  <div className="flex flex-row-reverse">
                    <Button href='/' variant="contained" color="primary" sx={{borderRadius: 5, maxWidth: '80px', minWidth: '80px'}}>Login</Button>
                  </div>     
                </ThemeProvider>
              </div>
            </div>
        </div>
    </main>
  )
}

export default Login