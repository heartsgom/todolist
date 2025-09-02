import React from 'react'
import { Icon, TextField } from '@mui/material'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { IconButton } from '@mui/material';

const TodoCard = () => {
  return (
    <>
        <div className="relative flex w-[57vw] h-25 rounded-[2.5rem] bg-zinc-50 items-center justify-between">
            <figure className="flex bg-[#B6A08B] h-full w-30 items-center justify-center rounded-l-[2.5rem]">
                <ImageOutlinedIcon sx={{fontSize: 60, color: "#ffffff"}} />
            </figure>
            <div className="flex w-full justify-center mx-3 pr-6">
                <TextField fullWidth id='taskName' label='Enter new task here' variant='standard' />
            </div>
            <div className="absolute -right-6 top-0 bottom-0 m-auto h-14 w-14">
                <IconButton>
                    <AddCircleIcon sx={{fontSize: 40, color: "#0A1F56"}} />
                </IconButton>
            </div>
        </div>
    </>
  )
}

export default TodoCard