import Block1 from "./Comp/Block1"
import Latest from "./Comp/Latest"

function page() {
    
  return (
    < >
      <Latest/>
     <div className="mb-6 flex justify-center">
  <a href="https://www.maruticements.com/" target="_blank" className="block w-full max-w-5xl rounded-xl overflow-hidden shadow-sm">
    <img src="https://bankingkhabar.com/wp-content/uploads/2025/03/1000-by-100-new.gif" className="w-full h-auto object-cover" alt="Advertisement" />
  </a>
     </div>
      <Block1 title="बैंकिङ खबर" id="69"/>
      <Block1 title="राष्ट्र बैंक" id="1"/>
      <Block1 title="वित्तीय साक्षरता" id="64"/>
    </ >
  )
}

export default page
