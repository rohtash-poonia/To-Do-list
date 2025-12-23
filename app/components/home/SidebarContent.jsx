import Image from 'next/image'
import React from 'react'

export const    SidebarContent = () => {
  return (
    <div className='flex mx-auto max-w-[1440px] w-full'>
        <div className='bg-[#1E2839] hidden max-w-16 w-full'>
          {/* topsidebar button */}
        <div className='px-0.5 pt-4 pb-5 flex justify-between items-center'>
        <Image className='mx-auto ' src='/images/sidebar-bars.png' alt="sidebar-home" height={30} width={31} /></div>
        
        {/* bottom sidebar icons */}
        <div className='flex flex-col items-center gap-2'>

        <div className='w-12 h-11 flex items-center justify-center mx-auto'>
            {/* <Image  src='/images/home-icon.png' alt="sidebar-home" height={24} width={24} /> */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M9 22V12H15V22" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

        </div>
        <div className='w-12 h-11 flex items-center justify-center mx-auto'>
            {/* <Image  src='/images/setting-icon-sidebar.png' alt="sidebar-setting" height={24} width={24} /> */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M10.7611 1.40864C10.0113 0.0784532 8.37033 -0.416735 7.07669 0.390407L5.15201 1.55293C3.73242 2.40948 3.25108 4.33012 4.06204 5.81158L4.06262 5.81263C4.48096 6.57443 4.4153 7.06107 4.28472 7.30025C4.15406 7.53955 3.78824 7.84282 2.95676 7.84282C1.32019 7.84282 0 9.2541 0 10.9637V13.0364C0 14.746 1.32019 16.1572 2.95676 16.1572C3.78824 16.1572 4.15406 16.4604 4.28472 16.6997C4.4153 16.9389 4.48096 17.4256 4.06262 18.1874L4.06204 18.1884C3.25108 19.67 3.73286 21.5909 5.15247 22.4474L7.07679 23.6096C8.37042 24.4167 10.0113 23.9216 10.7611 22.5914L10.8888 22.3586C11.3072 21.5968 11.7411 21.4126 12.0041 21.4126C12.266 21.4126 12.6966 21.5952 13.1094 22.3553L13.1112 22.3586L13.2339 22.5823L13.2389 22.5914C13.9887 23.9216 15.6296 24.4167 16.9232 23.6096L18.848 22.4472C20.2686 21.5899 20.7469 19.6826 19.94 18.1921L19.9374 18.1874C19.519 17.4256 19.5847 16.9389 19.7153 16.6997C19.8459 16.4604 20.2118 16.1572 21.0432 16.1572C22.6798 16.1572 24 14.746 24 13.0364V10.9637C24 9.23627 22.6629 7.84282 21.0432 7.84282C20.2118 7.84282 19.8459 7.53955 19.7153 7.30025C19.5847 7.06107 19.519 6.57443 19.9374 5.81263L19.938 5.81158C20.749 4.32996 20.2674 2.40907 18.8475 1.55265L16.9233 0.390407C15.6297 -0.416735 13.9887 0.078406 13.2389 1.4086L13.1112 1.64145C12.6928 2.40331 12.2589 2.58745 11.9958 2.58745C11.734 2.58745 11.3034 2.40487 10.8906 1.64472L10.8888 1.64145L10.7661 1.41767L10.7611 1.40864ZM15.3417 12C15.3417 13.9513 13.8431 15.533 11.9944 15.533C10.1457 15.533 8.64714 13.9513 8.64714 12C8.64714 10.0487 10.1457 8.46698 11.9944 8.46698C13.8431 8.46698 15.3417 10.0487 15.3417 12Z" fill="#9CA3AF"/>
          </svg>

        </div>
        <div className='w-12 h-11 flex items-center justify-center mx-auto'>
            {/* <Image  src='/images/sidebar-data-icon.png' alt="sidebar-home" height={24} width={24} /> */}
            <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.9999 13.7508C5.52247 13.7508 1.74791 12.6368 0 10.9922V13.6899C0.552586 15.453 4.42678 17.1917 9.9999 17.1917C15.5729 17.1917 19.4471 15.4531 20 13.69V10.9922C18.252 12.6368 14.4775 13.7508 9.9999 13.7508Z" fill="#9CA3AF"/>
          <path d="M9.9999 9.24301C5.52247 9.24301 1.74791 8.12902 0 6.48438V9.33604C0.552586 11.0994 4.42678 12.8381 9.9999 12.8381C15.5729 12.8381 19.4471 11.0995 20 9.33622V6.48438C18.252 8.12902 14.4775 9.24301 9.9999 9.24301Z" fill="#9CA3AF"/>
        <path d="M10 0C4.47714 0 0 1.96564 0 4.39047V4.82038C0.552586 6.58376 4.42678 8.32246 9.9999 8.32246C15.5729 8.32246 19.4471 6.58385 20 4.82056V4.39047C20 1.96564 15.5228 0 10 0Z" fill="#9CA3AF"/>
        <path d="M9.9999 18.1023C5.52247 18.1023 1.74791 16.9884 0 15.3438V17.6085C0 20.0332 4.47714 21.9989 10 21.9989C15.5229 21.9989 20 20.0333 20 17.6085V15.3438C18.252 16.9884 14.4775 18.1023 9.9999 18.1023Z" fill="#9CA3AF"/>
        </svg>

        </div>
        <div className='w-12 h-11 flex items-center justify-center mx-auto'>
            {/* <Image  src='/images/sidebar-file.png' alt="sidebar-home" height={24} width={24} /> */}
            <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.4745 5.75987V0H0V24H20V5.75987H14.4745ZM2.76156 9.23331H11.5783V10.1933H2.76156V9.23331ZM17.2363 19.6829H2.76156V18.7229H17.2363V19.6829ZM17.2363 16.5198H2.76156V15.5598H17.2363V16.5198ZM17.2363 13.3566H2.76156V12.3966H17.2363V13.3566Z" fill="#9CA3AF"/>
       </svg>

        </div>
        <div className='w-12 h-11 flex items-center justify-center mx-auto'>
            {/* <Image   src='/images/management-icon-sidebar.png' alt="sidebar-home" height={24} width={24} /> */}
            <svg width="24" height="16" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.26717 3.1473C7.26717 4.8858 6.11419 6.29498 4.69206 6.29498C3.26994 6.29498 2.11719 4.8858 2.11719 3.1473C2.11719 1.40893 3.26994 0 4.69206 0C6.11419 0 7.26717 1.40906 7.26717 3.1473Z" fill="#9CA3AF"/>
        <path d="M7.62969 8.69653C7.81556 8.57918 8.02146 8.50281 8.23456 8.4663C7.80188 7.83448 7.4953 7.15672 7.3182 6.34558C7.26972 6.04917 6.87759 6.0144 6.58602 6.26027C6.04066 6.72048 5.40424 7.02844 4.69449 7.02844C3.97095 7.02844 3.30536 6.73054 2.77165 6.23196C2.60138 6.07264 2.35048 6.04868 2.15465 6.17248C1.14146 6.81287 0.3746 7.82951 0.0400667 9.03653C-0.049686 9.36026 0.0133102 9.7097 0.209374 9.97904C0.405798 10.248 0.712374 10.4066 1.03803 10.4066H5.67793C6.23313 9.7436 6.88863 9.16481 7.62969 8.69653Z" fill="#9CA3AF"/>
        <path d="M16.7305 3.1473C16.7305 4.8858 17.8836 6.29498 19.3057 6.29498C20.7278 6.29498 21.8807 4.8858 21.8807 3.1473C21.8807 1.40893 20.7278 0 19.3057 0C17.8836 0 16.7305 1.40906 16.7305 3.1473Z" fill="#9CA3AF"/>
        <path d="M16.3704 8.69653C16.1845 8.57918 15.9787 8.50281 15.7656 8.4663C16.1982 7.83448 16.5048 7.15672 16.682 6.34558C16.7305 6.04917 17.1228 6.0144 17.4143 6.26027C17.9596 6.72048 18.5961 7.02844 19.3058 7.02844C20.0293 7.02844 20.6948 6.73054 21.2285 6.23196C21.3989 6.07264 21.6497 6.04868 21.8456 6.17248C22.8587 6.81287 23.6256 7.82951 23.9602 9.03653C24.05 9.36038 23.9869 9.7097 23.7908 9.97904C23.5946 10.248 23.2878 10.4066 22.9622 10.4066H18.3224C17.7669 9.7436 17.1115 9.16481 16.3704 8.69653Z" fill="#9CA3AF"/>
        <path d="M19.0157 13.8974C18.5119 12.0777 17.3694 10.5392 15.8567 9.55233C15.5583 9.35774 15.1709 9.38928 14.9062 9.63068C14.0945 10.3705 13.0901 10.8111 11.9993 10.8111C10.8873 10.8111 9.8646 10.3534 9.04447 9.58722C8.78277 9.34259 8.39736 9.30571 8.09643 9.49607C6.53931 10.4802 5.36064 12.0424 4.84685 13.8976C4.70874 14.3953 4.80557 14.9319 5.10675 15.3459C5.40864 15.7593 5.87984 16.0028 6.38044 16.0028H17.4821C17.9828 16.0028 18.4543 15.7601 18.7561 15.3459C19.0574 14.9317 19.1538 14.3956 19.0157 13.8974Z" fill="#9CA3AF"/>
        <path d="M15.9574 4.83687C15.9574 7.5082 14.1855 9.67424 12.0001 9.67424C9.81475 9.67424 8.04297 7.50832 8.04297 4.83687C8.04297 2.16518 9.81463 0 12.0001 0C14.1856 0 15.9574 2.16518 15.9574 4.83687Z" fill="#9CA3AF"/>
        </svg>

        </div>

        </div>
       </div>
       
      {/* main starts here */}
        <div className='bg-[#1B202C] w-full px-7'>
          {/* top header */}
          <div className='px-4 py-9 flex flex-col gap-3'>
          <h2 className='text-white font-semibold font-[inter] text-[32px] '>Operational Logs</h2>
          <p className='text-[rgba(255,255,255,0.7)] font-[inter] font-medium text-[24px]'>System activity and audit trail</p>
          </div>
          {/* input data */}
          <div className='max-w-[1318px] w-full pl-4 py-5  flex justify-between gap-4 max-xl:overflow-x-scroll items-end'>
            <div className='max-w-[1065px] w-full flex items-end  gap-5'>
            <div className='flex flex-col gap-2'>
             <h3 className='text-white font-bold font-[inter] text-[16px]'>Date Range</h3>
             <div className='flex gap-5'>
             <input className='w-[152px] h-12 text-white border accent-[white] border-white rounded-lg py-[14.5px] px-2' type="date" />
             <input className='w-[152px] h-12 text-white border border-white rounded-lg py-[14.5px] px-2' type="date" /></div>
            </div>
            <div className='flex flex-col gap-2 '>
              <h3 className='font-bold text-[16px] font-inter text-white'>Log Level</h3>
              <div className='border border-white rounded-lg'>
                <button  className='w-[152px] h-12 px-4  flex gap-8 text-white items-center'>
                  All Levels
                  <Image src="/images/dropdown-icon.png" alt="dropdown" height={7} width={15}/>
                </button>
              </div>
              {/* <select className='border border-white rounded-lg'>
                <option className='max-w-[152px] w-full h-12 px-4  flex gap-8 text-white items-center'>All Levels
                  <Image src="/images/dropdown-icon.png" alt="dropdown" height={7} width={15}/>
                </option>
                <option value="#">first</option>
                <option value="#">second</option>
                <option value="#">third</option>
                <option value="#">forth</option>
                
              </select> */}
            </div>
            <div className='flex flex-col gap-2 w-full max-w-[571px]'>
              <h3 className='font-bold text-[16px] font-inter text-white'>Log Messages</h3>
              <div className='border relative border-white rounded-lg max-w-[571px] w-full'>
               <input className=' text-white max-w-[571px] w-full  h-12 pl-[50px] placeholder:text-white' type="search" placeholder='Search in log messages...' />
             
              <svg className='h-[18px] w-[18px] absolute left-5 top-4' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill='white' d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>
               </div>
            </div>
           
            </div>
            <div className='flex max-w-[221px] w-full gap-4'>
        <div className='flex items-center justify-center  '>
            <button className='h-12 rounded-lg text-white font-medium font-[inter] w-[117px] bg-[linear-gradient(to_right,#CE2D52,#F05921)] cursor-pointer'>
              Search
            </button></div>
             <div className='flex gap-2'>
             <button className='cursor-pointer'>
              <Image src="/images/refresh-icon.png" alt='refresh' height={40} width={40}/>
             </button>
             <button className='cursor-pointer'>
              <Image src="/images/download-icon.png" alt='download' height={40} width={40}/>
             </button>
            </div>
            </div>
           
          </div>
           {/* activity real time */}
        <div className='bg-[#111827] rounded-tr-xl rounded-tl-xl max-w-[1318px] w-full mx-auto px-2 flex justify-between items-center gap-3 py-[22.5px]  '>
           <h4 className='text-[rgba(255,255,255,0.7)] pl-4 font-medium font-[inter]'>Real-time system activity monitoring</h4>
           <div className='flex gap-2 items-center'> 
            <div className='flex items-center gap-2'>
            <Image src="/images/live-icon2.png" alt='live' height={12} width={12} />
            <span className='text-[18px] font-[poppins] font-medium text-white'>Live</span>
            </div> 
            <div className='h-[25px] w-px bg-white'></div>
            <span className='font-[poppins] text-white font-medium text-[18px]'>1,247 entries</span>
           </div>
        </div>
          <div className='flex flex-col gap-0.5 pb-20'>
         <div className='max-w-[1318px] text-[rgba(255,255,255,0.7)] font-[poppins] font-medium text-[18px] w-full bg-[rgba(250,129,129,0.1)] py-[12.5px] max-xl:pr-2 max-lg:overflow-x-scroll pl-4 pr-[59px] flex justify-between gap-2 items-center'>
          <div className='max-w-[129px] w-full flex gap-1'>
           <span >TIMESTAMP</span> 
           <Image src="/images/up-down-arrow.png" alt='up-down' height={20} width={16} />
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
           <span >LEVEL</span> 
           <Image src="/images/up-down-arrow.png" alt='up-down' height={20} width={16} />
          </div>
          <div className='max-w-[93px] w-full flex gap-1'>
           <span>SERVICE</span> 
           <Image src="/images/up-down-arrow.png" alt='up-down' height={20} width={16} />
          </div>
          <div className='max-w-[300px] w-full'>
           <span>MESSAGE</span> 
          </div>
           <div className='max-w-[90px] w-full flex gap-1 items-center'>
           <span>User ID</span> 
           <Image src="/images/up-down-arrow.png" alt='up-down' height={20} width={16} />
          </div>
           <div className='max-w-[68px] w-full'>
           <span>Actions</span> 
          </div>
         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
           <button className='bg-[#FF6C67] text-[#D00000] w-[61px] h-6 rounded-md'>ERROR</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>Authentication</span> 
          </div>
          <div className='max-w-[375px] w-full'>
           <span>Failed login attempt from IP 192.168.1.100</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>USR_15632</span> 
          </div>
           <div className='max-w-[68px] w-full'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:31:42</span> 
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
           <button className='bg-[#92ABFF] text-[#1E40AF] w-12 h-6 rounded-md'>INFO</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>API Gateway</span> 
          </div>
          <div className='max-w-[375px] w-full'>
           <span>API request processed successfully - GET /api/jobs</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>USR_15632</span> 
          </div>
           <div className='max-w-[68px] w-full'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>
         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
           <button className='bg-[#FFBDBA] text-[#9B1F1F] w-[84px] px-2 h-6 rounded-md'>WARNING</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>Database</span> 
          </div>
          <div className='max-w-[380px] w-full'>
           <span>High connection pool usage detected - 85% capacity</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>SYSTEM</span> 
          </div>
           <div className='max-w-[68px] w-full'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
          <button className='bg-[#92ABFF] text-[#1E40AF] w-12 h-6 rounded-md'>INFO</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>User Service</span> 
          </div>
          <div className='max-w-[380px] w-full'>
           <span>New user registration completed successfully</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>USR_18940</span> 
          </div>
           <div className='max-w-[68px] w-full'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
          <button className='bg-[#DFB8FF] text-[#6B21A8] w-[78px] px-1.5  h-6 rounded-md'>CRITICAL</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>Job Service</span> 
          </div>
          <div className='max-w-[382px] w-full'>
           <span>Service temporarily unavailable - high load detected</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>SYSTEM</span> 
          </div>
           <div className='max-w-[68px] w-full cursor-pointer'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full flex gap-1'>
                  <button className='bg-[#92ABFF] text-[#1E40AF] w-12 h-6 rounded-md'>INFO</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>Authentication</span> 
          </div>
          <div className='max-w-[382px] w-full'>
           <span>User session started - successful login</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>USR_12847</span> 
          </div>
           <div className='max-w-[68px] w-full cursor-pointer'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll flex justify-between gap-3 items-center'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full'>
                  <button className='bg-[#FFBDBA] text-[#9B1F1F] w-[84px] h-6 rounded-md'>WARNING</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>API Gateway</span> 
          </div>
          <div className='max-w-[382px] w-full'>
           <span>Rate limit exceeded for IP 10.0.0.25</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span>USR_19823</span> 
          </div>
           <div className='max-w-[68px] w-full cursor-pointer'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
         <div className='max-w-[1318px] bg-[#111827]  text-white font-[poppins] font-medium text-[14px] w-full bg-#111827 py-5 pl-4 pr-[52px] max-xl:pr-2 max-lg:overflow-x-scroll  flex justify-between gap-3 items-center rounded-bl-xl rounded-br-xl'>

          <div className='max-w-[138px] w-full flex flex-nowrap'>
           <span >2024-01-15 14:32:15</span> 
          </div>
          <div className='max-w-[68px] w-full'>
                  <button className='bg-[#92ABFF] text-[#1E40AF] w-12 h-6 rounded-md'>INFO</button>
          </div>
          <div className='max-w-[105px] w-full'>
           <span>Database</span> 
          </div>
          <div className='max-w-[382px] w-full'>
           <span>Backup process completed successfully</span> 
          </div>
           <div className='max-w-[78px] w-full '>
           <span></span> 
          </div>
           <div className='max-w-[68px] w-full cursor-pointer'>
           <Image src="/images/seemore-icon.png" alt='see-more' height={20} width={40}/>
          </div>


         </div>
        </div>
        </div>
    </div>
  )
}
