import Image from "next/image";
import { SidebarContent } from "./components/home/SidebarContent";
import { Footer } from "./components/common/Footer";
import { Sidebar } from "./components/common/Sidebar";
import Navbar from "./components/common/Navbar";
import Form from "./components/common/Form";
import PractiseForm from "./components/common/PractiseForm";
import Marque from "./components/common/Marque";
import ToDo from "./components/common/ToDo";
import Valuetodo from "./components/common/Valuetodo";
import Newform from "./components/common/Newform";

export default function Home() {
  return (
    <>
    {/* <Newform/> */}
      {/* <Navbar />
      <PractiseForm/>
      <Marque/> */}
      <ToDo/>
      {/* <Valuetodo/> */}
      {/* <Form/> */}
      {/* <div className="flex w-full h-[calc(100vh-144px)] overflow-hidden  ">
      <Sidebar/>
      <div className="h-full w-full overflow-auto"><SidebarContent/></div>
      </div>
      {/* <Footer/>  */}
    </>
  );
}
