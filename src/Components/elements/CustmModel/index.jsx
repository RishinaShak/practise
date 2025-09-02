import { Modal } from 'antd'
import React from 'react'


const CustomModel = ({header, ...props }) => {
  return (
   <Modal

   title={header}
   
   
   {...props}
   >

   </Modal>
  )
}

export default CustomModel
