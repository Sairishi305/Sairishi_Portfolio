import { 
FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, 
FaGitAlt, FaGithub, FaPython 
} from "react-icons/fa";

import { 
SiMysql, SiMongodb, SiFigma, SiCanva 
} from "react-icons/si";

import { motion } from "framer-motion";

function Skills(){

const skills = [
{ icon:<FaHtml5/>, name:"HTML" },
{ icon:<FaCss3Alt/>, name:"CSS" },
{ icon:<FaJs/>, name:"JavaScript" },
{ icon:<FaReact/>, name:"React" },
{ icon:<FaNodeJs/>, name:"Node.js" },
{ icon:<SiMysql/>, name:"MySQL" },
{ icon:<SiMongodb/>, name:"MongoDB" },
{ icon:<FaPython/>, name:"Python" },
{ icon:<FaGitAlt/>, name:"Git" },
{ icon:<FaGithub/>, name:"GitHub" },
{ icon:<SiFigma/>, name:"Figma" },
{ icon:<SiCanva/>, name:"Canva" }
]

return(

<section id="skills">

<h2>My Skills</h2>

<div className="skills-grid">

{skills.map((skill,index)=>(

<motion.div
key={index}
className="skill-card"
whileHover={{scale:1.1}}
>

<div className="skill-icon">
{skill.icon}
</div>

<p>{skill.name}</p>

</motion.div>

))}

</div>

</section>

)

}

export default Skills