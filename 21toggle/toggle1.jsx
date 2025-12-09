import {} from 'react';

function Toaster({ msg, state = "fa-solid fa-circle-check" }) {
  return (
    <dialog open="" className="fixed top-3">
    <div
        id="toast-success"
        className="flex items-center w-full max-w-xs p-4 text-gray-500 bg-white rounded-lg shadow dark:text-gray-400 dark:bg-gray-800"
        role="alert"
    >
        <div className="inline-flex items-center justify-center w-8 h-8 text-green-500 bg-green-100 rounded-lg dark:bg-green-800 dark:text-green-200">
            <i className={state}></i>
            <span className="sr-only">icon</span>
        </div>
        <div className="ml-3 mr-2 text-sm font-normal w-max min-w-[75px]">
            {msg}
        </div>
        <button
            type="button"
            className="ml-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-1 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700"
            data-dismiss-target="#toast-success"
            aria-label="Close"
        >
            <span className="sr-only">Close</span>
            <i className="fa-solid fa-xmark"></i>
        </button>
    </div>
</dialog>
    
  )
}