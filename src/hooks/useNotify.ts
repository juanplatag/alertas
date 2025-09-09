import { toast, ToastOptions } from "react-toastify";

export default function useNotify() {
    type notifyPosition = 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center'
    
    function notifySucess(message:any, position: notifyPosition = 'top-right', autoClose = 2000, hideProgressBar = false){
        const notifyOptions: ToastOptions = {
            position,
            autoClose,
            hideProgressBar,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        }
        toast.success(message, notifyOptions);
    }

    function notifyWarn(message:any, position: notifyPosition = 'top-right', autoClose = 2000, hideProgressBar = false){
        const notifyOptions: ToastOptions = {
            position,
            autoClose,
            hideProgressBar,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        }
        toast.warn(message, notifyOptions);
    }

    function notifyError(message:any, position: notifyPosition = 'top-right', autoClose = 2000, hideProgressBar = false){
        const notifyOptions: ToastOptions = {
            position,
            autoClose,
            hideProgressBar,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        }
        toast.error(message, notifyOptions);
    }
    
    function notifyInfo(message:any, position: notifyPosition = 'top-right', autoClose = 2000, hideProgressBar = false){
        const notifyOptions: ToastOptions = {
            position,
            autoClose,
            hideProgressBar,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        }
        toast.info(message, notifyOptions);
    }

    function notifyLoading(message:any, position: notifyPosition = 'top-right', hideProgressBar = false){
        const notifyOptions: ToastOptions = {
            position,
            hideProgressBar,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        }
        return toast.loading(message, notifyOptions);
    }

    function notifyLoadingUpdate(id:any, render:any, type:any, autoClose = 2000, isLoading = false) {
        toast.update(id, { render, type, isLoading, autoClose});
    }

    return {
        notifySucess,
        notifyWarn,
        notifyError,
        notifyInfo,
        notifyLoading,
        notifyLoadingUpdate,
    }
}