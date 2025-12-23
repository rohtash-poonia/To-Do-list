// "use client"
// import Image from 'next/image'
// import Link from 'next/link'
// import React, { useState } from 'react'
// import { DataTransfer } from './Helper'

// export const Navbar = () => {
//     const [active,setActive] = useState(false)
//   return (
//     <nav>
//       <div className="bg-[url(/images/intern-bg.jpg)]  w-full  bg-cover bg-norepeat ">
//         <div className="max-w-[1440px]  w-full mx-auto px-3 flex justify-between items-center gap-4">
//           <div className="flex max-w-[530px] w-full items-center justify-between  gap-4">
//             <Image
//               src="/images/intern-logo.png"
//               alt="logo"
//               height="50"
//               width={105}
//             />

//             <div
//               className={` flex z-10 justify-between max-w-[353px] text-white w-full max-lg:absolute left-0 top-0  max-lg:flex-col max-lg:h-screen  text-[14px] font-bold  leading-[22px]  tracking-[-0.41px] font-poppins max-lg:justify-start max-lg:pt-10 max-lg:items-center max-lg:gap-4  max-lg:bg-black  max-lg:text-white duration-300 ${
//                 active ? "left-0" : "left-[-150%]"
//               }`}
//             >
//               <div
//                 className="lg:hidden rotate-45 max-lg:absolute right-3 top-10 text-[40px]"
//                 onClick={() => setActive(!active)}
//               >
//                 +
//               </div>

