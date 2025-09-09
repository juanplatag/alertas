import { Modal } from "react-bootstrap";

export interface DemoModalProps {
    open : boolean;
    onCancel: () => void;
    title?: string;
    size?: "lg" | "sm" | "xl";
    children?: React.ReactNode;

}

//export const ModalCrud = ({onOpen = false, onCancel, onSave}:DemoModalProps) => {
export const ModalCrud = ({ open,onCancel, title,size = "lg",children }:DemoModalProps) => {
//export default function ModalCrud({ open,onCancel, title,size = "lg",children }:DemoModalProps) {

   const modalContent = open ? (
  <>
       <Modal 
          onClose={onCancel} 
          size={size} 
          show={open} 
          onHide={onCancel}
          backdrop="static"
          keyboard={false}
          centered
      >
       {/*
           <Modal
        show={open}
        onHide={onCancel}
        backdrop="static"
        keyboard={false}
        size={size}
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
       */}
   
        <div className="modal-content">
            <div className="modal-header">
                    <h4 className="modal-title" id="myCenterModalLabel">{title}</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={onCancel}></button>
            </div>
            <div className="modal-body p-3">
                {children}
            </div>
        </div>
      </Modal>
  
  </>
        ) : null
  
        return (
          <>
            {modalContent}
          </>
      )
  }
  

/*
export const ModalCrud = ({onOpen = false, onCancel, onSave}:DemoModalProps) => {

 


  
  return (
    <>

         <div className={"modal fade bd-example-modal-sm " + (onOpen ? 'show' : '')}   id="exampleModalSmall staticBackdrop"  data-bs-backdrop="static" role="dialog" aria-labelledby="mySmallModalLabel" aria-hidden="true" style={{ display: onOpen ? "block" : "none" }}>
                                    <div className="modal-dialog modal-sm" role="document">
                                        <div className="modal-content">
                                            <div className="modal-header">
                                                <h6 className="modal-title m-0" id="mySmallModalLabel">Small Modal</h6>
                                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                            </div>
                                            <div className="modal-body text-center">
                                                <img src="assets/images/users/user-5.jpg" alt="" className="thumb-lg rounded-circle"/>
                                                <h5 className="mb-1">Good Morning!</h5> 
                                                <p className="mb-0 text-muted">Hi, Aaron Gish ! Congratulations.</p>                                                   
                                            </div>
                                            <div className="modal-footer">
                                                <button type="button" className="btn btn-de-secondary btn-sm" data-bs-dismiss="modal">Close</button>
                                                <button type="button" className="btn btn-de-primary btn-sm">Save changes</button>
                                            </div>
                                        </div>
                                    </div>
      </div>


    </>
  )
}
*/
