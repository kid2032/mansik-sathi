import React, { useState } from 'react'
import Button from '../component/button'
import Modal from '../component/modal'

export default function Tutuk() {
    const [openModal, setopenModal] = useState(false)

  return (
    <div>
        <Modal modal={openModal} height={"500px"} setModal={setopenModal}>
        <div className=' flex flex-col justify-around relative overflow-y-auto'>
          <div>
            <h2 className='text-black  font-bold text-3xl'>Modal</h2>
          </div>
          <div className='text-red-400 '>
            <p className='font-medium'>
             
              An X mark (also known as an ex mark or a cross mark or simply an X or ex or a cross) is used to indicate the concept of negation (
                The X cross symbol, often represented as ✗ or ❌, generally signifies negation, incorrectness, or a negative response. It's commonly used to indicate something is wrong, not verified, or not accepted, similar to saying "no".
              

              Show all
              An X mark (also known as an ex mark or a cross mark or simply an X or ex or a cross) is used to indicate the concept of negation (
                The X cross symbol, often represented as ✗ or ❌, generally signifies negation, incorrectness, or a negative response. It's commonly used to indicate something is wrong, not verified, or not accepted, similar to saying "no".
              

              Show all An X mark (also known as an ex mark or a cross mark or simply an X or ex or a cross) is used to indicate the concept of negation (
                The X cross symbol, often represented as ✗ or ❌, generally signifies negation, incorrectness, or a negative response. It's commonly used to indicate something is wrong, not verified, or not accepted, similar to saying "no".
              

              Show all
              An X mark (also known as an ex mark or a cross mark or simply an X or ex or a cross) is used to indicate the concept of negation (
                The X cross symbol, often represented as ✗ or ❌, generally signifies negation, incorrectness, or a negative response. It's commonly used to indicate something is wrong, not verified, or not accepted, similar to saying "no".
              

              Show all An X mark (also known as an ex mark or a cross mark or simply an X or ex or a cross) is used to indicate the concept of negation (
                The X cross symbol, often represented as ✗ or ❌, generally signifies negation, incorrectness, or a negative response. It's commonly used to indicate something is wrong, not verified, or not accepted, similar to saying "no".
              

              Show all

            </p>
          </div>
          <div className='w-full text-end'>
            <Button name={"Close"} functionnow={() => setopenModal(false)} />
          </div>
        </div>
      </Modal>
      <div>
        <Button name={"Click Me"} functionnow={() => setopenModal(true)} />

      </div>
    </div>
  )
}