//               <Link className="max-w-[58px] w-full " href="#">
//                 Home
//               </Link>
//               <Link className="max-w-[94px] w-full " href="#">
//                 Dashboard
//               </Link>
//               <Link className="max-w-[50px] w-full " href="#">
//                 Jobs
//               </Link>
//               <Link className="max-w-[79px] w-full " href="#">
//                 Message
//               </Link>
//               <div className="max-w-36 w-full flex flex-col items-center justify-between sm:hidden">
//                 <Image
//                   className="py-3"
//                   src="/images/notify-bell.png"
//                   alt="profile"
//                   height="40"
//                   width={40}
//                 />
//                 <div className="flex flex-col justify-center items-center py-2">
//                   <Image
//                     src="/images/intern-profile.png"
//                     alt="profile"
//                     height="40"
//                     width={40}
//                   />
//                   <span className="font-bold text-[14px] text-black font-[poppins] max-lg:text-[12px]">
//                     Profile
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="max-w-36 w-full flex justify-between max-sm:hidden">
//             <Image
//               className="py-3"
//               src="/images/notify-bell.png"
//               alt="profile"
//               height="40"
//               width={40}
//             />
//             <div className="flex flex-col justify-center items-center py-2">
//               <Image
//                 src="/images/intern-profile.png"
//                 alt="profile"
//                 height="40"
//                 width={40}
//               />
//               <span className="font-bold text-[14px] text-white font-[poppins] max-lg:text-[12px]">
//                 Profile
//               </span>
//             </div>
//           </div>
//           <button
//             className="ml-5 hidden max-lg:block "
//             onClick={() => setActive(!active)}
//           >
//             <svg
//               className="h-8 "
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 448 512"
//             >
//               <path
//                 fill="white"
//                 d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div className="flex flex-col gap-8">
//         <p className="truncate ">
//           Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellendus
//           consequuntur esse, laudantium officia necessitatibus commodi hic
//           voluptatibus facere cumque! Ipsum porro ullam commodi vitae eum
//           explicabo nulla impedit dolorem harum id animi, sit corporis inventore
//           asperiores ut unde consequuntur doloremque facere quibusdam ea qui
//           minima esse necessitatibus? Error dolor modi, commodi eveniet vel
//           dolore, accusantium amet ullam tempore, possimus vero consequatur
//           fuga. Maiores veritatis amet nihil, cumque temporibus dignissimos
//           illum autem recusandae ex optio inventore corrupti mollitia deserunt,
//           tempore natus. Totam minima commodi perferendis numquam labore porro
//           adipisci! Inventore vel suscipit possimus. Saepe id iste alias sequi
//           incidunt quaerat qui officia voluptas vero, beatae laudantium ab, sed
//           iure aliquam repellendus aperiam consequuntur recusandae, accusantium
//           exercitationem non quasi quibusdam pariatur. Quibusdam amet
//           voluptatibus vero totam, aspernatur consequatur nobis ipsum suscipit,
//           ea similique voluptatem eos et, officiis quae voluptates ipsam
//           laudantium! Perferendis similique possimus suscipit dolor voluptatem
//           ducimus eaque illo molestiae numquam dicta? Eius doloremque aliquam
//           maxime quam, praesentium tempora veniam totam magni, quibusdam modi
//           minus inventore nesciunt, veritatis repellat quis sint natus illum.
//           Deleniti, rem maxime ex beatae odio reprehenderit officia quasi ipsam
//           repudiandae, quae atque? At voluptatibus possimus veniam nihil nisi
//           est tenetur aliquid blanditiis corrupti, necessitatibus cum nemo earum
//           aut unde sequi, distinctio sed enim? Obcaecati tempora quae qui
//           reiciendis dignissimos, dolor magni vero accusantium eveniet aliquam
//           nostrum fuga similique et nemo tenetur ducimus voluptatum placeat
//           asperiores totam assumenda dolore adipisci voluptatem. Excepturi odit
//           vel ipsum beatae impedit? Fuga, temporibus inventore libero deleniti
//           perferendis incidunt a corrupti, officiis vel animi nemo! Consequuntur
//           aliquam dolorem praesentium explicabo corporis nobis omnis maiores
//           soluta est enim, cum, corrupti natus ut vel quia! Officia obcaecati,
//           quisquam libero perspiciatis nesciunt accusantium dolorem beatae
//           facilis, commodi, similique iure. Enim inventore laborum provident
//           blanditiis a cum deserunt. Nihil soluta aspernatur veniam assumenda
//           officiis sit totam esse? Quas voluptas ullam mollitia optio laudantium
//           ducimus fugiat, doloribus error, quo sequi officiis veritatis eligendi
//           rerum ipsum reiciendis? Iste quae molestiae dicta? Asperiores cumque
//           molestiae nam vitae officiis mollitia in eius esse, qui quas! Nisi ut
//           debitis numquam magni, eius adipisci quasi consequuntur labore
//           reprehenderit minima assumenda itaque pariatur soluta voluptates amet
//           animi reiciendis et, saepe nesciunt. Vero quo quidem praesentium
//           molestias alias nemo voluptates accusamus, sit architecto neque enim
//           repudiandae. Accusantium tempore ad ipsa, dolore ipsum commodi eius ut
//           tempora? Reprehenderit natus officia quas provident deleniti! Officia
//           ipsum, quae temporibus dicta nemo recusandae tempore voluptatum, autem
//           qui commodi unde fuga vitae provident? Necessitatibus, commodi
//           dolores. Suscipit voluptatem, tempore laboriosam explicabo possimus
//           quo beatae delectus maiores exercitationem quaerat. Temporibus sint
//           nesciunt quidem recusandae perspiciatis minus quos ullam eius dicta
//           itaque rem expedita autem ratione cum sapiente qui possimus molestiae
//           quasi id, nobis veritatis neque animi ea omnis. Obcaecati commodi odio
//           maiores ab possimus quaerat ea! Iusto veritatis distinctio dolorem
//           odio officia hic suscipit quasi doloribus error quae. Vel, facere
//           error mollitia laudantium corporis aspernatur cumque quo praesentium
//           esse eos architecto ad nulla. Temporibus nulla expedita cupiditate
//           neque a commodi similique labore accusamus assumenda! Deserunt porro
//           sequi exercitationem ducimus earum nisi?
//         </p>
//         <p className=" line-clamp-2">
//           Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus
//           sapiente architecto delectus placeat impedit officiis maiores aut
//           repudiandae deserunt iste, aliquid autem recusandae voluptate commodi
//           nesciunt asperiores accusamus saepe. Tenetur impedit exercitationem
//           sequi dolorem? Nisi porro cum ipsam sint excepturi magnam ipsum et
//           repellat assumenda voluptatum enim reiciendis aliquid odio impedit
//           tenetur, nihil, sunt sit error distinctio? Cupiditate, repellendus
//           debitis. Beatae fuga aliquid quis soluta eveniet id voluptatum animi
//           magni iusto saepe aspernatur, corporis rem repellat molestias nisi
//           facilis cupiditate, veritatis culpa! Minima voluptatibus autem modi,
//           aliquid voluptate enim incidunt facere facilis atque perferendis
//           molestiae rerum quod aspernatur dicta vitae nisi est ratione
//           voluptates ut nesciunt aperiam dolor harum? Facere accusantium,
//           assumenda sapiente tempore id dignissimos excepturi esse hic obcaecati
//           quos veritatis laborum suscipit deleniti et explicabo beatae! Culpa
//           eius rerum necessitatibus libero deserunt doloribus maiores
//           reprehenderit reiciendis, consequuntur nulla optio dolor nam
//           architecto qui ipsa itaque animi sequi quia corrupti esse blanditiis
//           magni laboriosam quasi nobis. Tenetur itaque consequuntur iure nihil
//           dolor dolore impedit? Aut, ipsum voluptate! Eligendi molestias sint
//           laborum, perspiciatis nemo, commodi voluptates adipisci, maiores
//           temporibus a obcaecati itaque totam eos praesentium animi modi
//           voluptatibus beatae quis sunt facilis nulla? Alias laudantium
//           perspiciatis nemo, cum natus perferendis.
//         </p>
//         <p className=" line-clamp-3">
//           Lorem, ipsum dolor sit amet consectetur adipisicing elit. Animi alias
//           ipsum similique a magni architecto assumenda quidem velit corporis
//           aperiam dolorem cumque doloribus, voluptates perspiciatis sequi
//           suscipit tempora libero eos eaque ab nemo. Tempora ipsum rerum quam
//           velit iure necessitatibus accusantium saepe accusamus nisi. Vero
//           dolorem placeat architecto quisquam dolore perspiciatis? Neque facere
//           quia vitae. Error provident omnis fuga nesciunt eligendi, dolorem,
//           voluptatum alias debitis pariatur deleniti, tenetur earum commodi
//           dolor! Unde debitis harum inventore magnam ipsum! Dolorem harum rem
//           dicta ipsa nihil laborum dolore deserunt aut necessitatibus, aperiam
//           odit inventore illo rerum a ipsam expedita itaque cum vero aliquid
//           corrupti. Adipisci ipsam odit, dolorum vitae nostrum maxime aut magnam
//           eveniet assumenda, omnis voluptas ullam cum nulla nisi, tempora minima
//           quidem porro quis iusto possimus. Quo quasi magni repellat odio.
//           Deserunt beatae provident ipsam, doloremque cupiditate autem. Ipsa
//           quis temporibus vitae possimus eveniet molestias, distinctio delectus
//           suscipit expedita velit sint dignissimos, molestiae nesciunt earum
//           sit. Recusandae, deleniti. Eos quaerat nihil dolores nesciunt
//           corporis, praesentium eveniet sunt cumque aperiam maiores minus totam
//           incidunt esse porro magnam quia dignissimos laboriosam id asperiores
//           facilis cupiditate laudantium. Corrupti repellat laborum sed nesciunt
//           error corporis ab fugiat natus sequi consequuntur? Praesentium
//           inventore sequi nisi ea?
//         </p>
//       </div>
//     </nav>
//   );
// }
"use client";
import React, { useState } from "react";
const paragraphs = [
  {
    id: 1,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus consequuntur esse, laudantium officia necessitatibus commodi hic voluptatibus facere cumque! Ipsum porro ullam commodi vitae eum explicabo nulla impedit dolorem harum.  duh ljleijf hilqwji hlohq heelhjf nlkwqfhn nwqdk nefh ekqfnh kfqewh kefjhkb nkqfe fewioij weij nflqeJL  LJDWQL nlnl",
  },
  {
    id: 2,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus sapiente architecto delectus placeat impedit officiis maiores aut repudiandae deserunt iste  ipsum dolor sit amet consectetur adipisicing elit. Repellendus consequuntur esse, laudantium officia necessitatibus commodi hic voluptatibus facere cumque! Ipsum porro ullam commodi vitae eum explicabo nulla impedit dolorem harum.  duh ljleijf hilqwji hlohq heelhjf nlkwqfhn nwqdk nefh ekqfnh kfqewh kefjhkb nkqfe fewioij weij nflqeJL  LJDWQL nlnl.",
  },
  {
    id: 3,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus sapiente architecto delectus placeat impedit officiis maiores aut repudiandae deserunt iste  ipsum dolor sit amet consectetur adipisicing elit. Repellendus consequuntur esse, laudantium officia necessitatibus commodi hic voluptatibus facere cumque! Ipsum porro ullam commodi vitae eum explicabo nulla impedit dolorem harum.  duh ljleijf hilqwji hlohq heelhjf nlkwqfhn nwqdk nefh ekqfnh kfqewh kefjhkb nkqfe fewioij weij nflqeJL  LJDWQL nlnl.",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi alias ipsum similique a magni architecto assumenda quidem velit corporis aperiam dolorem cumque .",
  },
];
const Navbar = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleText = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div>
      {" "}
      <div className="max-w-2xl mx-auto p-5 space-y-6">
        {paragraphs.map((item, index) => (
          <div key={item.id} className="border p-4 rounded">
            <p
              className={`text-gray-800 transition-all duration-300 ${
                openIndex === index ? "" : "line-clamp-2"
              }`}>
              {item.text}
            </p>
            <button
              onClick={() => toggleText(index)}
              className="text-blue-600 mt-2 font-semibold">
              {openIndex === index ? "Read Less" : "Read More"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
