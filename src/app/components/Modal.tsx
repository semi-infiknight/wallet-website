
import { useEffect, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  modalClass?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  modalClass = "justify-center items-center flex overflow-hidden  fixed right-0 h-screen z-50  bg-opacity-40 outline-none focus:outline-none w-full w-screen",
}) => {

      const modalRef = useRef<HTMLDivElement>(null);


  if (!isOpen) {
    return null;
  }

      const handleClickOutside = (event: MouseEvent) => {
        console.log('hsd',modalRef.current,event.target)
        if (
          modalRef.current 
        ) {
          if (isOpen) {
            // Check if modal is actually open before calling onClose
            onClose();
          }
        }
      };

    useEffect(() => {

      if (isOpen) {
        document.addEventListener("click", handleClickOutside);
      }

      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, [isOpen]);


  return (
    <div className={modalClass} ref={modalRef}>
      <div className="relative my-6 mx-auto w-screen h-screen overflow-hidden ">
        {/*content*/}
        <div className=" bg-white  bg-opacity-80 border-0 rounded-lg shadow-lg relative flex flex-col w-full h-screen  outline-none focus:outline-none">
         
          {/*body*/}
          <div className="relative p-6 m-auto">
            {
              children
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
