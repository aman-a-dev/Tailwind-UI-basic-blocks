function NestedCollapsible() {
  return (
    <details className="[&:open>summary]:ring-2 relative m-3" open>
      <summary className="p-2 px-3 list-none bg-blue-200 inline w-5 h-5 rounded-xl ring-blue-300">
        <i className="fa-solid fa-ellipsis"></i>
      </summary>
      <ul className="shadow-lg absolute left-10 top-10 flex flex-col gap-1 bg-blue-100 p-2 rounded">
        <details className="relative" open>
          <summary className="gap-x-5 p-1 px-2 bg-blue-200 flex justify-between items-center rounded transition-all delay-700 hover:bg-blue-300">
            <span className="w-[80px] overflow-x-scroll font-extrabold">Account</span>
            <i className="fa-solid fa-user-tie"></i>
          </summary>
          <ul className="shadow-lg absolute left-20 top-10 flex flex-col gap-1 bg-blue-100 p-2 rounded">
            <li className="gap-x-5 p-1 px-2 bg-blue-200 flex justify-between items-center rounded transition-all delay-700 hover:bg-blue-300">
              <span className="w-[80px] overflow-x-scroll font-extrabold">
                Settings
              </span>
              <i className="fa-solid fa-gears"></i>
            </li>
            <li className="gap-x-5 p-1 px-2 bg-blue-200 flex justify-between items-center rounded transition-all delay-700 hover:bg-blue-300">
              <span className="w-[80px] overflow-x-scroll font-extrabold">
                Logout
              </span>
              <i className="fa-solid fa-door-open"></i>
            </li>
          </ul>
        </details>
        <li className="gap-x-5 p-1 px-2 bg-blue-200 flex justify-between items-center rounded transition-all delay-700 hover:bg-blue-300">
          <span className="w-[80px] overflow-x-scroll font-extrabold">Settings</span>
          <i className="fa-solid fa-gear"></i>
        </li>
        <li className="gap-x-5 p-1 px-2 bg-blue-200 flex justify-between items-center rounded transition-all delay-700 hover:bg-blue-300">
          <span className="w-[80px] overflow-x-scroll font-extrabold">Dashboard</span>
          <i className="fa-solid fa-laptop-file"></i>
        </li>
      </ul>
  </details>
  )
}