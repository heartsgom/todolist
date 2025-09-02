import React from 'react'
import { TextField, Button } from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import theme from './Themes'
import TodoCard from './TodoCard'


const Todo = () => {
  return (
    <main>
        <div className="flex flex-col h-screen w-screen justify-between items-center px-30">
            <div className="border-b-2 pb-2 pt-10 px-1 w-[60vw] flex justify-start items-center">
                <input type="text" id="title" name="title" placeholder='To do list title' className="title-text text-4xl" />
            </div>
            <div className="h-full my-5">
              <TodoCard />
            </div>
            <div className="border-t-1 pb-8 pt-2 pr-5 w-[60vw] flex flex-row-reverse">
              <ThemeProvider theme={theme}>
                <div className="w-[170px] flex justify-between">
                  <Button size='small' variant="outlined" color="secondary" sx={{borderRadius: 5, maxWidth: '80px', minWidth: '80px'}}>cancel</Button>
                  <Button size='small' variant="contained" color="primary" sx={{borderRadius: 5, maxWidth: '80px', minWidth: '80px'}}>save</Button>
                </div>
              </ThemeProvider>
            </div>
        </div>
    </main>
  )
}

export default Todo